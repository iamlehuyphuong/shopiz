class Docs::Portal
  ROOT = Rails.root.join('docs/vi')
  DEFAULT_SLUG = 'introduction/overview'.freeze
  FRONT_MATTER_REGEX = /\A---\s*\n(.*?)\n---\s*\n/m

  Section = Struct.new(:title, :pages, keyword_init: true)
  Page = Struct.new(:slug, :title, :description, :html, keyword_init: true)

  class << self
    def sections
      return load_sections if Rails.env.development?

      @sections ||= load_sections
    end

    def pages
      sections.flat_map(&:pages)
    end

    def find(slug)
      pages.find { |page| page.slug == slug }
    end

    def neighbors(page)
      index = pages.index(page)
      [index.positive? ? pages[index - 1] : nil, pages[index + 1]]
    end

    private

    def load_sections
      navigation = JSON.parse(ROOT.join('navigation.json').read)
      navigation.map do |group, config|
        Section.new(title: config['title'], pages: config['items'].map { |item| load_page("#{group}/#{item}") })
      end
    end

    def load_page(slug)
      source = ROOT.join("#{slug}.md").read
      front_matter = source[FRONT_MATTER_REGEX, 1]
      meta = front_matter ? YAML.safe_load(front_matter) : {}

      Page.new(
        slug: slug,
        title: meta['title'],
        description: meta['description'],
        html: Docs::MarkdownRenderer.render(source.sub(FRONT_MATTER_REGEX, ''))
      )
    end
  end
end
