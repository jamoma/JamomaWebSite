<!DOCTYPE HTML>
<html lang="en">

  <head>
	<meta charset="utf-8">
	<link rel="shortcut icon" href="/images/favicon.ico" type="image/x-icon" />
	<link href="http://feeds.feedburner.com/Jamoma" rel="alternate" title="Jamoma News" type="application/atom+xml" />
	<title>Jamoma - </title>
	
	<link rel="stylesheet" type="text/css" href="/css/style.css" media="screen">

	<!-- Add jQuery library -->
<script type="text/javascript" src="/fancyBox/lib/jquery-1.8.2.min.js"></script>

<!-- Add mousewheel plugin (this is optional) -->
<script type="text/javascript" src="/fancyBox/lib/jquery.mousewheel-3.0.6.pack.js"></script>

<!-- Add fancyBox main JS and CSS files -->
<script type="text/javascript" src="/fancyBox/source/jquery.fancybox.js?v=2.1.3"></script>
<link rel="stylesheet" type="text/css" href="/fancyBox/source/jquery.fancybox.css?v=2.1.2" media="screen" />

<!-- Add Button helper (this is optional) -->
<link rel="stylesheet" type="text/css" href="/fancyBox/source/helpers/jquery.fancybox-buttons.css?v=1.0.5" />
<script type="text/javascript" src="/fancyBox/source/helpers/jquery.fancybox-buttons.js?v=1.0.5"></script>

<!-- Add Thumbnail helper (this is optional) -->
<link rel="stylesheet" type="text/css" href="/fancyBox/source/helpers/jquery.fancybox-thumbs.css?v=1.0.7" />
<script type="text/javascript" src="/fancyBox/source/helpers/jquery.fancybox-thumbs.js?v=1.0.7"></script>

<!-- Add Media helper (this is optional) -->
<script type="text/javascript" src="/fancyBox/source/helpers/jquery.fancybox-media.js?v=1.0.5"></script>

<script type="text/javascript">
	$(document).ready(function() {
		/*
		 *  Simple image gallery. Uses default settings
		 */

		$('.fancybox').fancybox();

		/*
		 *  Different effects
		 */

		// Change title type, overlay closing speed
		$(".fancybox-effects-a").fancybox({
			helpers: {
				title : {
					type : 'outside'
				},
				overlay : {
					speedOut : 0
				}
			}
		});

		// Disable opening and closing animations, change title type
		$(".fancybox-effects-b").fancybox({
			openEffect  : 'none',
			closeEffect	: 'none',

			helpers : {
				title : {
					type : 'over'
				}
			}
		});

		// Set custom style, close if clicked, change title type and overlay color
		$(".fancybox-effects-c").fancybox({
			wrapCSS    : 'fancybox-custom',
			closeClick : true,

			openEffect : 'none',

			helpers : {
				title : {
					type : 'inside'
				},
				overlay : {
					css : {
						'background' : 'rgba(238,238,238,0.85)'
					}
				}
			}
		});

		// Remove padding, set opening and closing animations, close if clicked and disable overlay
		$(".fancybox-effects-d").fancybox({
			padding: 0,

			openEffect : 'elastic',
			openSpeed  : 150,

			closeEffect : 'elastic',
			closeSpeed  : 150,

			closeClick : true,

			helpers : {
				overlay : null
			}
		});

		/*
		 *  Button helper. Disable animations, hide close button, change title type and content
		 */

		$('.fancybox-buttons').fancybox({
			openEffect  : 'none',
			closeEffect : 'none',

			prevEffect : 'none',
			nextEffect : 'none',

			closeBtn  : false,

			helpers : {
				title : {
					type : 'inside'
				},
				buttons	: {}
			},

			afterLoad : function() {
				this.title = 'Image ' + (this.index + 1) + ' of ' + this.group.length + (this.title ? ' - ' + this.title : '');
			}
		});


		/*
		 *  Thumbnail helper. Disable animations, hide close button, arrows and slide to next gallery item if clicked
		 */

		$('.fancybox-thumbs').fancybox({
			prevEffect : 'none',
			nextEffect : 'none',

			closeBtn  : false,
			arrows    : false,
			nextClick : true,

			helpers : {
				thumbs : {
					width  : 50,
					height : 50
				}
			}
		});

		/*
		 *  Media helper. Group items, disable animations, hide arrows, enable media and button helpers.
		*/
		$('.fancybox-media')
			.attr('rel', 'media-gallery')
			.fancybox({
				openEffect : 'none',
				closeEffect : 'none',
				prevEffect : 'none',
				nextEffect : 'none',

				arrows : false,
				helpers : {
					media : {},
					buttons : {}
				}
			});

		/*
		 *  Open manually
		 */

		$("#fancybox-manual-a").click(function() {
			$.fancybox.open('1_b.jpg');
		});

		$("#fancybox-manual-b").click(function() {
			$.fancybox.open({
				href : 'iframe.html',
				type : 'iframe',
				padding : 5
			});
		});

		$("#fancybox-manual-c").click(function() {
			$.fancybox.open([
				{
					href : '1_b.jpg',
					title : 'My title'
				}, {
					href : '2_b.jpg',
					title : '2nd title'
				}, {
					href : '3_b.jpg'
				}
			], {
				helpers : {
					thumbs : {
						width: 75,
						height: 50
					}
				}
			});
		});


	});
