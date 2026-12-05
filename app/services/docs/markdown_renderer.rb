class Docs::MarkdownRenderer < CommonMarker::HtmlRenderer
  EXTENSIONS = [:table, :autolink, :strikethrough].freeze
  ALERT_STYLES = {
    'NOTE' => 'border-sky-500 bg-sky-50',
    'TIP' => 'border-emerald-500 bg-emerald-50',
    'IMPORTANT' => 'border-violet-500 bg-violet-50',
    'WARNING' => 'border-amber-500 bg-amber-50',
    'CAUTION' => 'border-red-500 bg-red-50'
  }.freeze
  ALERT_REGEX = /^> \[!(#{ALERT_STYLES.keys.join('|')})\][ \t]*\n((?:>.*(?:\n|\z))*)/

  def self.render(markdown)
    doc = CommonMarker.render_doc(convert_alerts(markdown), :UNSAFE, EXTENSIONS)
    new(options: :UNSAFE, extensions: EXTENSIONS).render(doc)
  end

  # GitHub-style "> [!NOTE]" alerts become styled blocks; the blank lines keep the body parsed as markdown.
  def self.convert_alerts(markdown)
    markdown.gsub(ALERT_REGEX) do
      type, quote = Regexp.last_match.captures
      "<div class=\"my-6 rounded-r-lg border-l-4 px-5 py-1 #{ALERT_STYLES[type]}\">\n\n#{quote.gsub(/^> ?/, '')}\n</div>\n"
    end
  end

  def self.heading_id(text)
    text.unicode_normalize(:nfkd).gsub(/\p{Mn}/, '').tr('đĐ', 'dD').parameterize
  end

  def header(node)
    block do
      out('<h', node.header_level, " id=\"#{self.class.heading_id(node.to_plaintext.strip)}\">", :children, '</h', node.header_level, '>')
    end
  end
end
