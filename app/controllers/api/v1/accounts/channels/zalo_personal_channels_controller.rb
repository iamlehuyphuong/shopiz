class Api::V1::Accounts::Channels::ZaloPersonalChannelsController < Api::V1::Accounts::BaseController
  def create
    oa_id = params[:oa_id]
    access_token = params[:access_token]
    refresh_token = params[:refresh_token]
    expires_in = params[:expires_in]
    inbox_name = params[:inbox_name]
    avatar_url = params[:avatar_url]
    proxy_used = params[:proxy_used]
    zalo_inbox = nil

    if avatar_url.blank?
      begin
        response = HTTParty.post(
          "#{GlobalConfigService.load('ZALO_API_URL', nil)}/api/getUserInfo",
          body: { userId: [oa_id], ownId: oa_id }.to_json,
          headers: ZaloPersonal::ApiHelper.request_headers
        )
        if response.success? && response['data'].present?
          data = response['data']
          profiles = (data['changed_profiles'] || {}).merge(data['unchanged_profiles'] || {})
          user_profile = profiles[oa_id.to_s]
          avatar_url = user_profile['avatar'] if user_profile && user_profile['avatar'].present?
        end
      rescue StandardError => e
        Rails.logger.error("Failed to fetch Zalo Personal profile for avatar: #{e.message}")
      end
    end

    ActiveRecord::Base.transaction do
      channel = Current.account.zalo_personals.create!(
        oa_id: oa_id,
        oa_access_token: access_token,
        refresh_token: refresh_token,
        expires_in: expires_in,
        provider_config: { proxy_used: proxy_used }.compact
      )
      zalo_inbox = Current.account.inboxes.create!(name: inbox_name, channel: channel)
      Avatar::AvatarFromUrlJob.perform_later(zalo_inbox, avatar_url) if avatar_url.present?
    end

    # Automatically sync friends after successful connection
    ZaloPersonal::SyncFriendsJob.perform_later(zalo_inbox.id) if zalo_inbox

    render json: zalo_inbox.as_json
  rescue StandardError => e
    handle_exception(e)
    render json: { message: e.message }, status: :unprocessable_entity
  end

  def generate_qr
    body = { webhookUrl: Channel::ZaloPersonal.webhook_url, proxy: normalized_proxy(params[:proxy]) }.compact

    response = HTTParty.post(
      "#{GlobalConfigService.load('ZALO_API_URL', nil)}/api/zalo-login",
      headers: ZaloPersonal::ApiHelper.request_headers,
      body: body.to_json
    )

    render json: response.parsed_response
  rescue StandardError => e
    handle_exception(e)
    render json: { success: false, message: e.message }, status: :unprocessable_entity
  end

  # Status of a QR login started by generate_qr: pending, scanned, success (with ownId) or error.
  def login_state
    response = HTTParty.get(
      "#{GlobalConfigService.load('ZALO_API_URL', nil)}/api/zalo-login/#{ERB::Util.url_encode(params[:session_id])}",
      headers: ZaloPersonal::ApiHelper.request_headers,
      timeout: 10
    )

    render json: response.parsed_response, status: response.code
  rescue StandardError => e
    handle_exception(e)
    render json: { success: false, message: e.message }, status: :unprocessable_entity
  end

  def find_user
    inbox = Current.account.inboxes.find_by(id: params[:inbox_id])
    return render json: { error: 'Inbox not found' }, status: :not_found unless inbox&.channel&.is_a?(Channel::ZaloPersonal)

    url = "#{GlobalConfigService.load('ZALO_API_URL', nil)}/api/findUser"

    phone = params[:phone]
    # Clean up phone if needed, but we pass it exactly as it is for now
    body = {
      phoneNumber: phone,
      ownId: inbox.channel.oa_id
    }

    response = HTTParty.post(
      url,
      headers: ZaloPersonal::ApiHelper.request_headers,
      body: body.to_json
    )

    if response['success']
      user_info = response['data'] || {}

      gender_str = case user_info['gender']
                   when 0 then 'Nam'
                   when 1 then 'Nữ'
                   else 'Chưa cập nhật'
                   end

      render json: {
        data: {
          name: user_info['zaloName'] || user_info['displayName'] || user_info['zalo_name'] || user_info['display_name'],
          avatar: user_info['avatar'],
          cover: user_info['cover'],
          bio: user_info['status'],
          gender: gender_str,
          dob: user_info['sdob']
        }
      }
    else
      render json: { error: response['message'] || 'User not found' }, status: :not_found
    end
  rescue StandardError => e
    handle_exception(e)
    render json: { error: e.message }, status: :unprocessable_entity
  end

  def get_user_info
    inbox = Current.account.inboxes.find_by(id: params[:inbox_id])
    return render json: { error: 'Inbox not found' }, status: :not_found unless inbox&.channel&.is_a?(Channel::ZaloPersonal)

    url = "#{GlobalConfigService.load('ZALO_API_URL', nil)}/api/getUserInfo"
    uid = params[:uid]
    body = { userId: [uid], ownId: inbox.channel.oa_id }

    response = HTTParty.post(
      url,
      headers: ZaloPersonal::ApiHelper.request_headers,
      body: body.to_json
    )

    if response.success? && response['data'].present?
      data = response['data']
      profiles = (data['changed_profiles'] || {}).merge(data['unchanged_profiles'] || {})
      user_info = profiles[uid.to_s] || {}

      if user_info.present?
        gender_str = case user_info['gender']
                     when 0 then 'Nam'
                     when 1 then 'Nữ'
                     else 'Chưa cập nhật'
                     end

        render json: {
          data: {
            name: user_info['zaloName'] || user_info['displayName'] || user_info['zalo_name'] || user_info['display_name'],
            avatar: user_info['avatar'],
            cover: user_info['cover'],
            bio: user_info['status'],
            gender: gender_str,
            dob: user_info['sdob'],
            is_friend: user_info['isFr'] == 1 || user_info['isFr'] == true || user_info['isFr'] == '1'
          }
        }
      else
        render json: { error: 'User not found' }, status: :not_found
      end
    else
      render json: { error: response['message'] || 'User not found' }, status: :not_found
    end
  rescue StandardError => e
    handle_exception(e)
    render json: { error: e.message }, status: :unprocessable_entity
  end

  private

  # Accepts a proxy URL, or IP:PORT and IP:PORT:USER:PASS.
  def normalized_proxy(proxy)
    return if proxy.blank?
    return proxy if proxy.start_with?('http://', 'https://', 'socks4://', 'socks5://')

    parts = proxy.split(':')
    case parts.length
    when 4 then "http://#{parts[2]}:#{parts[3]}@#{parts[0]}:#{parts[1]}"
    when 2 then "http://#{proxy}"
    else proxy
    end
  end

  def handle_exception(exception)
    ChatwootExceptionTracker.new(exception).capture_exception
    Rails.logger.error "Error in create inbox for zalo personal channel: #{exception.message}"
    log_additional_info
  end

  def log_additional_info
    Rails.logger.debug do
      "oa_id: #{params[:oa_id]}, inbox_name: #{params[:inbox_name]} ,
        oa_access_token: #{params[:access_token]} , refresh_token: #{params[:refresh_token]} , expires_in: #{params[:expires_in]}"
    end
  end
end
