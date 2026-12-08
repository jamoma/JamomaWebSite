require 'erb'

# Image with a thumbnail that opens in the lightbox (GLightbox, see layouts/head.html).
# Images with the same +context+ form one gallery (arrows between them).
# The class fancybox stays next to glightbox: styles.css, cached in a browser from before the change, only knows that one.
# +effect+ is accepted for old callers and ignored: the fancyBox effects are gone.
module FancyImageHelper
  def fancyImage(item, image, thumb="useImage", caption="useImageTitle", context="fancybox", effect="normal")
    thumb = image if thumb == "useImage"
    caption = image if caption == "useImageTitle"

    base = @item.identifier.to_s
    text = ERB::Util.html_escape(caption)
    "<p class=\"text-center fancy-paragraph\"><a class=\"glightbox fancybox\" href=\"#{base}#{image}\" " \
      "data-gallery=\"#{ERB::Util.html_escape(context)}\" data-title=\"#{text}\" title=\"#{text}\"> " \
      "<img alt=\"#{text}\" class=\"rounded\" src=\"#{base}#{thumb}\"/></a></p>"
  end
end
