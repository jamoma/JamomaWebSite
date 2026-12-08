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
		  <p>/*!</p>
<ul>
	<li>Hyphenator <span class="caps">2.5.0</span> &#8211; client side hyphenation for&nbsp;webbrowsers</li>
	<li>Copyright &#169; 2010  Mathias Nater, Zürich (mathias at mnn dot&nbsp;ch)</li>
	<li>Project and Source hosted on&nbsp;http://code.google.com/p/hyphenator/</li>
	<li></li>
	<li>This JavaScript code is free software: you can&nbsp;redistribute</li>
	<li>it and/or modify it under the terms of the <span class="caps"><span class="caps">GNU</span></span>&nbsp;Lesser</li>
	<li>General Public License (<span class="caps"><span class="caps">GNU</span></span> <span class="caps"><span class="caps">LGPL</span></span>) as published by the Free&nbsp;Software</li>
	<li>Foundation, either version 3 of the License, or (at your&nbsp;option)</li>
	<li>any later version.  The code is distributed <span class="caps"><span class="caps">WITHOUT</span></span> <span class="caps"><span class="caps">ANY</span></span> <span class="caps"><span class="caps">WARRANTY</span></span>;</li>
	<li>without even the implied warranty of <span class="caps"><span class="caps">MERCHANTABILITY</span></span> or <span class="caps"><span class="caps">FITNESS</span></span></li>
	<li><span class="caps"><span class="caps">FOR</span></span> A <span class="caps"><span class="caps">PARTICULAR</span></span> <span class="caps"><span class="caps">PURPOSE</span></span>.  See the <span class="caps"><span class="caps">GNU</span></span> <span class="caps"><span class="caps">GPL</span></span> for more details.<br />
 *</li>
	<li>As additional permission under <span class="caps"><span class="caps">GNU</span></span> <span class="caps"><span class="caps">GPL</span></span> version 3 section 7,&nbsp;you</li>
	<li>may distribute non-source (e.g., minimized or compacted) forms&nbsp;of</li>
	<li>that code without the copy of the <span class="caps"><span class="caps">GNU</span></span> <span class="caps"><span class="caps">GPL</span></span> normally required&nbsp;by</li>
	<li>section 4, provided you include this license notice and a <span class="caps"><span class="caps">URL</span></span></li>
	<li>through which recipients can access the Corresponding Source.<br />
 */</li>
</ul>
<p>/*</p>
<ul>
	<li>Comments are jsdoctoolkit formatted. See jsdoctoolkit.org<br />
 */</li>
</ul>
<p>/* The following comment is for JSLint: <strong>/<br />
/</strong>global window, ActiveXObject, unescape <strong>/<br />
/</strong>jslint white: true, browser: true, onevar: true, undef: true, nomen: true, eqeqeq: true, newcap: true, immed: true&nbsp;*/</p>
<p>/**</p>
<ul>
	<li>@fileOverview</li>
	<li>A script that does hyphenation in (X)<span class="caps"><span class="caps">HTML</span></span>&nbsp;files</li>
	<li><code>author Mathias Nater, &lt;a href = "mailto:mathias</code>mnn.ch&#8221;&gt;mathias@mnn.ch</a></li>
	<li>@version <span class="caps">2.5.0</span><br />
  */</li>
</ul>
<p>/**</p>
<ul>
	<li>@constructor</li>
	<li>@description Provides all functionality to do hyphenation, except the patterns that are&nbsp;loaded</li>
	<li>externally.</li>
	<li>@namespace Holds all methods and&nbsp;properties</li>
	<li>@example</li>
	<li>&lt;script src = &#8220;Hyphenator.js&#8221; type = &#8220;text/javascript&#8221;&gt;&lt;/script&gt;<br />
 * &lt;script type = &#8220;text/javascript&#8221;&gt;<br />
 *   Hyphenator.run();<br />
 * &lt;/script&gt;<br />
 */<br />
