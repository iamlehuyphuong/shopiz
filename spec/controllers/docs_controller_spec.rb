require 'rails_helper'

describe DocsController, type: :request do
  describe 'GET /docs' do
    it 'redirects to the overview page' do
      get '/docs'
      expect(response).to redirect_to('/docs/introduction/overview')
    end
  end

  describe 'GET /docs/*path' do
    it 'renders a page with its title, navigation and callouts' do
      get '/docs/features/payments'

      expect(response).to have_http_status(:ok)
      expect(response.body).to include('<title>Thanh toán QR trong hội thoại - Tài liệu Shopiz</title>')
      expect(response.body).to include('href="/docs/user-guides/channels/tiktok-shop"')
      expect(response.body).to include('border-sky-500')
      expect(response.body).not_to include('[!NOTE]')
    end

    it 'returns 404 for an unknown page' do
      get '/docs/features/does-not-exist'
      expect(response).to have_http_status(:not_found)
    end

    it 'does not read files outside the docs navigation' do
      get '/docs/../../config/database'
      expect(response).to have_http_status(:not_found)
    end
  end

  describe 'GET /docs/sitemap.xml' do
    it 'lists every docs page' do
      get '/docs/sitemap.xml'

      expect(response).to have_http_status(:ok)
      expect(response.body).to include('/docs/self-hosting/installation</loc>')
      expect(response.body.scan('<url>').size).to eq(Docs::Portal.pages.size)
    end
  end
end
