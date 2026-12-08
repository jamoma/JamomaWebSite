# frozen_string_literal: true

# Tests of scripts/deploy.sh with a fake rsync that records its arguments.
# Run: bundle exec ruby test/deploy_test.rb
Encoding.default_external = Encoding::UTF_8
require 'minitest/autorun'
require 'tmpdir'
require 'fileutils'
require 'open3'

ROOT = File.expand_path('..', __dir__)

class DeployTest < Minitest::Test
  def setup
    @dir = Dir.mktmpdir('deploy')
    @bin = File.join(@dir, 'bin')
    @out = File.join(@dir, 'output')
    FileUtils.mkdir_p([@bin, @out])
    File.write(File.join(@out, 'index.html'), 'x')
    File.write(File.join(@bin, 'rsync'), "#!/bin/sh\necho \"$@\" > \"#{@dir}/args\"\n")
    FileUtils.chmod(0o755, File.join(@bin, 'rsync'))
  end

  def teardown
    FileUtils.remove_entry(@dir)
  end

  def run_deploy(env, *args)
    base = { 'PATH' => "#{@bin}:#{ENV['PATH']}", 'DEPLOY_OUTPUT' => @out }
    script = File.join(ROOT, 'scripts', 'deploy.sh')
    Open3.capture2e(base.merge(env), [script, script], *args)
  end

  def recorded
    File.read(File.join(@dir, 'args'))
  end

  def test_refuses_without_user_and_path
    out, st = run_deploy({})
    refute st.success?
    assert_match(/DEPLOY_USER/, out)
  end

  def test_refuses_dangerous_paths
    ['', '/', '.', '~'].each do |path|
      _, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => path })
      refute st.success?, "path #{path.inspect} should be refused"
    end
  end

  def test_refuses_empty_output_folder
    FileUtils.rm(File.join(@out, 'index.html'))
    _, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => 'www/jamoma' })
    refute st.success?
  end

  def test_never_deletes_and_pins_the_host_key
    _, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => 'www/jamoma' })
    assert st.success?
    refute_match(/--delete/, recorded)
    assert_match(/u@login\.domeneshop\.no:www\/jamoma/, recorded)
    assert_match(/StrictHostKeyChecking=yes/, recorded)
    assert_match(/known_hosts/, recorded)
  end

  def test_dry_run_adds_n
    _, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => 'www/jamoma' }, '--dry-run')
    assert st.success?
    assert_match(/(\A| )-n( |\z)|--dry-run/, recorded)
  end

  def test_key_file_is_used_when_given
    _, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => 'p/q', 'DEPLOY_KEY_FILE' => '/tmp/k' })
    assert st.success?
    assert_match(%r{-i /tmp/k}, recorded)
  end

  def test_delete_preview_is_always_a_dry_run_and_protects_the_keep_list
    _, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => 'www/jamoma' }, '--delete-preview')
    assert st.success?
    assert_match(/--delete/, recorded)
    assert_match(/--dry-run|(\A| )-n( |\z)/, recorded)
    assert_match(/--exclude-from=.*keep\.txt/, recorded)
  end

  def test_delete_preview_lists_only_the_deletions
    File.write(File.join(@bin, 'rsync'), "#!/bin/sh\necho '>f+++++++++ new.html'\necho '*deleting   old/page.html'\n")
    out, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => 'www/jamoma' }, '--delete-preview')
    assert st.success?
    assert_includes out, 'old/page.html'
    refute_includes out, 'new.html'
    assert_match(/1 file/, out)
  end

  def test_plain_deploy_still_never_deletes
    _, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => 'www/jamoma' })
    assert st.success?
    refute_match(/--delete/, recorded)
    refute_match(/exclude-from/, recorded)
  end

  def test_delete_now_deletes_after_upload_protects_the_keep_list_and_is_limited
    _, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => 'www/jamoma' }, '--delete-now')
    assert st.success?
    assert_match(/--delete-after/, recorded)
    assert_match(/--max-delete=110/, recorded)
    assert_match(/--exclude-from=.*keep\.txt/, recorded)
    refute_match(/--dry-run|(\A| )-n( |\z)/, recorded)
  end

  def test_delete_now_limit_can_be_set
    _, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => 'www/jamoma', 'DEPLOY_MAX_DELETE' => '7' }, '--delete-now')
    assert st.success?
    assert_match(/--max-delete=7( |\z)/, recorded)
  end

  def test_backup_tutorials_only_reads_the_server_folder
    dest = File.join(@dir, 'backup')
    _, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => 'www/jamoma' }, '--backup-tutorials', dest)
    assert st.success?
    assert_match(%r{u@login\.domeneshop\.no:www/jamoma/tutorials/ #{Regexp.escape(dest)}/?\s*\z}, recorded)
    refute_match(/--delete|--remove-source-files/, recorded)
    assert_match(/StrictHostKeyChecking=yes/, recorded)
  end

  def test_backup_tutorials_needs_a_folder
    _, st = run_deploy({ 'DEPLOY_USER' => 'u', 'DEPLOY_PATH' => 'www/jamoma' }, '--backup-tutorials')
    refute st.success?
  end
end