var Hyphenator = (function ()&nbsp;{</li>
</ul>
<p>/**<br />
	 * @name Hyphenator-languageHint<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A string to be displayed in a prompt if the language can&#8217;t be guessed.<br />
	 * If you add hyphenation patterns change this string.<br />
	 * Internally, this string is used to define languages that are supported by Hyphenator.<br />
	 * @see Hyphenator-supportedLang<br />
	 * @type string<br />
	 * @private<br />
	 * @see Hyphenator-autoSetMainLanguage<br />
	 */<br />
	var languageHint = &#8216;cs, da, bn, de, en, es, fi, fr, gu, hi, hu, hy, it, kn, lt, ml, nl, or, pa, pl, pt, ru, sv, ta, te, tr,&nbsp;uk&#8217;,</p>
<p>/**<br />
	 * <code>name Hyphenator-supportedLang
	 * @fieldOf Hyphenator
	 * @description
	 * A generated key-value object that stores supported languages.
	 * The languages are retrieved from {</code>link Hyphenator-languageHint}.<br />
	 * @type object<br />
	 * @private<br />
	 * @example<br />
	 * Check if language lang is supported:<br />
	 * if (supportedLang[lang])<br />
	 */<br />
	supportedLang = (function () {<br />
		var k, i = 0, a = languageHint.split(&#8217;, &#8217;), r = {};<br />
		while (!!(k = a[i++])) {<br />
			r[k] = true;<br />
		}<br />
		return r;<br />
	}()),</p>
<p>/**<br />
	 * @name Hyphenator-prompterStrings<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A key-value object holding the strings to be displayed if the language can&#8217;t be guessed<br />
	 * If you add hyphenation patterns change this string.<br />
	 * @type object<br />
	 * @private<br />
	 * @see Hyphenator-autoSetMainLanguage<br />
	 */	<br />
	prompterStrings = {<br />
		<span class="quo">&#8216;</span>cs&#8217;: &#8216;Jazyk této internetové stránky nebyl automaticky rozpoznán. Určete prosím její jazyk:&#8217;,<br />
		<span class="quo">&#8216;</span>da&#8217;: &#8216;Denne websides sprog kunne ikke bestemmes. Angiv venligst sprog:&#8217;,<br />
		<span class="quo">&#8216;</span>de&#8217;: &#8216;Die Sprache dieser Webseite konnte nicht automatisch bestimmt werden. Bitte Sprache angeben:&#8217;,<br />
		<span class="quo">&#8216;</span>en&#8217;: &#8216;The language of this website could not be determined automatically. Please indicate the main language:&#8217;,<br />
		<span class="quo">&#8216;</span>es&#8217;: &#8216;El idioma del sitio no pudo determinarse autom%E1ticamente. Por favor, indique el idioma principal:&#8217;,<br />
		<span class="quo">&#8216;</span>fi&#8217;: &#8216;Sivun kielt%<span class="caps">E4</span> ei tunnistettu automaattisesti. M%<span class="caps">E4</span>%E4rit%<span class="caps">E4</span> sivun p%<span class="caps">E4</span>%E4kieli:&#8217;,<br />
		<span class="quo">&#8216;</span>fr&#8217;: &#8216;La langue de ce site n%u2019a pas pu %EAtre d%E9termin%E9e automatiquement. Veuillez indiquer une langue, s.v.p.%<span class="caps">A0</span>:&#8217;,<br />
		<span class="quo">&#8216;</span>hu&#8217;: &#8216;A weboldal nyelvét nem sikerült automatikusan megállapítani. Kérem adja meg a nyelvet:&#8217;,<br />
		<span class="quo">&#8216;</span>hy&#8217;: &#8216;Չհաջողվեց հայտնաբերել այս կայքի լեզուն։ Խնդրում ենք նշեք հիմնական լեզուն՝&#8217;,<br />
		<span class="quo">&#8216;</span>it&#8217;: &#8216;Lingua del sito sconosciuta. Indicare una lingua, per favore:&#8217;,<br />
		<span class="quo">&#8216;</span>lt&#8217;: &#8216;Nepavyko automatiškai nustatyti šios svetainės kalbos. Prašome įvesti kalbą:&#8217;,<br />
		<span class="quo">&#8216;</span>ml&#8217;: &#8216;ഈ വെ%u<span class="caps">0D2C</span>%u<span class="caps">0D4D</span>%u<span class="caps">200C</span>സൈറ്റിന്റെ ഭാഷ കണ്ടുപിടിയ്ക്കാ%u<span class="caps">0D28</span>%u<span class="caps">0D4D</span>%u<span class="caps">200D</span> കഴിഞ്ഞില്ല. ഭാഷ ഏതാണെന്നു തിരഞ്ഞെടുക്കുക:&#8217;,<br />
		<span class="quo">&#8216;</span>nl&#8217;: &#8216;De taal van deze website kan niet automatisch worden bepaald. Geef de hoofdtaal op:&#8217;,<br />
		<span class="quo">&#8216;</span>pt&#8217;: &#8216;A língua deste site não pôde ser determinada automaticamente. Por favor indique a língua principal:&#8217;,<br />
		<span class="quo">&#8216;</span>ru&#8217;: &#8216;Язык этого сайта не может быть определен автоматически. Пожалуйста укажите язык:&#8217;,<br />
		<span class="quo">&#8216;</span>sv&#8217;: &#8216;Spr%E5ket p%<span class="caps">E5</span> den h%E4r webbplatsen kunde inte avg%F6ras automatiskt. V%E4nligen ange:&#8217;,<br />
		<span class="quo">&#8216;</span>tr&#8217;: &#8216;Bu web sitesinin dilini otomatik olarak tespit edilememiştir. Lütfen ana dili gösterir:&#8217;,<br />
		<span class="quo">&#8216;</span>uk&#8217;: &#8216;Мова цього веб-сайту не може бути визначена автоматично. Будь ласка, вкажіть головну мову:&#8217;<br />
	},</p>
<p>/**<br />
	 * @name Hyphenator-basePath<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A string storing the basepath from where Hyphenator.js was loaded.<br />
	 * This is used to load the patternfiles.<br />
	 * The basepath is determined dynamically by searching all script-tags for Hyphenator.js<br />
	 * If the path cannot be determined http://hyphenator.googlecode.com/svn/trunk/ is used as fallback.<br />
	 * @type string<br />
	 * @private<br />
	 * @see Hyphenator-loadPatterns<br />
	 */<br />
	basePath = (function () {<br />
		var s = document.getElementsByTagName(&#8216;script&#8217;), i = 0, p, src, t;<br />
		while (!!(t = s[i++])) {<br />
			if (!t.src) {<br />
				continue;<br />
			}<br />
			src = t.src;<br />
			p = src.indexOf(&#8216;Hyphenator.js&#8217;);<br />
			if (p !== -1) {<br />
				return src.substring(0, p);<br />
			}<br />
		}<br />
		return &#8216;http://hyphenator.googlecode.com/svn/trunk/&#8217;;<br />
	}()),</p>
<p>/**<br />
	 * @name Hyphenator-isLocal<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * isLocal is true, if Hyphenator is loaded from the same domain, as the webpage, but false, if<br />
	 * it&#8217;s loaded from an external source (i.e. directly from google.code)<br />
	 */<br />
	isLocal = (function () {<br />
		var re = false;<br />
		if (window.location.href.indexOf(basePath) !== -1) {<br />
			re = true;<br />
		}<br />
		return re;<br />
	}()),</p>
<p>/**<br />
	 * @name Hyphenator-documentLoaded<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * documentLoaded is true, when the <span class="caps"><span class="caps">DOM</span></span> has been loaded. This is set by runOnContentLoaded<br />
	 */<br />
	documentLoaded =&nbsp;false,</p>
<p>/**<br />
	 * @name Hyphenator-dontHyphenate<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A key-value object containing all html-tags whose content should not be hyphenated<br />
	 * @type object<br />
	 * @private<br />
	 * @see Hyphenator-hyphenateElement<br />
	 */<br />
	dontHyphenate = {&#8217;script&#8217;: true, &#8216;code&#8217;: true, &#8216;pre&#8217;: true, &#8216;img&#8217;: true, &#8216;br&#8217;: true, &#8216;samp&#8217;: true, &#8216;kbd&#8217;: true, &#8216;var&#8217;: true, &#8216;abbr&#8217;: true, &#8216;acronym&#8217;: true, &#8216;sub&#8217;: true, &#8216;sup&#8217;: true, &#8216;button&#8217;: true, &#8216;option&#8217;: true, &#8216;label&#8217;: true, &#8216;textarea&#8217;:&nbsp;true},</p>
<p>/**<br />
	 * @name Hyphenator-enableCache<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A variable to set if caching is enabled or not<br />
	 * @type boolean<br />
	 * @default true<br />
	 * @private<br />
	 * @see Hyphenator.config<br />
	 * @see hyphenateWord<br />
	 */<br />
	enableCache =&nbsp;true,</p>
<p>/**<br />
	 * @name Hyphenator-enableReducedPatternSet<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A variable to set if storing the used patterns is set<br />
	 * @type boolean<br />
	 * @default false<br />
	 * @private<br />
	 * @see Hyphenator.config<br />
	 * @see hyphenateWord<br />
	 * @see Hyphenator.getRedPatternSet<br />
	 */	<br />
	enableReducedPatternSet =&nbsp;false,</p>
<p>/**<br />
	 * @name Hyphenator-enableRemoteLoading<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A variable to set if pattern files should be loaded remotely or not<br />
	 * @type boolean<br />
	 * @default true<br />
	 * @private<br />
	 * @see Hyphenator.config<br />
	 * @see Hyphenator-loadPatterns<br />
	 */<br />
	enableRemoteLoading =&nbsp;true,</p>
<p>/**<br />
	 * @name Hyphenator-displayToggleBox<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A variable to set if the togglebox should be displayed or not<br />
	 * @type boolean<br />
	 * @default false<br />
	 * @private<br />
	 * @see Hyphenator.config<br />
	 * @see Hyphenator-toggleBox<br />
	 */<br />
	displayToggleBox =&nbsp;false,</p>
<p>/**<br />
	 * @name Hyphenator-hyphenateClass<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A string containing the css-class-name for the hyphenate class<br />
	 * @type string<br />
	 * @default &#8216;hyphenate&#8217;<br />
	 * @private<br />
	 * @example<br />
	 * &lt;p class = &#8220;hyphenate&#8221;&gt;Text&lt;/p&gt;<br />
	 * @see Hyphenator.config<br />
	 */<br />
	hyphenateClass =&nbsp;&#8216;hyphenate&#8217;,</p>
<p>/**<br />
	 * @name Hyphenator-dontHyphenateClass<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A string containing the css-class-name for elements that should not be hyphenated<br />
	 * @type string<br />
	 * @default &#8216;donthyphenate&#8217;<br />
	 * @private<br />
	 * @example<br />
	 * &lt;p class = &#8220;donthyphenate&#8221;&gt;Text&lt;/p&gt;<br />
	 * @see Hyphenator.config<br />
	 */<br />
	dontHyphenateClass =&nbsp;&#8216;donthyphenate&#8217;,</p>
<p>/**<br />
	 * @name Hyphenator-min<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A number wich indicates the minimal length of words to hyphenate.<br />
	 * @type number<br />
	 * @default 6<br />
	 * @private<br />
	 * @see Hyphenator.config<br />
	 */	<br />
	min =&nbsp;6,</p>
<p>/**<br />
	 * @name Hyphenator-isBookmarklet<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * Indicates if Hyphanetor runs as bookmarklet or not.<br />
	 * @type boolean<br />
	 * @default false<br />
	 * @private<br />
	 */	<br />
	isBookmarklet = (function () {<br />
		var loc = null, re = false, jsArray = document.getElementsByTagName(&#8216;script&#8217;), i, l;<br />
		for (i = 0, l = jsArray.length; i &lt; l; i++) {<br />
			if (!!jsArray[i].getAttribute(&#8216;src&#8217;)) {<br />
				loc = jsArray[i].getAttribute(&#8216;src&#8217;);<br />
			}<br />
			if (!loc) {<br />
				continue;<br />
			} else if (loc.indexOf(&#8216;Hyphenator.js?bm=true&#8217;) !== -1) {<br />
				re = true;<br />
			}<br />
		}<br />
		return re;<br />
	}()),</p>
<p>/**<br />
	 * @name Hyphenator-mainLanguage<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * The general language of the document<br />
	 * @type number<br />
	 * @private<br />
	 * @see Hyphenator-autoSetMainLanguage<br />
	 */	<br />
	mainLanguage =&nbsp;null,</p>
<p>/**<br />
	 * <code>name Hyphenator-elements
	 * @fieldOf Hyphenator
	 * @description
	 * An array holding all elements that have to be hyphenated. This var is filled by
	 * {</code>link Hyphenator-gatherDocumentInfos}<br />
	 * @type array<br />
	 * @private<br />
	 */	<br />
	elements =&nbsp;[],</p>
<p>/**<br />
	 * @name Hyphenator-exceptions<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * An object containing exceptions as comma separated strings for each language.<br />
	 * When the language-objects are loaded, their exceptions are processed, copied here and then deleted.<br />
	 * @see Hyphenator-prepareLanguagesObj<br />
	 * @type object<br />
	 * @private<br />
	 */	<br />
	exceptions =&nbsp;{},</p>
<p>/**<br />
	 * <code>name Hyphenator-docLanguages
	 * @fieldOf Hyphenator
	 * @description
	 * An object holding all languages used in the document. This is filled by
	 * {</code>link Hyphenator-gatherDocumentInfos}<br />
	 * @type object<br />
	 * @private<br />
	 */	<br />
	docLanguages =&nbsp;{},</p>
<p>/**<br />
	 * @name Hyphenator-state<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A number that inidcates the current state of the script<br />
	 * 0: not initialized<br />
	 * 1: loading patterns<br />
	 * 2: ready<br />
	 * 3: hyphenation done<br />
	 * 4: hyphenation removed<br />
	 * @type number<br />
	 * @private<br />
	 */	<br />
	state =&nbsp;0,</p>
<p>/<strong>*<br />
	 * @name Hyphenator-url<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A string containing a RegularExpression to match <span class="caps">URL</span>&#8217;s<br />
	 * @type string<br />
	 * @private<br />
	 */	<br />
	url = &#8217;(&#92;w</strong>:\/\/)?((&#92;w*:)?(&#92;w*)<code>)?((([\\d]{1,3}\\.){3}([\\d]{1,3}))|((www\\.|[a-zA-Z]\\.)?[a-zA-Z0-9\\-\\.]+\\.([a-z]{2,4})))(:\\d*)?(\/[\\w#&lt;/div&gt;&lt;div class="imageZoom"&gt;&lt;a href=":\\.?\\+=&amp;%</code>&#8221; class=&#8221;fancybox&#8221;&gt;<img src=":\\.?\\+=&%@" alt="none set" class="myCell"></a></div><div class="textSection">&#92;-]<strong>)</strong>&#8216;,<br />
	//      protocoll     usr     pwd                    ip               or                          host                 tld        port               path<br />
	/**<br />
	 *&nbsp;<code>name Hyphenator-mail
	 * @fieldOf Hyphenator
	 * @description
	 * A string containing a RegularExpression to match mail-adresses
	 * @type string
	 * @private
	 */	
	mail = '[\\w-\\.]+</code>[&#92;w&#92;.]+&#8217;,</p>
<p>/**<br />
	 * @name Hyphenator-url<span class="caps">RE</span><br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A RegularExpressions-Object for url- and mail adress matching<br />
	 * @type object<br />
	 * @private<br />
	 */		<br />
	urlOrMail<span class="caps">RE</span> = new RegExp(&#8216;(&#8217; + url + &#8216;)|(&#8217; + mail + &#8216;)&#8217;,&nbsp;&#8216;i&#8217;),</p>
<p>/**<br />
	 * @name Hyphenator-zeroWidthSpace<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A string that holds a char.<br />
	 * Depending on the browser, this is the zero with space or an empty string.<br />
	 * zeroWidthSpace is used to break URLs<br />
	 * @type string<br />
	 * @private<br />
	 */		<br />
	zeroWidthSpace = (function () {<br />
		var zws, ua = navigator.userAgent.toLowerCase();<br />
		zws = String.fromCharCode(8203); //Unicode zero width space<br />
		if (ua.indexOf(&#8216;msie 6&#8217;) !== -1) {<br />
			zws = &#8216;&#8217;; //<span class="caps">IE6</span> doesn&#8217;t support zws<br />
		}<br />
		if (ua.indexOf(&#8216;opera&#8217;) !== -1 &amp;&amp; ua.indexOf(&#8216;version/<span class="caps">10.00</span>&#8217;) !== -1) {<br />
			zws = &#8216;&#8217;; //opera 10 on <span class="caps">XP</span> doesn&#8217;t support zws<br />
		}<br />
		return zws;<br />
		//return &#8216;[zws]&#8217;;<br />
	}()),</p>
<p>/**<br />
	 * @name Hyphenator-createElem<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A function alias to document.createElement<span class="caps">NS</span> or document.createElement<br />
	 * @type function<br />
	 * @private<br />
	 */		<br />
	createElem = function (tagname) {<br />
		if (document.createElement<span class="caps">NS</span>) {<br />
			return document.createElement<span class="caps">NS</span>(&#8216;http://www.w3.org/1999/xhtml&#8217;, tagname);<br />
		} else if (document.createElement) {<br />
			return document.createElement(tagname);<br />
		}<br />
	},</p>
<p>/**<br />
	 * @name Hyphenator-onHyphenationDone<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A method to be called, when the last element has been hyphenated or the hyphenation has been<br />
	 * removed from the last element.<br />
	 * @see Hyphenator.config<br />
	 * @type function<br />
	 * @private<br />
	 */		<br />
	onHyphenationDone = function ()&nbsp;{},</p>
<p>/**<br />
	 * @name Hyphenator-onError<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A function that can be called upon an error.<br />
	 * @see Hyphenator.config<br />
	 * @type function<br />
	 * @private<br />
	 */		<br />
	onError = function (e) {<br />
		window.alert(&#8220;Hyphenator.js says:\n\nAn Error ocurred:\n&#8221; + e.message);<br />
	},</p>
<p>/<strong>*<br />
	 * @name Hyphenator-selectorFunction<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A function that has to return a HTMLNodeList of Elements to be hyphenated.<br />
	 * By default it uses the classname (&#8216;hyphenate&#8217;) to select the elements.<br />
	 * @see Hyphenator.config<br />
	 * @type function<br />
	 * @private<br />
	 */		<br />
	selectorFunction = function () {<br />
		var tmp, el = [], i, l;<br />
		if (document.getElementsByClassName) {<br />
			el = document.getElementsByClassName(hyphenateClass);<br />
		} else {<br />
			tmp = document.getElementsByTagName(&#8217;</strong>&#8217;);<br />
			l = tmp.length;<br />
			for (i = 0; i &lt; l; i++)<br />
			{<br />
				if (tmp[i].className.indexOf(hyphenateClass) !== -1 &amp;&amp; tmp[i].className.indexOf(dontHyphenateClass) === -1) {<br />
					el.push(tmp[i]);<br />
				}<br />
			}<br />
		}<br />
		return el;<br />
	},</p>
<p>/**<br />
	 * @name Hyphenator-intermediateState<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * The value of style.visibility of the text while it is hyphenated.<br />
	 * @see Hyphenator.config<br />
	 * @type string<br />
	 * @private<br />
	 */		<br />
	intermediateState =&nbsp;&#8216;hidden&#8217;,</p>
<p>/**<br />
	 * @name Hyphenator-hyphen<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A string containing the character for in-word-hyphenation<br />
	 * @type string<br />
	 * @default the soft hyphen<br />
	 * @private<br />
	 * @see Hyphenator.config<br />
	 */<br />
	hyphen =&nbsp;String.fromCharCode(173),</p>
<p>/**<br />
	 * @name Hyphenator-urlhyphen<br />
	 * @fieldOf Hyphenator<br />
	 * @description<br />
	 * A string containing the character for url/mail-hyphenation<br />
	 * @type string<br />
	 * @default the zero width space<br />
	 * @private<br />
	 * @see Hyphenator.config<br />
	 * @see Hyphenator-zeroWidthSpace<br />
	 */<br />
	urlhyphen =&nbsp;zeroWidthSpace,</p>
<p>/**<br />
	 * @name Hyphenator-Expando<br />
	 * @methodOf Hyphenator<br />
	 * @description<br />
	 * This custom object stores data for elements: storing data directly in elements<br />
	 * (DomElement.customData = foobar;) isn&#8217;t a good idea. It would lead to conflicts<br />
	 * in form elements, when the form has a child with name=&#8220;foobar&#8221;. Therefore, this<br />
	 * solution follows the approach of jQuery: the data is stored in an object and<br />
	 * referenced by a unique attribute of the element. The attribute has a name that <br />
	 * is built by the prefix &#8220;HyphenatorExpando_&#8221; and a random number, so if the very<br />
	 * very rare case occurs, that there&#8217;s already an attribute with the same name, a<br />
	 * simple reload is enough to make it function.<br />
	 * @private<br />
	 */		<br />
	Expando = (function () {<br />
		var container = {},<br />
			name = &#8220;HyphenatorExpando_&#8221; + Math.random(),<br />
			uuid = 0;<br />
		return {<br />
			getDataForElem : function (elem) {<br />
				return container[elem[name]];<br />
			},<br />
			setDataForElem : function (elem, data) {<br />
				var id;<br />
				if (elem[name] &amp;&amp; elem[name] !== &#8217;&#8217;) {<br />
					id = elem[name];<br />
				} else {<br />
					id = uuid++;<br />
					elem[name] = id;<br />
				}<br />
				container[id] = data;<br />
			},<br />
			appendDataForElem : function (elem, data) {<br />
				var k;<br />
				for (k in data) {<br />
					if (data.hasOwnProperty(k)) {<br />
						container[elem[name]][k] = data[k];<br />
					}<br />
				}<br />
			},<br />
			delDataOfElem : function (elem) {<br />
				delete container[elem[name]];<br />
			}<br />
		};<br />
	}()),</p>
<p>/*<br />
	 * runOnContentLoaded is based od jQuery.bindReady()<br />
	 * see<br />
	 * jQuery JavaScript Library v<span class="caps">1.3.2</span><br />
	 * http://jquery.com/<br />
	 *<br />
	 * Copyright &#169; 2009 John Resig<br />
	 * Dual licensed under the <span class="caps"><span class="caps">MIT</span></span> and <span class="caps"><span class="caps">GPL</span></span> licenses.<br />
	 * http://docs.jquery.com/License<br />
	 *<br />
	 * Date: 2009-02-19 17:34:21 -0500 (Thu, 19 Feb 2009)<br />
	 * Revision: 6246<br />
	 <strong>/<br />
	/</strong>*<br />
	 * @name Hyphenator-runOnContentLoaded<br />
	 * @methodOf Hyphenator<br />
	 * @description<br />
	 * A crossbrowser solution for the DOMContentLoaded-Event based on jQuery<br />
	 * &lt;a href = &#8220;http://jquery.com/</a><br />
	 * @param object the window-object<br />
	 * @param function-object the function to call onDOMContentLoaded<br />
	 * @private<br />
	 */<br />
	runOnContentLoaded = function (w, f) {<br />
		var DOMContentLoaded, toplevel;<br />
		if (documentLoaded) {<br />
			f();<br />
			return;<br />
		}<br />
		function init() {<br />
			if (!documentLoaded) {<br />
				documentLoaded = true;<br />
				f();<br />
			}<br />
		}</p>
<p>function doScrollCheck() {<br />
			try {<br />
				// If <span class="caps">IE</span> is used, use the trick by Diego Perini<br />
				// http://javascript.nwbox.com/IEContentLoaded/<br />
				document.documentElement.doScroll(&#8220;left&#8221;);<br />
			} catch (error) {<br />
				setTimeout(doScrollCheck, 1);<br />
				return;<br />
			}</p>
<p>// and execute any waiting functions<br />
			init();<br />
		}</p>
<p>// Cleanup functions for the document ready method<br />
		if (document.addEventListener) {<br />
			DOMContentLoaded = function () {<br />
				document.removeEventListener(&#8220;DOMContentLoaded&#8221;, DOMContentLoaded, false);<br />
				init();<br />
			};</p>
<p>} else if (document.attachEvent) {<br />
			DOMContentLoaded = function () {<br />
				// Make sure body exists, at least, in case <span class="caps">IE</span> gets a little overzealous (ticket #5443).<br />
				if (document.readyState === &#8220;complete&#8221;) {<br />
					document.detachEvent(&#8220;onreadystatechange&#8221;, DOMContentLoaded);<br />
					init();<br />
				}<br />
			};<br />
		}</p>
<p>// Mozilla, Opera and webkit nightlies currently support this event<br />
		if (document.addEventListener) {<br />
			// Use the handy event callback<br />
			document.addEventListener(&#8220;DOMContentLoaded&#8221;, DOMContentLoaded,&nbsp;false);</p>
<p>// A fallback to window.onload, that will always work<br />
			window.addEventListener(&#8220;load&#8221;, init,&nbsp;false);</p>
<p>// If <span class="caps">IE</span> event model is used<br />
		} else if (document.attachEvent) {<br />
			// ensure firing before onload,<br />
			// maybe late but safe also for iframes<br />
			document.attachEvent(&#8220;onreadystatechange&#8221;,&nbsp;DOMContentLoaded);</p>
<p>// A fallback to window.onload, that will always work<br />
			window.attachEvent(&#8220;onload&#8221;,&nbsp;init);</p>
<p>// If <span class="caps">IE</span> and not a frame<br />
			// continually check to see if the document is ready<br />
			toplevel = false;<br />
			try {<br />
				toplevel = window.frameElement === null;<br />
			} catch (e)&nbsp;{}</p>
<p>if (document.documentElement.doScroll &amp;&amp; toplevel) {<br />
				doScrollCheck();<br />
			}<br />
		}</p>
<p>},</p>
<p>/<strong>*<br />
	 * <code>name Hyphenator-getLang
	 * @methodOf Hyphenator
	 * @description
	 * Gets the language of an element. If no language is set, it may use the {</code>link Hyphenator-mainLanguage}.<br />
	 * <code>param object The first parameter is an DOM-Element-Object
	 * @param boolean The second parameter is a boolean to tell if the function should return the {</code>link Hyphenator-mainLanguage}<br />
	 * if there&#8217;s no language found for the element.<br />
	 * @private<br />
	 */<br />
	getLang = function (el, fallback) {<br />
		if (!!el.getAttribute(&#8216;lang&#8217;)) {<br />
			return el.getAttribute(&#8216;lang&#8217;).substring(0, 2).toLowerCase();<br />
		}<br />
		// The following doesn&#8217;t work in <span class="caps">IE</span> due to a bug when getAttribute(&#8216;xml:lang&#8217;) in a table<br />
		/</strong>if (!!el.getAttribute(&#8216;xml:lang&#8217;)) {<br />
			return el.getAttribute(&#8216;xml:lang&#8217;).substring(0, 2);<br />
		}*/<br />
		//instead, we have to do this (thanks to borgzor):<br />
		try {<br />
			if (!!el.getAttribute(&#8216;xml:lang&#8217;)) {<br />
				return el.getAttribute(&#8216;xml:lang&#8217;).substring(0, 2).toLowerCase();<br />
			}<br />
		} catch (ex) {}<br />
		if (el.tagName !== &#8216;<span class="caps"><span class="caps">HTML</span></span>&#8217;) {<br />
			return getLang(el.parentNode, true);<br />
		}<br />
		if (fallback) {<br />
			return mainLanguage;<br />
		}<br />
		return null;<br />
	},</p>
<p>/**<br />
	 * <code>name Hyphenator-autoSetMainLanguage
	 * @methodOf Hyphenator
	 * @description
	 * Retrieves the language of the document from the DOM.
	 * The function looks in the following places:
	 * &lt;ul&gt;
	 * &lt;li&gt;lang-attribute in the html-tag&lt;/li&gt;
	 * &lt;li&gt;&amp;lt;meta http-equiv = "content-language" content = "xy" /&amp;gt;&lt;/li&gt;
	 * &lt;li&gt;&amp;lt;meta name = "DC.Language" content = "xy" /&amp;gt;&lt;/li&gt;
	 * &lt;li&gt;&amp;lt;meta name = "language" content = "xy" /&amp;gt;&lt;/li&gt;
	 * &lt;/li&gt;
	 * If nothing can be found a prompt using {</code>link Hyphenator-languageHint} and {@link Hyphenator-prompterStrings} is displayed.<br />
	 * If the retrieved language is in the object {@link Hyphenator-supportedLang} it is copied to {@link Hyphenator-mainLanguage}<br />
	 * @private<br />
	 */		<br />
	autoSetMainLanguage = function () {<br />
		var el = document.getElementsByTagName(&#8216;html&#8217;)<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup>,<br />
			m = document.getElementsByTagName(&#8216;meta&#8217;),<br />
			i, text, lang, e, ul;<br />
		mainLanguage = getLang(el);<br />
		if (!mainLanguage) {<br />
			for (i = 0; i &lt; m.length; i++) {<br />
				//&lt;meta http-equiv = &#8220;content-language&#8221; content=&#8221;xy&#8221;&gt;	<br />
				if (!!m[i].getAttribute(&#8216;http-equiv&#8217;) &amp;&amp; (m[i].getAttribute(&#8216;http-equiv&#8217;) === &#8216;content-language&#8217;)) {<br />
					mainLanguage = m[i].getAttribute(&#8216;content&#8217;).substring(0, 2).toLowerCase();<br />
				}<br />
				//&lt;meta name = &#8220;<span class="caps">DC</span>.Language&#8221; content=&#8221;xy&#8221;&gt;<br />
				if (!!m[i].getAttribute(&#8216;name&#8217;) &amp;&amp; (m[i].getAttribute(&#8216;name&#8217;) = &#8216;<span class="caps">DC</span>.language&#8217;))&nbsp;{
					mainLanguage = m[i].getAttribute(&#8216;content&#8217;).substring(0,&nbsp;2).toLowerCase();
				}			
				//<meta name = "language" content = "xy">
				if (!!m[i].getAttribute(&#8216;name&#8217;) && (m[i].getAttribute(&#8216;name&#8217;) = &#8216;language&#8217;)) {<br />
					mainLanguage = m[i].getAttribute(&#8216;content&#8217;).substring(0, 2).toLowerCase();<br />
				}<br />
			}<br />
		}<br />
		if (!mainLanguage) {<br />
			text = &#8216;&#8217;;<br />
			ul = navigator.language ? navigator.language : navigator.userLanguage;<br />
			ul = ul.substring(0, 2);<br />
			if (prompterStrings.hasOwnProperty(ul)) {<br />
				text = prompterStrings[ul];<br />
			} else {<br />
				text = prompterStrings.en;<br />
			}<br />
			text += &#8217; (<span class="caps"><span class="caps">ISO</span></span> 639-1)\n\n&#8217; + languageHint;<br />
			lang = window.prompt(unescape(text), ul).toLowerCase();<br />
			if (supportedLang[lang]) {<br />
				mainLanguage = lang;<br />
			} else {<br />
				e = new Error(&#8216;The language &#8220;&#8217; + lang + &#8216;&#8221; is not yet supported.&#8217;);<br />
				throw e;<br />
			}<br />
		}<br />
	},</p>
<p>/**<br />
	 * <code>name Hyphenator-gatherDocumentInfos
	 * @methodOf Hyphenator
	 * @description
	 * This method runs through the DOM and executes the process()-function on:
	 * - every node returned by the {</code>link Hyphenator-selectorFunction}.<br />
	 * The process()-function copies the element to the elements-variable, sets its visibility<br />
	 * to intermediateState, retrieves its language and recursivly descends the <span class="caps"><span class="caps">DOM</span></span>-tree until<br />
	 * the child-Nodes aren&#8217;t of type 1<br />
	 * @private<br />
	 */		<br />
	gatherDocumentInfos = function () {<br />
		var elToProcess, tmp, i = 0,<br />
		process = function (el, hide, lang) {<br />
			var n, i = 0, hyphenatorSettings = {};<br />
			if (hide &amp;&amp; intermediateState = &#8216;hidden&#8217;)&nbsp;{
				if (!!el.getAttribute(&#8216;style&#8217;))&nbsp;{
					hyphenatorSettings.hasOwnStyle =&nbsp;true;
				} else&nbsp;{
					hyphenatorSettings.hasOwnStyle =&nbsp;false;					
				}
				hyphenatorSettings.isHidden =&nbsp;true;
				el.style.visibility =&nbsp;&#8216;hidden&#8217;;
			}
			if (el.lang && typeof(el.lang) = &#8216;string&#8217;) {<br />
				hyphenatorSettings.language = el.lang.toLowerCase(); //copy attribute-lang to internal lang<br />
			} else if (lang) {<br />
				hyphenatorSettings.language = lang.toLowerCase();<br />
			} else {<br />
				hyphenatorSettings.language = getLang(el, true);<br />
			}<br />
			lang = hyphenatorSettings.language;<br />
			if (supportedLang[lang]) {<br />
				docLanguages[lang] = true;<br />
			} else {<br />
				if (!Hyphenator.isBookmarklet()) {<br />
					onError(new Error(&#8216;Language &#8217; + lang + &#8217; is not yet supported.&#8217;));<br />
				}<br />
			}<br />
			Expando.setDataForElem(el, hyphenatorSettings);<br />
			elements.push(el);<br />
			while (!!(n = el.childNodes[i++])) {<br />
				if (n.nodeType = 1 && !dontHyphenate[n.nodeName.toLowerCase()]&nbsp;&&
					n.className.indexOf(dontHyphenateClass) = -1 &amp;&amp; !(n in elToProcess)) {<br />
					process(n, false, lang);<br />
				}<br />
			}<br />
		};<br />
		if (Hyphenator.isBookmarklet()) {<br />
			elToProcess = document.getElementsByTagName(&#8216;body&#8217;)<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup>;<br />
			process(elToProcess, false, mainLanguage);<br />
		} else {<br />
			elToProcess = selectorFunction();<br />
			while (!!(tmp = elToProcess[i++]))<br />
			{<br />
				process(tmp, true);<br />
			}			<br />
		}<br />
		if (!Hyphenator.languages.hasOwnProperty(mainLanguage)) {<br />
			docLanguages[mainLanguage] = true;<br />
		} else if (!Hyphenator.languages[mainLanguage].prepared) {<br />
			docLanguages[mainLanguage] = true;<br />
		}<br />
		if (elements.length &gt; 0) {<br />
			Expando.appendDataForElem(elements[elements.length &#8211; 1], {isLast : true});<br />
		}<br />
	},</p>
<p>/**<br />
	 * <code>name Hyphenator-convertPatterns
	 * @methodOf Hyphenator
	 * @description
	 * Converts the patterns from string '_a6' to object '_a':'_a6'.
	 * The result is stored in the {</code>link Hyphenator-patterns}-object.<br />
	 * @private<br />
	 * @param string the language whose patterns shall be converted<br />
	 */		<br />
	convertPatterns = function (lang) {<br />
		var plen, anfang, pats, pat, key, tmp = {};<br />
		pats = Hyphenator.languages[lang].patterns;<br />
		for (plen in pats) {<br />
			if (pats.hasOwnProperty(plen)) {<br />
				plen = parseInt(plen, 10);<br />
				anfang = 0;<br />
				while (!!(pat = pats[plen].substr(anfang, plen))) {<br />
					key = pat.replace(/\d/g, &#8217;&#8217;);<br />
					tmp[key] = pat;<br />
					anfang += plen;<br />
				}<br />
			}<br />
		}<br />
		Hyphenator.languages[lang].patterns = tmp;<br />
		Hyphenator.languages[lang].patternsConverted = true;<br />
	},</p>
<p>/**<br />
	 * @name Hyphenator-convertExceptionsToObject<br />
	 * @methodOf Hyphenator<br />
	 * @description<br />
	 * Converts a list of comma seprated exceptions to an object:<br />
	 * &#8216;Fortran,Hy-phen-a-tion&#8217; <del>&gt; {&#8217;Fortran&#8217;:&#8216;Fortran&#8217;,&#8216;Hyphenation&#8217;:&#8216;Hy-phen-a-tion&#8217;}<br />
	 * @private<br />
	 * @param string a comma separated string of exceptions (without spaces)<br />
	 */		<br />
	convertExceptionsToObject = function (exc) {<br />
		var w = exc.split(&#8217;, &#8217;),<br />
			r = {},<br />
			i, l, key;<br />
		for (i = 0, l = w.length; i &lt; l; i++) {<br />
			key = w[i].replace(/</del>/g, &#8217;&#8217;);<br />
			if (!r.hasOwnProperty(key)) {<br />
				r[key] = w[i];<br />
			}<br />
		}<br />
		return r;<br />
	},</p>
<p>/**<br />
	 * <code>name Hyphenator-loadPatterns
	 * @methodOf Hyphenator
	 * @description
	 * Adds a &amp;lt;script&amp;gt;-Tag to the DOM to load an externeal .js-file containing patterns and settings for the given language.
	 * If the iven language is not in the {</code>link Hyphenator-supportedLang}-Object it returns.<br />
	 * One may ask why we are not using <span class="caps"><span class="caps">AJAX</span></span> to load the patterns. The XMLHttpRequest-Object <br />
	 * has a same-origin-policy. This makes the isBookmarklet-functionality impossible.<br />
	 * @param string The language to load the patterns for<br />
	 * @private<br />
	 * @see Hyphenator-basePath<br />
	 */<br />
	loadPatterns = function (lang) {<br />
		var url, xhr, head, script;<br />
		if (supportedLang[lang] &amp;&amp; !Hyphenator.languages[lang]) {<br />
	        url = basePath + &#8216;patterns/&#8217; + lang + &#8216;.js&#8217;;<br />
		} else {<br />
			return;<br />
		}<br />
		if (isLocal &amp;&amp; !isBookmarklet) {<br />
			//check if &#8216;url&#8217; is available:<br />
			xhr = null;<br />
			if (typeof XMLHttpRequest !== &#8216;undefined&#8217;) {<br />
				xhr = new XMLHttpRequest();<br />
			}<br />
			if (!xhr) {<br />
				try {<br />
					xhr  = new ActiveXObject(&#8220;Msxml2.<span class="caps"><span class="caps">XMLHTTP</span></span>&#8221;);<br />
				} catch (e) {<br />
					xhr  = null;<br />
				}<br />
			}<br />
			if (xhr) {<br />
				xhr.open(&#8216;<span class="caps"><span class="caps">HEAD</span></span>&#8217;, url, false);<br />
				xhr.setRequestHeader(&#8216;Cache-Control&#8217;, &#8216;no-cache&#8217;);<br />
				xhr.send(null);<br />
				if (xhr.status === 404) {<br />
					onError(new Error(&#8216;Could not load\n&#8217; + url));<br />
					delete docLanguages[lang];<br />
					return;<br />
				}<br />
			}<br />
		}<br />
		if (createElem) {<br />
			head = document.getElementsByTagName(&#8216;head&#8217;).item(0);<br />
			script = createElem(&#8216;script&#8217;);<br />
			script.src = url;<br />
			script.type = &#8216;text/javascript&#8217;;<br />
			head.appendChild(script);<br />
		}<br />
	},</p>
<p>/**<br />
	 * <code>name Hyphenator-prepareLanguagesObj
	 * @methodOf Hyphenator
	 * @description
	 * Adds a cache to each language and converts the exceptions-list to an object.
	 * @private
	 * @param string the language ob the lang-obj
	 */		
	prepareLanguagesObj = function (lang) {
		var lo = Hyphenator.languages[lang], wrd;
		if (!lo.prepared) {	
			if (enableCache) {
				lo.cache = {};
			}
			if (enableReducedPatternSet) {
				lo.redPatSet = {};
			}
			if (lo.hasOwnProperty('exceptions')) {
				Hyphenator.addExceptions(lang, lo.exceptions);
				delete lo.exceptions;
			}
			if (exceptions.hasOwnProperty('global')) {
				if (exceptions.hasOwnProperty(lang)) {
					exceptions[lang] += ', ' + exceptions.global;
				} else {
					exceptions[lang] = exceptions.global;
				}
			}
			if (exceptions.hasOwnProperty(lang)) {
				lo.exceptions = convertExceptionsToObject(exceptions[lang]);
				delete exceptions[lang];
			} else {
				lo.exceptions = {};
			}
			convertPatterns(lang);
			wrd = '[\\w' + lo.specialChars + '</code>&#8217; + String.fromCharCode(173) + &#8216;-]{&#8217; + min + &#8216;,}&#8217;;<br />
			lo.genRegExp = new RegExp(&#8216;(&#8217; + url + &#8216;)|(&#8217; + mail + &#8216;)|(&#8217; + wrd + &#8216;)&#8217;, &#8216;gi&#8217;);<br />
			lo.prepared = true;<br />
		}<br />
	},</p>
<p>/**<br />
	 * @name Hyphenator-prepare<br />
	 * @methodOf Hyphenator<br />
	 * @description<br />
	 * This funtion prepares the Hyphenator-Object: If RemoteLoading is turned off, it assumes<br />
	 * that the patternfiles are loaded, all conversions are made and the callback is called.<br />
	 * If RemoteLoading is on (default), it loads the pattern files and waits until they are loaded,<br />
	 * by repeatedly checking Hyphenator.languages. If a patterfile is loaded the patterns are<br />
	 * converted to their object style and the lang-object extended.<br />
	 * Finally the callback is called.<br />
	 * @param function-object callback to call, when all patterns are loaded<br />
	 * @private<br />
	 */<br />
	prepare = function (callback) {<br />
		var lang, docLangEmpty = true, interval;<br />
		if (!enableRemoteLoading) {<br />
			for (lang in Hyphenator.languages) {<br />
				if (Hyphenator.languages.hasOwnProperty(lang)) {<br />
					prepareLanguagesObj(lang);<br />
				}<br />
			}<br />
			state = 2;<br />
			callback();<br />
			return;<br />
		}<br />
		// get all languages that are used and preload the patterns<br />
		state = 1;<br />
		for (lang in docLanguages) {<br />
			if (docLanguages.hasOwnProperty(lang)) {<br />
				loadPatterns(lang);<br />
				docLangEmpty = false;<br />
			}<br />
		}<br />
		if (docLangEmpty) {<br />
			state = 2;<br />
			callback();<br />
			return;<br />
		}<br />
		// wait until they are loaded<br />
		interval = window.setInterval(function () {<br />
			var finishedLoading = false, lang;<br />
			for (lang in docLanguages) {<br />
				if (docLanguages.hasOwnProperty(lang)) {<br />
					if (!Hyphenator.languages[lang]) {<br />
						finishedLoading = false;<br />
						break;<br />
					} else {<br />
						finishedLoading = true;<br />
						delete docLanguages[lang];<br />
						//do conversion while other patterns are loading:<br />
						prepareLanguagesObj(lang);<br />
					}<br />
				}<br />
			}<br />
			if (finishedLoading) {<br />
				window.clearInterval(interval);<br />
				state = 2;<br />
				callback();<br />
			}<br />
		}, 100);<br />
	},</p>
<p>/**<br />
	 * @name Hyphenator-switchToggleBox<br />
	 * @methodOf Hyphenator<br />
	 * @description<br />
	 * Creates or hides the toggleBox: a small button to turn off/on hyphenation on a page.<br />
	 * @param boolean true when hyphenation is on, false when it&#8217;s off<br />
	 * @see Hyphenator.config<br />
	 * @private<br />
	 */		<br />
	toggleBox = function (s) {<br />
		var myBox, bdy, myIdAttribute, myTextNode, myClassAttribute;<br />
		if (!!(myBox = document.getElementById(&#8216;HyphenatorToggleBox&#8217;))) {<br />
			if (s) {<br />
				myBox.firstChild.data = &#8216;Hy-phe-na-ti-on&#8217;;<br />
			} else {<br />
				myBox.firstChild.data = &#8216;Hyphenation&#8217;;<br />
			}<br />
		} else {<br />
			bdy = document.getElementsByTagName(&#8216;body&#8217;)<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup>;<br />
			myBox = createElem(&#8216;div&#8217;);<br />
			myIdAttribute = document.createAttribute(&#8216;id&#8217;);<br />
			myIdAttribute.nodeValue = &#8216;HyphenatorToggleBox&#8217;;<br />
			myClassAttribute = document.createAttribute(&#8216;class&#8217;);<br />
			myClassAttribute.nodeValue = dontHyphenateClass;<br />
			myTextNode = document.createTextNode(&#8216;Hy-phe-na-ti-on&#8217;);<br />
			myBox.appendChild(myTextNode);<br />
			myBox.setAttributeNode(myIdAttribute);<br />
			myBox.setAttributeNode(myClassAttribute);<br />
			myBox.onclick =  Hyphenator.toggleHyphenation;<br />
			myBox.style.position = &#8216;absolute&#8217;;<br />
			myBox.style.top = &#8216;0px&#8217;;<br />
			myBox.style.right = &#8216;0px&#8217;;<br />
			myBox.style.margin = &#8216;0&#8217;;<br />
			myBox.style.backgroundColor = &#8216;#<span class="caps"><span class="caps">AAAAAA</span></span>&#8217;;<br />
			myBox.style.color = &#8216;#<span class="caps"><span class="caps">FFFFFF</span></span>&#8217;;<br />
			myBox.style.font = &#8216;6pt Arial&#8217;;<br />
			myBox.style.letterSpacing = &#8216;0.2em&#8217;;<br />
			myBox.style.padding = &#8216;3px&#8217;;<br />
			myBox.style.cursor = &#8216;pointer&#8217;;<br />
			myBox.style.WebkitBorderBottomLeftRadius = &#8216;4px&#8217;;<br />
			myBox.style.MozBorderRadiusBottomleft = &#8216;4px&#8217;;<br />
			bdy.appendChild(myBox);<br />
		}<br />
	},</p>
<p>/**<br />
	 * <code>name Hyphenator-hyphenateWord
	 * @methodOf Hyphenator
	 * @description
	 * This function is the heart of Hyphenator.js. It returns a hyphenated word.
	 *
	 * If there's already a {</code>link Hyphenator-hypen} in the word, the word is returned as it is.<br />
	 * If the word is in the exceptions list or in the cache, it is retrieved from it.<br />
	 * If there&#8217;s a &#8216;-&#8217; put a zeroWidthSpace after the &#8216;-&#8217; and hyphenate the parts.<br />
	 * @param string The language of the word<br />
	 * @param string The word<br />
	 * @returns string The hyphenated word<br />
	 * @public<br />
	 */	<br />
	hyphenateWord = function (lang, word) {<br />
		var lo = Hyphenator.languages[lang],<br />
			parts, i, l, w, wl, s, hypos, p, maxwins, win, pat = false, patk, patl, c, digits, z, numb3rs, n, inserted, hyphenatedword;<br />
		if (word = &#8221;)&nbsp;{
			return&nbsp;&#8221;;
		}
		if (word.indexOf(hyphen) ! <del>1) {<br />
			//word already contains shy; &#8594; leave at it is!<br />
			return word;<br />
		}<br />
		if (enableCache &amp;&amp; lo.cache.hasOwnProperty(word)) { //the word is in the cache<br />
			return lo.cache[word];<br />
		}<br />
		if (lo.exceptions.hasOwnProperty(word)) { //the word is in the exceptions list<br />
			return lo.exceptions[word].replace(/</del>/g, hyphen);<br />
		}<br />
		if (word.indexOf(&#8216;-&#8217;) !== <del>1) {<br />
			//word contains &#8217;</del>&#8217; <del>&gt; hyphenate the parts separated with &#8217;</del>&#8217;<br />
			parts = word.split(&#8216;-&#8217;);<br />
			for (i = 0, l = parts.length; i &lt; l; i++) {<br />
				parts[i] = hyphenateWord(lang, parts[i]);<br />
			}<br />
			return parts.join(&#8216;-&#8217;);<br />
		}<br />
		//finally the core hyphenation algorithm<br />
		w = &#8216;_&#8217; + word + &#8216;_&#8217;;<br />
		wl = w.length;<br />
		s = w.split(&#8216;&#8217;);<br />
		w = w.toLowerCase();<br />
		hypos = [];<br />
		numb3rs = {&#8217;0&#8217;: true, &#8216;1&#8217;: true, &#8216;2&#8217;: true, &#8216;3&#8217;: true, &#8216;4&#8217;: true, &#8216;5&#8217;: true, &#8216;6&#8217;: true, &#8216;7&#8217;: true, &#8216;8&#8217;: true, &#8216;9&#8217;: true}; //check for member is faster then isFinite()<br />
		n = wl &#8211; lo.shortestPattern;<br />
		for (p = 0; p &lt;= n; p++) {<br />
			maxwins = Math.min((wl &#8211; p), lo.longestPattern);<br />
			for (win = lo.shortestPattern; win &lt;= maxwins; win++) {<br />
				if (lo.patterns.hasOwnProperty(patk = w.substr(p, win))) {<br />
					pat = lo.patterns[patk];<br />
				} else {<br />
					continue;<br />
				}<br />
				if (enableReducedPatternSet) {<br />
					lo.redPatSet[patk] = pat;<br />
				}<br />
				digits = 1;<br />
				patl = pat.length;<br />
				for (i = 0; i &lt; patl; i++) {<br />
					c = pat.charAt(i);<br />
					if (numb3rs&#169;) {<br />
						if (i === 0) {<br />
							z = p &#8211; 1;<br />
							if (!hypos[z] || hypos[z] &lt; c) {<br />
								hypos[z] = c;<br />
							}<br />
						} else {<br />
							z = p + i &#8211; digits;<br />
							if (!hypos[z] || hypos[z] &lt; c) {<br />
								hypos[z] = c;<br />
							}<br />
						}<br />
						digits++;								<br />
					}<br />
				}<br />
			}<br />
		}<br />
		inserted = 0;<br />
		for (i = lo.leftmin; i &lt;= (word.length &#8211; lo.rightmin); i++) {<br />
			if (!!(hypos[i] <span class="amp">&amp;</span> 1)) {<br />
				s.splice(i + inserted + 1, 0, hyphen);<br />
				inserted++;<br />
			}<br />
		}<br />
		hyphenatedword = s.slice(1, -1).join(&#8217;&#8217;);<br />
		if (enableCache) {<br />
			lo.cache[word] = hyphenatedword;<br />
		}<br />
		return hyphenatedword;<br />
	},</p>
<p>/**<br />
	 * <code>name Hyphenator-hyphenateURL
	 * @methodOf Hyphenator
	 * @description
	 * Puts {</code>link Hyphenator-urlhyphen} after each no-alphanumeric char that my be in a <span class="caps"><span class="caps">URL</span></span>.<br />
	 * <code>param string URL to hyphenate
	 * @returns string the hyphenated URL
	 * @public
	 */
	hyphenateURL = function (url) {
		return url.replace(/([:\/\.\?#&amp;_,;!</code>]+)/gi, &#8216;$&amp;&#8217; + urlhyphen);<br />
	},</p>
<p>/**<br />
	 * @name Hyphenator-hyphenateElement<br />
	 * @methodOf Hyphenator<br />
	 * @description<br />
	 * Takes the content of the given element and &#8211; if there&#8217;s text &#8211; replaces the words<br />
	 * by hyphenated words. If there&#8217;s another element, the function is called recursively.<br />
	 * When all words are hyphenated, the visibility of the element is set to &#8216;visible&#8217;.<br />
	 * @param object The element to hyphenate<br />
	 * @param string The language used in this element<br />
	 * @public<br />
	 */<br />
	hyphenateElement = function (el) {<br />
		var hyphenatorSettings = Expando.getDataForElem(el),<br />
			lang = hyphenatorSettings.language, hyphenate, n, i;<br />
		if (Hyphenator.languages.hasOwnProperty(lang)) {<br />
			hyphenate = function (word) {<br />
				if (urlOrMail<span class="caps">RE</span>.test(word)) {<br />
					return hyphenate<span class="caps">URL</span>(word);<br />
				} else {<br />
					return hyphenateWord(lang, word);<br />
				}<br />
			};<br />
			i = 0;<br />
			while (!!(n = el.childNodes[i++])) {<br />
				if (n.nodeType === 3 &amp;&amp; n.data.length &gt;= min) { //type 3 = #text &#8594; hyphenate!<br />
					n.data = n.data.replace(Hyphenator.languages[lang].genRegExp, hyphenate);<br />
				}<br />
			}<br />
		}<br />
		if (hyphenatorSettings.isHidden &amp;&amp; intermediateState === &#8216;hidden&#8217;) {<br />
			el.style.visibility = &#8216;visible&#8217;;<br />
			if (!hyphenatorSettings.hasOwnStyle) {<br />
				el.setAttribute(&#8216;style&#8217;, &#8216;&#8217;); // without this, removeAttribute doesn&#8217;t work in Safari (thanks to molily)<br />
				el.removeAttribute(&#8216;style&#8217;);<br />
			} else {<br />
				if (el.style.removeProperty) {<br />
					el.style.removeProperty(&#8216;visibility&#8217;);<br />
				} else if (el.style.removeAttribute) { // <span class="caps">IE</span><br />
					el.style.removeAttribute(&#8216;visibility&#8217;);<br />
				}  <br />
			}<br />
		}<br />
		if (hyphenatorSettings.isLast) {<br />
			state = 3;<br />
			onHyphenationDone();<br />
		}<br />
	},</p>
<p>/<strong>*<br />
	 * @name Hyphenator-removeHyphenationFromElement<br />
	 * @methodOf Hyphenator<br />
	 * @description<br />
	 * Removes all hyphens from the element. If there are other elements, the function is<br />
	 * called recursively.<br />
	 * Removing hyphens is usefull if you like to copy text. Some browsers are buggy when the copy hyphenated texts.<br />
	 * @param object The element where to remove hyphenation.<br />
	 * @public<br />
	 */<br />
	removeHyphenationFromElement = function (el) {<br />
		var h, i = 0, n;<br />
		switch (hyphen) {<br />
		case &#8216;|&#8217;:<br />
			h = &#8216;&#92;|&#8217;;<br />
			break;<br />
		case &#8216;+&#8217;:<br />
			h = &#8216;&#92;+&#8217;;<br />
			break;<br />
		case &#8217;</strong>&#8216;:<br />
			h = &#8217;&#92;*&#8217;;<br />
			break;<br />
		default:<br />
			h = hyphen;<br />
		}<br />
		while (!!(n = el.childNodes[i++])) {<br />
			if (n.nodeType = 3)&nbsp;{
				n.data = n.data.replace(new RegExp(h, &#8216;g&#8217;),&nbsp;&#8221;);
				n.data = n.data.replace(new RegExp(zeroWidthSpace, &#8216;g&#8217;),&nbsp;&#8221;);
			} else if (n.nodeType = 1) {<br />
				removeHyphenationFromElement(n);<br />
			}<br />
		}<br />
	},</p>
<p>/**<br />
	 * @name Hyphenator-hyphenateDocument<br />
	 * @methodOf Hyphenator<br />
	 * @description<br />
	 * Calls hyphenateElement() for all members of elements. This is done with a setTimout<br />
	 * to prevent a &#8220;long running Script&#8221;-alert when hyphenating large pages.<br />
	 * Therefore a tricky bind()-function was necessary.<br />
	 * @public<br />
	 */<br />
	hyphenateDocument = function () {<br />
		function bind(fun, arg) {<br />
			return function () {<br />
				return fun(arg);<br />
			};<br />
		}<br />
		var i = 0, el;<br />
		while (!!(el = elements[i++])) {<br />
			window.setTimeout(bind(hyphenateElement, el),&nbsp;0);</p>
<p>}<br />
	},</p>
<p>/**<br />
	 * @name Hyphenator-removeHyphenationFromDocument<br />
	 * @methodOf Hyphenator<br />
	 * @description<br />
	 * Does what it says ;-)<br />
	 * @public<br />
	 */<br />
	removeHyphenationFromDocument = function () {<br />
		var i = 0, el;<br />
		while (!!(el = elements[i++])) {<br />
			removeHyphenationFromElement(el);<br />
		}<br />
		state = 4;<br />
	};</p>
<p>return&nbsp;{</p>
<p>/**<br />
		 * @name Hyphenator.version<br />
		 * @memberOf Hyphenator<br />
		 * @description<br />
		 * String containing the actual version of Hyphenator.js<br />
		 * [major release].[minor releas].[bugfix release]<br />
		 * major release: new <span class="caps"><span class="caps">API</span></span>, new Features, big changes<br />
		 * minor release: new languages, improvements<br />
		 * @public<br />
         */		<br />
		version:&nbsp;&#8216;<span class="caps">2.5.0</span>&#8217;,</p>
<p>/**<br />
		 * @name Hyphenator.languages<br />
		 * @memberOf Hyphenator<br />
		 * @description<br />
		 * Objects that holds key-value pairs, where key is the language and the value is the<br />
		 * language-object loaded from (and set by) the pattern file.<br />
		 * The language object holds the following members:<br />
		 * <table><br />
		 * <tr><th>key</th><th>desc&gt;</th></tr><br />
		 * <tr><td>leftmin</td><td>The minimum of chars to remain on the old line</td></tr><br />
		 * <tr><td>rightmin</td><td>The minimum of chars to go on the new line</td></tr><br />
		 * <tr><td>shortestPattern</td><td>The shortes pattern (numbers don&#8217;t count!)</td></tr><br />
		 * <tr><td>longestPattern</td><td>The longest pattern (numbers don&#8217;t count!)</td></tr><br />
		 * <tr><td>specialChars</td><td>Non-<span class="caps"><span class="caps">ASCII</span></span> chars in the alphabet.</td></tr><br />
		 * <tr><td>patterns</td><td>the patterns</td></tr><br />
		 * </table><br />
		 * And optionally (or after prepareLanguagesObj() has been called):<br />
		 * <table><br />
		 * <tr><td>exceptions</td><td>Excpetions for the secified language</td></tr><br />
		 * </table><br />
		 * @public<br />
         */		<br />
		languages:&nbsp;{},</p>
<p>/<strong>*<br />
		 * @name Hyphenator.config<br />
		 * @methodOf Hyphenator<br />
		 * @description<br />
		 * Config function that takes an object as an argument. The object contains key-value-pairs<br />
		 * containig Hyphenator-settings. This is a shortcut for calling Hyphenator.set&#8230;-Methods.<br />
		 * @param object <table><br />
		 * <tr><th>key</th><th>values</th><th>default</th></tr><br />
		 * <tr><td>classname</td><td>string</td><td>&#8216;hyphenate&#8217;</td></tr><br />
		 * <tr><td>minwordlength</td><td>integer</td><td>6</td></tr><br />
		 * <tr><td>hyphenchar</td><td>string</td><td>&#8216;&amp;shy;&#8217;</td></tr><br />
		 * <tr><td>urlhyphenchar</td><td>string</td><td>&#8216;zero with space&#8217;</td></tr><br />
		 * <tr><td>togglebox</td><td>function</td><td>see code</td></tr><br />
		 * <tr><td>displaytogglebox</td><td>boolean</td><td>false</td></tr><br />
		 * <tr><td>remoteloading</td><td>boolean</td><td>true</td></tr><br />
		 * <tr><td>onhyphenationdonecallback</td><td>function</td><td>empty function</td></tr><br />
		 * <tr><td>onerrorhandler</td><td>function</td><td>alert(onError)</td></tr><br />
		 * <tr><td>intermediatestate</td><td>string</td><td>&#8216;hidden&#8217;</td></tr><br />
		 * </table><br />
		 * @public<br />
		 * @example &lt;script src = &#8220;Hyphenator.js&#8221; type = &#8220;text/javascript&#8221;&gt;&lt;/script&gt;<br />
         </strong> &lt;script type = &#8220;text/javascript&#8221;&gt;<br />
         *&nbsp;Hyphenator.config({&#8217;minwordlength&#8217;:4,&#8216;hyphenchar&#8217;:&#8216;|&#8217;});</p>
<ul>
	<li>Hyphenator.run();<br />
         * &lt;/script&gt;<br />
         */<br />
		config: function (obj) {<br />
			var assert = function (name, type) {<br />
					if (typeof obj[name] = type)&nbsp;{
						return&nbsp;true;
					} else&nbsp;{
						onError(new Error(&#8216;Config onError: &#8217; + name + &#8217; must be of type &#8217; +&nbsp;type));
						return&nbsp;false;
					}&nbsp;},
				key;
			for (key in obj)&nbsp;{
				if (obj.hasOwnProperty(key))&nbsp;{
					switch (key)&nbsp;{
					case&nbsp;&#8216;classname&#8217;:
						if (assert(&#8216;classname&#8217;, &#8216;string&#8217;))&nbsp;{
							hyphenateClass =&nbsp;obj.classname;
						}&nbsp;break;
					case&nbsp;&#8216;donthyphenateclassname&#8217;:
						if (assert(&#8216;donthyphenateclassname&#8217;, &#8216;string&#8217;))&nbsp;{
							dontHyphenateClass =&nbsp;obj.donthyphenateclassname;
						}&nbsp;break;
					case&nbsp;&#8216;minwordlength&#8217;:
						if (assert(&#8216;minwordlength&#8217;, &#8216;number&#8217;))&nbsp;{
							min =&nbsp;obj.minwordlength;
						}&nbsp;break;
					case&nbsp;&#8216;hyphenchar&#8217;:
						if (assert(&#8216;hyphenchar&#8217;, &#8216;string&#8217;))&nbsp;{
							if (obj.hyphenchar = &#8216;&shy;&#8217;) {<br />
								obj.hyphenchar = String.fromCharCode(173);<br />
							}<br />
							hyphen = obj.hyphenchar;<br />
						}<br />
						break;<br />
					case &#8216;urlhyphenchar&#8217;:<br />
						if (obj.hasOwnProperty(&#8216;urlhyphenchar&#8217;)) {<br />
							if (assert(&#8216;urlhyphenchar&#8217;, &#8216;string&#8217;)) {<br />
								urlhyphen = obj.urlhyphenchar;<br />
							}<br />
						}<br />
						break;<br />
					case &#8216;togglebox&#8217;:<br />
						if (assert(&#8216;togglebox&#8217;, &#8216;function&#8217;)) {<br />
							toggleBox = obj.togglebox;<br />
						}<br />
						break;<br />
					case &#8216;displaytogglebox&#8217;:<br />
						if (assert(&#8216;displaytogglebox&#8217;, &#8216;boolean&#8217;)) {<br />
							displayToggleBox = obj.displaytogglebox;<br />
						}<br />
						break;<br />
					case &#8216;remoteloading&#8217;:<br />
						if (assert(&#8216;remoteloading&#8217;, &#8216;boolean&#8217;)) {<br />
							enableRemoteLoading = obj.remoteloading;<br />
						}<br />
						break;<br />
					case &#8216;enablecache&#8217;:<br />
						if (assert(&#8216;enablecache&#8217;, &#8216;boolean&#8217;)) {<br />
							enableCache = obj.enablecache;<br />
						}<br />
						break;<br />
					case &#8216;enablereducedpatternset&#8217;:<br />
						if (assert(&#8216;enablereducedpatternset&#8217;, &#8216;boolean&#8217;)) {<br />
							enableReducedPatternSet = obj.enablereducedpatternset;<br />
						}<br />
						break;<br />
					case &#8216;onhyphenationdonecallback&#8217;:<br />
						if (assert(&#8216;onhyphenationdonecallback&#8217;, &#8216;function&#8217;)) {<br />
							onHyphenationDone = obj.onhyphenationdonecallback;<br />
						}<br />
						break;<br />
					case &#8216;onerrorhandler&#8217;:<br />
						if (assert(&#8216;onerrorhandler&#8217;, &#8216;function&#8217;)) {<br />
							onError = obj.onerrorhandler;<br />
						}<br />
						break;<br />
					case &#8216;intermediatestate&#8217;:<br />
						if (assert(&#8216;intermediatestate&#8217;, &#8216;string&#8217;)) {<br />
							intermediateState = obj.intermediatestate;<br />
						}<br />
						break;<br />
					case &#8216;selectorfunction&#8217;:<br />
						if (assert(&#8216;selectorfunction&#8217;, &#8216;function&#8217;)) {<br />
							selectorFunction = obj.selectorfunction;<br />
						}<br />
						break;<br />
					default:<br />
						onError(new Error(&#8216;Hyphenator.config: property &#8217; + key + &#8217; not known.&#8217;));<br />
					}<br />
				}<br />
			}<br />
		},</li>
</ul>
<p>/<strong>*<br />
		 * @name Hyphenator.run<br />
		 * @methodOf Hyphenator<br />
		 * @description<br />
		 * Bootstrap function that starts all hyphenation processes when called.<br />
		 * @public<br />
		 * @example &lt;script src = &#8220;Hyphenator.js&#8221; type = &#8220;text/javascript&#8221;&gt;&lt;/script&gt;<br />
         </strong> &lt;script type = &#8220;text/javascript&#8221;&gt;<br />
         *   Hyphenator.run();<br />
         * &lt;/script&gt;<br />
         */<br />
		run: function () {<br />
			var process = function () {<br />
				try {<br />
					autoSetMainLanguage();<br />
					gatherDocumentInfos();<br />
					prepare(hyphenateDocument);<br />
					if (displayToggleBox) {<br />
						toggleBox(true);<br />
					}<br />
				} catch (e) {<br />
					onError(e);<br />
				}<br />
			};<br />
			if (!documentLoaded) {<br />
				runOnContentLoaded(window, process);<br />
			}<br />
			if (Hyphenator.isBookmarklet() || documentLoaded) {<br />
				process();<br />
			}<br />
		},</p>
<p>/<strong>*<br />
		 * <code>name Hyphenator.addExceptions
		 * @methodOf Hyphenator
		 * @description
		 * Adds the exceptions from the string to the appropriate language in the 
		 * {</code>link Hyphenator-languages}-object<br />
		 * @param string The language<br />
		 * @param string A comma separated string of hyphenated words <span class="caps"><span class="caps">WITH</span></span> spaces.<br />
		 * @public<br />
		 * @example &lt;script src = &#8220;Hyphenator.js&#8221; type = &#8220;text/javascript&#8221;&gt;&lt;/script&gt;<br />
         </strong> &lt;script type = &#8220;text/javascript&#8221;&gt;<br />
         *   Hyphenator.addExceptions(&#8216;de&#8217;,&#8216;ziem-lich,&nbsp;Wach-stube&#8217;);</p>
<ul>
	<li>Hyphenator.run();<br />
         * &lt;/script&gt;<br />
         */<br />
		addExceptions: function (lang, words) {<br />
			if (lang === &#8216;&#8217;) {<br />
				lang = &#8217;global&#8217;;<br />
			}<br />
			if (exceptions.hasOwnProperty[lang]) {<br />
				exceptions[lang] += &#8220;, &#8221; + words;<br />
			} else {<br />
				exceptions[lang] = words;<br />
			}<br />
		},</li>
</ul>
<p>/<strong>*<br />
		 * @name Hyphenator.hyphenate<br />
		 * @methodOf Hyphenator<br />
		 * @public<br />
		 * @description<br />
		 * Hyphenates the target. The language patterns must be loaded.<br />
		 * If the target is a string, the hyphenated string is returned,<br />
		 * if it&#8217;s an object, the values are hyphenated directly.<br />
		 * @param mixed the target to be hyphenated<br />
		 * @param string the language of the target<br />
		 * @returns string<br />
		 * @example &lt;script src = &#8220;Hyphenator.js&#8221; type = &#8220;text/javascript&#8221;&gt;&lt;/script&gt;<br />
		 * &lt;script src = &#8220;patterns/en.js&#8221; type = &#8220;text/javascript&#8221;&gt;&lt;/script&gt;<br />
         </strong> &lt;script type = &#8220;text/javascript&#8221;&gt;<br />
		 * var t = Hyphenator.hyphenate(&#8216;Hyphenation&#8217;, &#8216;en&#8217;); //Hy|phen|ation<br />
		 * &lt;/script&gt;<br />
		 */<br />
		hyphenate: function (target, lang) {<br />
			var hyphenate, n, i;<br />
			if (Hyphenator.languages.hasOwnProperty(lang)) {<br />
				if (!Hyphenator.languages[lang].prepared) {<br />
					prepareLanguagesObj(lang);<br />
				}<br />
				hyphenate = function (word) {<br />
					if (urlOrMail<span class="caps">RE</span>.test(word)) {<br />
						return hyphenate<span class="caps">URL</span>(word);<br />
					} else {<br />
						return hyphenateWord(lang, word);<br />
					}<br />
				};<br />
				if (typeof target = &#8216;string&#8217; || target.constructor = String) {<br />
					return target.replace(Hyphenator.languages[lang].genRegExp, hyphenate);<br />
				} else if (typeof target = &#8216;object&#8217;)&nbsp;{
					i =&nbsp;0;
					while (!!(n = target.childNodes[i++]))&nbsp;{
						if (n.nodeType = 3 &amp;&amp; n.data.length &gt;= min) { //type 3 = #text &#8594; hyphenate!<br />
							n.data = n.data.replace(Hyphenator.languages[lang].genRegExp, hyphenate);<br />
						} else if (n.nodeType = 1)&nbsp;{
							if (n.lang ! &#8216;&#8217;) {<br />
								lang = n.lang;<br />
							}<br />
							Hyphenator.hyphenate(n, lang);<br />
						}<br />
					}<br />
				}<br />
			} else {<br />
				onError(new Error(&#8217;Language &#8220;&#8217; + lang + &#8217;&#8221; is not loaded.&#8217;));<br />
			}<br />
		},</p>
<p>/**<br />
		 * <code>name Hyphenator.getRedPatternSet
		 * @methodOf Hyphenator
		 * @description
		 * Returns {</code>link Hyphenator-isBookmarklet}.<br />
		 * @param string the language patterns are stored for<br />
		 * @returns object {&#8217;patk&#8217;: pat}<br />
		 * @public<br />
         */<br />
		getRedPatternSet: function (lang) {<br />
			return Hyphenator.languages[lang].redPatSet;<br />
		},</p>
<p>/**<br />
		 * <code>name Hyphenator.isBookmarklet
		 * @methodOf Hyphenator
		 * @description
		 * Returns {</code>link Hyphenator-isBookmarklet}.<br />
		 * @returns boolean<br />
		 * @public<br />
         */<br />
		isBookmarklet: function () {<br />
			return isBookmarklet;<br />
		},</p>
<p>/**<br />
		 * @name Hyphenator.toggleHyphenation<br />
		 * @methodOf Hyphenator<br />
		 * @description<br />
		 * Checks the current state of the ToggleBox and removes or does hyphenation.<br />
		 * @public<br />
         */<br />
		toggleHyphenation: function () {<br />
			switch (state) {<br />
			case 3:<br />
				removeHyphenationFromDocument();<br />
				toggleBox(false);<br />
				break;<br />
			case 4:<br />
				hyphenateDocument();<br />
				toggleBox(true);<br />
				break;<br />
			}<br />
		}<br />
	};<br />
}());<br />
if (Hyphenator.isBookmarklet()) {<br />
	Hyphenator.config({displaytogglebox: true, intermediatestate: &#8217;visible&#8217;});<br />
	Hyphenator.run();<br />
}</p>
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
