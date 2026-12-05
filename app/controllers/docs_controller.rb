class DocsController < ApplicationController
  skip_before_action :authenticate_user!, raise: false

  def show
    return redirect_to docs_path(path: Docs::Portal::DEFAULT_SLUG) if params[:path].blank?

    @page = Docs::Portal.find(params[:path])
    return render file: Rails.public_path.join('404.html'), status: :not_found, layout: false if @page.nil?

    @sections = Docs::Portal.sections
    @prev_page, @next_page = Docs::Portal.neighbors(@page)
    render layout: 'landing'
  end

  def sitemap
    @pages = Docs::Portal.pages
    render formats: :xml
  end
end
