# Zalo gateway

The Zalo Personal channel talks to Zalo through this small Node service. It keeps each connected Zalo account logged in with [zca-js](https://github.com/RFS-ADRENO/zca-js), answers Rails on a REST API and posts every Zalo event back to Rails as a signed webhook. It replaces the separate `zalo-server-v2` server that used to run on its own VPS.

```
Browser ──> Rails ──HTTP, X-API-Key──> zalo-gateway:3001 ──> Zalo
              ▲                              │
              └── POST /webhooks/zalo_personal, X-ZEvent-Signature
```

- The service runs **exactly one instance**: each Zalo account has one live socket, and two instances holding the same account make Zalo disconnect both.
- It is not published to the internet. Rails and Sidekiq reach it at `http://zalo-gateway:3001` inside the compose network.
- Sessions (cookie, IMEI, user agent, proxy) live in SQLite under `/app/data`, on the `zalo_data` volume. A restart logs every saved account in again.

## Configuration

| Gateway variable | Shopiz value | Purpose |
| --- | --- | --- |
| `API_KEYS` | `ZALO_API_KEY` | Key Rails sends in `X-API-Key`; several keys may be comma separated |
| `WEBHOOK_SECRET` | `ZALO_SECRET_KEY` | Signs webhooks: `X-ZEvent-Signature: sha256=<HMAC-SHA256(secret, body)>` |
| `WEBHOOK_URL` | `${FRONTEND_URL}/webhooks/zalo_personal` | Webhook for accounts without their own; Rails also sets one per account |
| `PORT` | `3001` | |
| `API_RATE_LIMIT` | default 600 | Requests per minute per API key |
| `HISTORY_RETENTION_DAYS` | default 14 | Days of messages kept for `/api/history/*` |
| `ALLOW_PRIVATE_DOWNLOADS` | default `false` | Allows downloading attachments from private addresses (development only) |
| `DATA_DIR` | `/app/data` in the image | SQLite database and `proxies.json` |

In Super Admin → Zalo Personal, `ZALO_API_URL` is `http://zalo-gateway:3001`, and `ZALO_API_KEY` and `ZALO_SECRET_KEY` hold the same values as the compose environment. While `ZALO_SECRET_KEY` is empty Rails accepts unsigned webhooks.

## Development

`Procfile.dev` starts the gateway on port 3001. Copy `.env.example` to `.env`, put the same key in `API_KEYS` and in Super Admin `ZALO_API_KEY`, and set Super Admin `ZALO_API_URL` to `http://localhost:3001`.

```
cd zalo_gateway && npm install && npm start
curl -H "X-API-Key: $KEY" http://localhost:3001/api/accounts
```

## API used by Shopiz

All routes are under `/api` and need `X-API-Key`. Replies are `{ success, data }`, or `{ success: false, code?, error }`. An account that is not logged in answers `code: ACCOUNT_NOT_CONNECTED`.

- `POST /zalo-login` `{ proxy?, webhookUrl? }` returns `{ qrCodeImage, sessionId, proxyUsed }`.
- `GET /zalo-login/:sessionId` returns `{ status }`: `pending`, `scanned`, `success` with `ownId`, or `error` with `error`. A session is kept 10 minutes; an unknown one answers 404.
- `GET /accounts` lists logged-in accounts and whether their socket is listening.
- `DELETE /account/:ownId` logs an account out and deletes its session, webhook and history.
- `POST /account-webhook` `{ ownId, webhookUrl }`.
- Messaging, friends, groups, labels and reminders: `sendmessage`, `sendImage`, `sendImages`, `sendFile`, `sendVideo`, `sendSticker`, `sendLink`, `sendCard`, `addReaction`, `undoMessage`, `findUser`, `getUserInfo`, `getallfriends`, `sendFriendRequest`, `getGroupInfo`, `getLabels`, `createReminder`, `editReminder`, `removeReminder`, and the rest of `src/routes/zalo/`.

## Moving sessions from the old zalo-server-v2 VPS

Done once, at a quiet hour. The old server and the gateway must never run at the same time.

1. Deploy Shopiz with the `zalo-gateway` service while Super Admin `ZALO_API_URL` still points to the old server. Check that it is empty and healthy:
   ```
   docker compose exec zalo-gateway sh -c 'wget -qO- --header "X-API-Key: $API_KEYS" http://127.0.0.1:3001/api/accounts'
   ```
2. Optional, to know in advance which accounts have a session: on the VPS, snapshot the database without stopping it and list the accounts.
   ```
   docker compose exec zalo-server node -e "require('better-sqlite3')('data/database.sqlite').backup('data/snapshot.sqlite').then(()=>console.log('ok'))"
   sqlite3 zalo_data/snapshot.sqlite "select ownId, displayName, proxy from accounts join sessions using(ownId)"
   ```
   Compare with `Channel::ZaloPersonal.pluck(:oa_id)` in a Rails console. Never start a gateway on this snapshot while the VPS is running.
3. On the VPS, stop the old server, then copy its data. The three SQLite files go together: copying only `database.sqlite` loses what is still in the WAL.
   ```
   docker compose stop zalo-server
   tar czf zalo_data.tgz -C zalo_data database.sqlite database.sqlite-wal database.sqlite-shm proxies.json
   scp zalo_data.tgz <shopiz-server>:/tmp/
   ```
   Keep the old `.env`: its `API_KEYS` is what Super Admin `ZALO_API_KEY` holds today.
4. On the Shopiz server, empty the volume, copy the files in and give them to the `node` user (uid 1000):
   ```
   docker compose stop zalo-gateway
   mkdir -p /tmp/zalo_data && tar xzf /tmp/zalo_data.tgz -C /tmp/zalo_data
   docker compose run --rm --no-deps --user root --entrypoint sh zalo-gateway -c 'rm -f /app/data/*'
   docker compose cp /tmp/zalo_data/. zalo-gateway:/app/data/
   docker compose run --rm --no-deps --user root --entrypoint sh zalo-gateway -c 'chown -R 1000:1000 /app/data'
   docker compose start zalo-gateway
   ```
5. Watch `docker compose logs -f zalo-gateway` until each account logs in, then run the command of step 1 again: every account should show `listening: true`. An account whose cookie Zalo refuses (the server IP changed and the account has no proxy) has to scan a new QR code from the inbox settings.
6. In Super Admin → Zalo Personal set `ZALO_API_URL` to `http://zalo-gateway:3001`, and `ZALO_SECRET_KEY` to the value of the gateway `WEBHOOK_SECRET`.
7. Check: a message from a phone reaches Shopiz, a reply from Shopiz reaches the phone, an image both ways, and a new inbox connects by QR.
8. Keep the VPS stopped, not deleted, for a week. To roll back, stop `zalo-gateway`, start the old server and point `ZALO_API_URL` back to it. Afterwards delete the VPS and the `personal-api` DNS record.
