require 'digest'

# Address of a file under content/ with a short fingerprint of its content (?v=...), so that browsers
# fetch a changed stylesheet at once instead of keeping an old copy for months.
module AssetHelper
  def asset_url(path)
    file = File.expand_path("../content#{path}", __dir__)
    return path unless File.file?(file)

    "#{path}?v=#{Digest::MD5.hexdigest(File.binread(file))[0, 8]}"
  end
end