</script>
<style type="text/css">
	.fancybox-custom .fancybox-skin {
		box-shadow: 0 0 50px #222;
	}
</style>
	
	<!-- you don't need to keep this, but it's cool for stats! -->
	<meta name="generator" content="nanoc 3.6.2"> 
</head>





 		

  <body>
	  	<header id="header">
		<p align="center"><a href="/"><img alt="Jamoma" src="/images/jamoma-main.png"/></a></p>
		<h1 align="center">Jamoma</h1>
		<p align="center">Modular Patching and Programming for Realtime&nbsp;Media</p>
	</header>

	  
	  <section id="main">
		  <h1 class="top"></h1>
		  <p>/*</p>
<ul>
	<li>Copyright &#169; 2009, webvariants GbR, http://www.webvariants.de<br />
 *</li>
	<li>This file is published under the <span class="caps"><span class="caps">MIT</span></span> license. The license text is&nbsp;contained</li>
	<li>in the attached <span class="caps"><span class="caps">LICENSE</span></span> file and online available at:<br />
 *</li>
	<li>http://www.opensource.org/licenses/mit-license.php<br />
 */</li>
</ul>
<p>/**</p>
<ul>
	<li>jQuery Hyphenator Plugin<br />
 *</li>
	<li>This plugin integrates the Hyphenator, written for client-side hyphenation&nbsp;of</li>
	<li>texts on websites. The project itself is located at Google Code and&nbsp;published</li>
	<li>under the <span class="caps"><span class="caps">LGPL</span></span>.</li>
	<li>The required patterns are loaded dynamically from Google Code. To&nbsp;increase</li>
	<li>performance, it is possible to do some optimizations and serve the Patterns&nbsp;by</li>
	<li>yourselve. See http://code.google.com/p/hyphenator/wiki/en_Optimizations&nbsp;for</li>
	<li>details and the full source code.<br />
 *</li>
	<li>Installation:</li>
	<li>Load the files hyphenator.min.js and jquery.hyphenator.min.js in the <span class="caps"><span class="caps">HTML</span></span>-head.</li>
	<li></li>
	<li>Usage:<br />
 *</li>
	<li>$(&#8216;p, ol, ul&#8217;).hyphenate();<br />
 *</li>
	<li>It&#8217;s possible to add your own options&nbsp;(see</li>
	<li>http://code.google.com/p/hyphenator/wiki/en_Public<span class="caps">API</span> for a list of&nbsp;all</li>
	<li>allowed options):<br />
 *</li>
	<li>$(&#8216;p&#8217;).hyphenate({hyphenchar: &#8216;|&#8217;});<br />
 *</li>
	<li>It&#8217;s recommended that you add the minimized version of this plugin to&nbsp;your</li>
	<li>website, to reduce loading time. So use the jquery.hyphenator.min.js file.<br />
 *</li>
	<li>@author    Christoph Mewes, Dave&nbsp;Gööck</li>
	<li>@license   <span class="caps"><span class="caps">MIT</span></span>&nbsp;(http://www.opensource.org/licenses/mit-license.php)</li>
	<li>@copyright webvariants GbR&nbsp;(http://www.webvariants.de)</li>
	<li>@version   <span class="caps">1.1.0</span><br />
 */<br />
(function($) {<br />
	$.fn.hyphenate = function(options) {<br />
		var myself = this;<br />
		settings = {<br />
			selectorfunction: function() { return myself; },<br />
			intermediatestate: &#8216;visible&#8217;<br />
		};</li>
</ul>
<p>if (options) {<br />
			$.extend(settings, options);<br />
		}</p>
<p>Hyphenator.config(settings);<br />
		Hyphenator.run();</p>
<p>return this;<br />
	}<br />
})(jQuery);</p>
		  	<footer id="footer">
		<hr/>
		
		<p class="contact">	<a href="https://www.facebook.com/jamoma.project/">Facebook</a>&nbsp;| 
							<a href="https://twitter.com/jamomaproject">Twitter</a>&nbsp;| 
							<a href="https://github.com/jamoma">Github</a>&nbsp;| 
							<a href="/forum-users">Forum</a>&nbsp;|
							<a href="/forum-developers/">Developers</a>
							<br/>
							<a href="/blog/">Blog</a>&nbsp;| 
							<a href="/publications/">Research</a>&nbsp;|  
							<a href="/support/">Support</a>&nbsp;|  
							<a href="mailto:jamoma@jamoma.org">Email</a>&nbsp;|
							<a href="/privacy/">Privacy&nbsp;Policy</a>
		</p>

		<p>	Copyright © 2003-2015 by the contributing authors.<br/>
			This site is generously hosted by <a href="http://www.bek.no"><span class="caps">BEK</span></a>.
		</p>

	</footer>

	  </section> <!-- id="main" -->  

	  <script type="text/javascript">
var gaJsHost = (("https:" == document.location.protocol) ? "https://ssl." : "http://www.");
document.write(unescape("%3Cscript src='" + gaJsHost + "google-analytics.com/ga.js' type='text/javascript'%3E%3C/script%3E"));
</script>&nbsp;<script type="text/javascript">
try {
var pageTracker = _gat._getTracker("UA-7627003-4");
pageTracker._trackPageview();
} catch(err) {}
</script>


  </body>
</html>
