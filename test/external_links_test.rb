# frozen_string_literal: true

# scripts/check_external_links.rb: which links it collects and how it judges an answer.
# Run: bundle exec ruby test/external_links_test.rb
Encoding.default_external = Encoding::UTF_8
require 'minitest/autorun'
require 'socket'
require 'webrick'

load File.expand_path('../scripts/check_external_links.rb', __dir__)

class ExternalLinksTest < Minitest::Test
  def test_extracts_external_links_only_and_unescapes_them
    html = <<~HTML
      <a href="http://example.com/a?x=1&amp;y=2#frag">a</a>
      <a href='https://jamoma.org/blog/'>own</a>
      <a href="https://www.jamoma.org/x">own too</a>
      <a href="/internal/">internal</a>
      <a href="mailto:x@example.com">mail</a>
      <a href="https://example.com/a?x=1&amp;y=2">same again</a>
    HTML
    assert_equal ['http://example.com/a?x=1&y=2', 'https://example.com/a?x=1&y=2'], ExternalLinks.extract(html)
  end

  def test_judges_answers
    assert_equal :ok, ExternalLinks.judge(200)
    assert_equal :ok, ExternalLinks.judge(301)
    assert_equal :dead, ExternalLinks.judge(404)
    assert_equal :dead, ExternalLinks.judge(410)
    assert_equal :dead, ExternalLinks.judge(:dns)
    assert_equal :dead, ExternalLinks.judge(:refused)
    %w[401 403 429 500 503 520 522].each { |c| assert_equal :uncertain, ExternalLinks.judge(c.to_i), c }
    assert_equal :uncertain, ExternalLinks.judge(:timeout)
  end

  def test_status_of_a_real_answer_and_a_missing_page
    server = WEBrick::HTTPServer.new(Port: 0, BindAddress: '127.0.0.1', Logger: WEBrick::Log.new(File::NULL), AccessLog: [])
    server.mount_proc('/ok') { |_, res| res.body = 'hi' }
    server.mount_proc('/moved') { |_, res| res.set_redirect(WEBrick::HTTPStatus::MovedPermanently, '/ok') }
    port = server.config[:Port]
    Thread.new { server.start }
    assert_equal 200, ExternalLinks.status("http://127.0.0.1:#{port}/ok")
    assert_equal 200, ExternalLinks.status("http://127.0.0.1:#{port}/moved")
    assert_equal 404, ExternalLinks.status("http://127.0.0.1:#{port}/nope")
    server.shutdown
  end

  def test_status_of_a_port_nobody_listens_on
    listener = TCPServer.new('127.0.0.1', 0)
    port = listener.addr[1]
    listener.close
    assert_equal :refused, ExternalLinks.status("http://127.0.0.1:#{port}/")
  end
end
