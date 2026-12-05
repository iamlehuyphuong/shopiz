/* global axios */
import ApiClient from '../ApiClient';

class ZaloPersonalChannel extends ApiClient {
  constructor() {
    super('zalopersonal_indicators', { accountScoped: true });
  }

  create(params) {
    return axios.post(
      `${this.url.replace(this.resource, '')}channels/zalo_personal_channel`,
      params
    );
  }

  generateQR(params) {
    return axios.post(
      `${this.url.replace(this.resource, '')}channels/zalo_personal_channel/generate_qr`,
      params
    );
  }

  loginState(sessionId) {
    return axios.get(
      `${this.url.replace(this.resource, '')}channels/zalo_personal_channel/login_state`,
      { params: { session_id: sessionId } }
    );
  }

  reauthorizeZaloOa({ omniauthToken, inboxId }) {
    return axios.post(`${this.baseUrl()}/zalopersonal/reauthorize_oa`, {
      omniauth_token: omniauthToken,
      inbox_id: inboxId,
    });
  }

  findUser({ phone, inboxId }) {
    return axios.get(
      `${this.url.replace(this.resource, '')}channels/zalo_personal_channel/find_user`,
      { params: { phone, inbox_id: inboxId } }
    );
  }

  getUserInfo({ uid, inboxId }) {
    return axios.get(
      `${this.url.replace(this.resource, '')}channels/zalo_personal_channel/get_user_info`,
      { params: { uid, inbox_id: inboxId } }
    );
  }
}

export default new ZaloPersonalChannel();
