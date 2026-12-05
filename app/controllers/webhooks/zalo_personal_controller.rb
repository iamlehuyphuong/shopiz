class Webhooks::ZaloPersonalController < ActionController::API
  before_action :verify_signature

  def process_payload
    Rails.logger.info('Zalo Personal webhook received events')
    Webhooks::ZaloPersonalEventsJob.perform_later(params.to_unsafe_hash)
    head :ok
  end

  private

  # The gateway signs each event with X-ZEvent-Signature: sha256=<HMAC-SHA256(ZALO_SECRET_KEY, body)>.
  # Without a secret configured events are accepted unsigned, as before the gateway signed them.
  def verify_signature
    secret = GlobalConfigService.load('ZALO_SECRET_KEY', nil)
    return if secret.blank?

    expected = "sha256=#{OpenSSL::HMAC.hexdigest('SHA256', secret, request.raw_post)}"
    head :unauthorized unless ActiveSupport::SecurityUtils.secure_compare(expected, request.headers['X-ZEvent-Signature'].to_s)
  end
end
