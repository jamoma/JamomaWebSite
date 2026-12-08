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
	<li>FancyBox &#8211; jQuery&nbsp;Plugin</li>
	<li>Simple and fancy lightbox alternative<br />
 *</li>
	<li>Examples and documentation at:&nbsp;http://fancybox.net</li>
	<li></li>
	<li>Copyright &#169; 2008 &#8211; 2010 Janis&nbsp;Skarnelis</li>
	<li>That said, it is hardly a one-person project. Many people have submitted bugs, code, and offered their advice freely. Their support is greatly&nbsp;appreciated.</li>
	<li></li>
	<li>Version: <span class="caps">1.3.4</span>&nbsp;(11/11/2010)</li>
	<li>Requires: jQuery v<span class="caps">1.3</span>+<br />
 *</li>
	<li>Dual licensed under the <span class="caps"><span class="caps">MIT</span></span> and <span class="caps"><span class="caps">GPL</span></span>&nbsp;licenses:</li>
	<li>http://www.opensource.org/licenses/mit-license.php</li>
	<li>http://www.gnu.org/licenses/gpl.html<br />
 */</li>
</ul>
<p>;(function(b){var m,t,u,f,D,j,E,n,z,A,q=0,e={},o=[],p=0,d={},l=[],G=null,v=new Image,J=/&#46;(jpg|gif|png|bmp|jpeg)(.<strong>)?$/i,W=/[^&#46;]&#46;(swf)\s</strong>$/i,K,L=1,y=0,s=&#8221;&#8220;,r,i,h=false,B=b.extend(b(&#8220;<div/>&#8221;)<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup>,{prop:0}),M=b.browser.msie&amp;&amp;b.browser.version&lt;7&amp;&amp;!window.XMLHttpRequest,N=function(){t.hide();v.onerror=v.onload=null;G&amp;&amp;G.abort();m.empty()},O=function(){if(false===e.onError(o,q,e)){t.hide();h=false}else{e.titleShow=false;e.width=&#8220;auto&#8221;;e.height=&#8220;auto&#8221;;m.html(&#8216;<p id="fancybox-error">The requested content cannot be loaded.<br />Please try again&nbsp;later.</p>&#8217;);<br />
F()}},I=function(){var a=o[q],c,g,k,C,P,w;N();e=b.extend({},b.fn.fancybox.defaults,typeof b(a).data(&#8220;fancybox&#8221;)==&#8220;undefined&#8221;?e:b(a).data(&#8220;fancybox&#8221;));w=e.onStart(o,q,e);if(w===false)h=false;else{if(typeof w==&#8220;object&#8221;)e=b.extend(e,w);k=e.title||(a.nodeName?b(a).attr(&#8220;title&#8221;):a.title)||&#8221;&#8220;;if(a.nodeName&amp;&amp;!e.orig)e.orig=b(a).children(&#8220;img:first&#8221;).length?b(a).children(&#8220;img:first&#8221;):b(a);if(k===&#8221;&#8220;&amp;&amp;e.orig&amp;&amp;e.titleFromAlt)k=e.orig.attr(&#8220;alt&#8221;);c=e.href||(a.nodeName?b(a).attr(&#8220;href&#8221;):a.href)||null;if(/^(?:javascript)/i.test&#169;||<br />
c==&#8220;#&#8221;)c=null;if(e.type){g=e.type;if(!c)c=e.content}else if(e.content)g=&#8220;html&#8221;;else if&#169;g=c.match(J)?<a href="c.match(W)">image</a>?<a href="b(a).hasClass">swf</a>(&#8220;iframe&#8221;)?<a href="c.indexOf">iframe</a>(&#8220;#&#8221;)=0?&#8221;inline&#8221;:&#8221;ajax&#8221;;if(g){if(g&#8220;inline&#8221;){a=c.substr(c.indexOf(&#8220;#&#8221;));g=b(a).length&gt;0?&#8220;inline&#8221;:&#8221;ajax&#8221;}e.type=g;e.href=c;e.title=k;if(e.autoDimensions)if(e.type&#8221;html&#8221;||e.type&#8220;inline&#8221;||e.type==&#8220;ajax&#8221;){e.width=&#8220;auto&#8221;;e.height=&#8221;auto&#8221;}else e.autoDimensions=false;if(e.modal){e.overlayShow=true;e.hideOnOverlayClick=false;e.hideOnContentClick=<br />
false;e.enableEscapeButton=false;e.showCloseButton=false}e.padding=parseInt(e.padding,10);e.margin=parseInt(e.margin,10);m.css(&#8220;padding&#8221;,e.padding+e.margin);b(&#8220;.fancybox-inline-tmp&#8221;).unbind(&#8220;fancybox-cancel&#8221;).bind(&#8220;fancybox-change&#8221;,function(){b(this).replaceWith(j.children())});switch(g){case <a href="m.html(e.content);F();break;case">html</a> <a href="if(b(a).parent().is">inline</a>(&#8220;#fancybox-content&#8221;)===true){h=false;break}b(&#8216;<div class="fancybox-inline-tmp" />&#8217;).hide().insertBefore(b(a)).bind(&#8220;fancybox-cleanup&#8221;,function(){b(this).replaceWith(j.children())}).bind(&#8220;fancybox-cancel&#8221;,<br />
function(){b(this).replaceWith(m.children())});b(a).appendTo(m);F();break;case <a href="h=false;b.fancybox.showActivity();v=new">image</a> Image;v.onerror=function(){O()};v.onload=function(){h=true;v.onerror=v.onload=null;e.width=v.width;e.height=v.height;b(&#8220;<img />&#8221;).attr({id:&#8220;fancybox-img&#8221;,src:v.src,alt:e.title}).appendTo(m);Q()};v.src=c;break;case <a href="e.scrolling">swf</a>=&#8220;no&#8221;;C=&#8216;&#8217;<ins>e.width</ins>&#8216;&#8221; height=&#8221;&#8217;<ins>e.height</ins>&#8216;&#8220;&gt;&lt;param name=&#8220;movie&#8221; value=&#8221;&#8217;<ins>c</ins><br />
<span class="quo">&#8216;</span>&#8220;&gt;</param>&#8217;;P=&#8221;&#8220;;b.each(e.swf,function(x,H){C+=&#8216;&#8217;+x+&#8217;&#8221; value=&#8221;&#8217;+H+&#8217;&#8221;&gt;</param>&#8216;;P+=&#8221; &#8220;+x+&#8217;=&#8221;&#8217;+H+&#8217;&#8221;&#8217;});C+=&#8216;&#8217;+c+&#8217;&#8221; type=&#8220;application/x-shockwave-flash&#8221; width=&#8220;&#8216;<ins>e.width</ins>&#8217;&#8221; height=&#8220;&#8216;<ins>e.height</ins>&#8217;&#8221;&#8216;+P+&#8221;&gt;</embed></object>&#8220;;m.html&#169;;F();break;case <a href="h=false;b.fancybox.showActivity();e.ajax.win=e.ajax.success;G=b.ajax(b.extend({},e.ajax,{url:c,data:e.ajax.data||{},error:function(x){x.status">ajax</a>&gt;0&amp;&amp;O()},success:function(x,H,R){if((typeof R&#8221;object&#8221;?R:G).status200){if(typeof e.ajax.win==<br />
<span class="dquo">&#8220;</span>function&#8221;){w=e.ajax.win(c,x,H,R);if(w=false){t.hide();return}else if(typeof w&#8220;string&#8221;||typeof w==&#8220;object&#8221;)x=w}m.html(x);F()}}}));break;case <a href="Q()}}else">iframe</a> O()}},F=function(){var a=e.width,c=e.height;a=a.toString().indexOf(&#8220;%&#8221;)&gt;-1?parseInt((b(window).width()-e.margin*2)<strong>parseFloat(a)/100,10)<ins><a href="a">px</a>==&#8220;auto&#8221;?<a href="a">auto</a></ins>&#8220;px&#8221;;c=c.toString().indexOf(&#8220;%&#8221;)&gt;-1?parseInt((b(window).height()-e.margin</strong>2)*parseFloat&#169;/100,10)<ins><a href="c">px</a>==&#8220;auto&#8221;?<a href="c">auto</a></ins>&#8220;px&#8221;;m.wrapInner(&#8217;&lt;div style=&#8220;width:&#8217;+a+&#8221;;height:&#8221;+c+<br />
<span class="dquo">&#8220;</span>;overflow: &#8220;+(e.scrolling==&#8221;auto&#8221;?<a href="e.scrolling">auto</a>==&#8220;yes&#8221;?&#8220;scroll&#8221;:&#8220;hidden&#8221;)<ins>&#8216;;position:relative;&#8221;&gt;</div>&#8217;);e.width=m.width();e.height=m.height();Q()},Q=function(){var a,c;t.hide();if(f.is(&#8220;:visible&#8221;)&amp;&amp;false===d.onCleanup(l,p,d)){b.event.trigger(&#8220;fancybox-cancel&#8221;);h=false}else{h=true;b(j.add(u)).unbind();b(window).unbind(&#8220;resize.fb scroll.fb&#8221;);b(document).unbind(&#8220;keydown.fb&#8221;);f.is(&#8220;:visible&#8221;)&amp;&amp;d.titlePosition!==&#8220;outside&#8221;&amp;&amp;f.css(&#8220;height&#8221;,f.height());l=o;p=q;d=e;if(d.overlayShow){u.css({&#8220;background-color&#8221;:d.overlayColor,<br />
opacity:d.overlayOpacity,cursor:d.hideOnOverlayClick?&#8220;pointer&#8221;:&#8220;auto&#8221;,height:b(document).height()});if(!u.is(&#8220;:visible&#8221;)){M&amp;&amp;b(&#8220;select:not(#fancybox-tmp select)&#8221;).filter(function(){return this.style.visibility!==&#8221;hidden&#8221;}).css({visibility:&#8221;hidden&#8221;}).one(&#8220;fancybox-cleanup&#8221;,function(){this.style.visibility=&#8221;inherit&#8221;});u.show()}}else u.hide();i=X();s=d.title||&#8221;&#8220;;y=0;n.empty().removeAttr(&#8220;style&#8221;).removeClass();if(d.titleShow!==false){if(b.isFunction(d.titleFormat))a=d.titleFormat(s,l,p,d);else a=s&amp;&amp;s.length?<br />
d.titlePosition==&#8220;float&#8221;?&#8216;<table id="fancybox-title-float-wrap" cellpadding="0" cellspacing="0"><tr><td id="fancybox-title-float-left"></td><td id="fancybox-title-float-main">&#8217;</ins>s+&#8217;</td><td id="fancybox-title-float-right"></td></tr></table>&#8216;:&#8217;<div id="fancybox-title-'+d.titlePosition+'">&#8216;+s+&#8221;</div>&#8220;:false;s=a;if(</div><div class="imageZoom"><a href="(" class="fancybox"><img src="(" alt="none set" class="myCell"></a></div><div class="textSection">s||s===&#8221;&#8220;)){n.addClass(&#8220;fancybox-title-&#8221;<ins>d.titlePosition).html(s).appendTo(&#8220;body&#8221;).show();switch(d.titlePosition){case <a href="n.css({width:i.width-d.padding*2,marginLeft:d.padding,marginRight:d.padding})">inside</a>;<br />
y=n.outerHeight(true);n.appendTo(D);i.height</ins>=y;break;case <a href="n.css({marginLeft:d.padding,width:i.width-d.padding*2,bottom:d.padding}).appendTo(D);break;case">over</a> <a href="n.css">float</a>(&#8220;left&#8221;,parseInt((n.width()-i.width-40)/2,10)<strong>-1).appendTo(f);break;default:n.css({width:i.width-d.padding</strong>2,paddingLeft:d.padding,paddingRight:d.padding}).appendTo(f)}}}n.hide();if(f.is(&#8220;:visible&#8221;)){b(E.add(z).add(A)).hide();a=f.position();r={top:a.top,left:a.left,width:f.width(),height:f.height()};c=r.widthi.width&&r.height<br />
i.height;j.fadeTo(d.changeFade,<span class="caps">0.3</span>,function(){var g=function(){j.html(m.contents()).fadeTo(d.changeFade,1,S)};b.event.trigger(&#8220;fancybox-change&#8221;);j.empty().removeAttr(&#8220;filter&#8221;).css({&#8220;border-width&#8221;:d.padding,width:i.width-d.padding*2,height:e.autoDimensions?<a href="i.height-y-d.padding*2});if(c)g();else{B.prop=0;b(B).animate({prop:1},{duration:d.changeSpeed,easing:d.easingChange,step:T,complete:g})}})}else{f.removeAttr">auto</a>(&#8220;style&#8221;);j.css(&#8220;border-width&#8221;,d.padding);if(d.transitionIn==&#8220;elastic&#8221;){r=V();j.html(m.contents());<br />
f.show();if(d.opacity)i.opacity=0;B.prop=0;b(B).animate({prop:1},{duration:d.speedIn,easing:d.easingIn,step:T,complete:S})}else{d.titlePosition&#8221;inside&#8221;&&y>0&&n.show();j.css({width:i.width-d.padding*2,height:e.autoDimensions?&#8221;auto&#8221;:i.height-y-d.padding*2}).html(m.contents());f.css(i).fadeIn(d.transitionIn&#8220;none&#8221;?0:d.speedIn,S)}}}},Y=function(){if(d.enableEscapeButton||d.enableKeyboardNav)b(document).bind(&#8220;keydown.fb&#8221;,function(a){if(a.keyCode27&&d.enableEscapeButton){a.preventDefault();b.fancybox.close()}else if((a.keyCode<br />
37||a.keyCode==39)&amp;&amp;d.enableKeyboardNav&amp;&amp;a.target.tagName</div><div class="imageZoom">&lt;a href=&#8220;==&#8221;<span class="caps">INPUT</span>&#8221;&amp;&amp;a.target.tagName!&#8221;<span class="caps">TEXTAREA</span>&#8221;&&a.target.tagName!&#8220;<span class="caps"><span class="caps">SELECT</span></span>&#8221;){a.preventDefault();b.fancybox[a.keyCode37?&#8221;prev&#8221;:&#8221;next&#8221;]()}});if(d.showNavArrows){if(d.cyclic&&l.length>1||p!0)z.show();if(d.cyclic&amp;&amp;l.length&gt;1||p!=l.length-1)A.show()}else{z.hide();A.hide()}},S=function(){if(&#8221; class=&#8221;fancybox&#8221;&gt;&lt;img src=&#8220;==&#8221;<span class="caps">INPUT</span>&#8221;&amp;&amp;a.target.tagName!&#8221;<span class="caps">TEXTAREA</span>&#8221;&&a.target.tagName!&#8220;<span class="caps"><span class="caps">SELECT</span></span>&#8221;){a.preventDefault();b.fancybox[a.keyCode37?&#8221;prev&#8221;:&#8221;next&#8221;]()}});if(d.showNavArrows){if(d.cyclic&&l.length>1||p!0)z.show();if(d.cyclic&amp;&amp;l.length&gt;1||p!=l.length-1)A.show()}else{z.hide();A.hide()}},S=function(){if(&#8221; alt=&#8220;none set&#8221; class=&#8221;myCell&#8221;&gt;</a></div><div class="textSection">b.support.opacity){j.get(0).style.removeAttribute(&#8220;filter&#8221;);f.get(0).style.removeAttribute(&#8220;filter&#8221;)}e.autoDimensions&amp;&amp;j.css(&#8220;height&#8221;,&#8220;auto&#8221;);f.css(&#8220;height&#8221;,&#8220;auto&#8221;);<br />
s&amp;&amp;s.length&amp;&amp;n.show();d.showCloseButton&amp;&amp;E.show();Y();d.hideOnContentClick&amp;&amp;j.bind(&#8220;click&#8221;,b.fancybox.close);d.hideOnOverlayClick&amp;&amp;u.bind(&#8220;click&#8221;,b.fancybox.close);b(window).bind(&#8220;resize.fb&#8221;,b.fancybox.resize);d.centerOnScroll&amp;&amp;b(window).bind(&#8220;scroll.fb&#8221;,b.fancybox.center);if(d.type==&#8220;iframe&#8221;)b(&#8217;&lt;iframe id=&#8220;fancybox-frame&#8221; name=&#8220;fancybox-frame&#8217;+(new Date).getTime()+&#8217;&#8221; frameborder=&#8220;0&#8221; hspace=&#8220;0&#8221; &#8216;+(b.browser.msie?&#8217;allowtransparency=&#8221;true&#8221;&#8220;&#8217;:&#8221;&#8220;)<ins>&#8217; scrolling=&#8221;&#8217;</ins>e.scrolling+&#8217;&#8221; src=&#8220;&#8216;<ins>d.href</ins>&#8217;&#8221;&gt;</iframe>&#8216;).appendTo(j);<br />
f.show();h=false;b.fancybox.center();d.onComplete(l,p,d);var a,c;if(l.length-1&gt;p){a=l[p+1].href;if(typeof a!==&#8220;undefined&#8221;&amp;&amp;a.match(J)){c=new Image;c.src=a}}if(p&gt;0){a=l[p-1].href;if(typeof a!==&#8220;undefined&#8221;&amp;&amp;a.match(J)){c=new Image;c.src=a}}},T=function(a){var c={width:parseInt(r.width+(i.width-r.width)<strong>a,10),height:parseInt(r.height+(i.height-r.height)</strong>a,10),top:parseInt(r.top+(i.top-r.top)<strong>a,10),left:parseInt(r.left+(i.left-r.left)</strong>a,10)};if(typeof i.opacity!==&#8220;undefined&#8221;)c.opacity=a&lt;<span class="caps">0.5</span>?<span class="caps">0.5</span>:a;f.css&#169;;<br />
j.css({width:c.width-d.padding*2,height:c.height-y*a-d.padding*2})},U=function(){return[b(window).width()-d.margin*2,b(window).height()-d.margin*2,b(document).scrollLeft()<ins>d.margin,b(document).scrollTop()</ins>d.margin]},X=function(){var a=U(),c={},g=d.autoScale,k=d.padding*2;c.width=d.width.toString().indexOf(&#8220;%&#8221;)&gt;-1?parseInt(a<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup><strong>parseFloat(d.width)/100,10):d.width+k;c.height=d.height.toString().indexOf(&#8220;%&#8221;)&gt;-1?parseInt(a<sup class="footnote" id="fnr1"><a href="#fn1">1</a></sup></strong>parseFloat(d.height)/100,10):d.height+k;if(g&amp;&amp;(c.width&gt;a<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup>||c.height&gt;a<sup class="footnote" id="fnr1"><a href="#fn1">1</a></sup>))if(e.type==<br />
<span class="dquo">&#8220;</span>image&#8221;||e.type==&#8220;swf&#8221;){g=d.width/d.height;if(c.width&gt;a<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup>){c.width=a<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup>;c.height=parseInt((c.width-k)/g+k,10)}if(c.height&gt;a<sup class="footnote" id="fnr1"><a href="#fn1">1</a></sup>){c.height=a<sup class="footnote" id="fnr1"><a href="#fn1">1</a></sup>;c.width=parseInt((c.height-k)<strong>g+k,10)}}else{c.width=Math.min(c.width,a<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup>);c.height=Math.min(c.height,a<sup class="footnote" id="fnr1"><a href="#fn1">1</a></sup>)}c.top=parseInt(Math.max(a<sup class="footnote" id="fnr3"><a href="#fn3">3</a></sup>-20,a<sup class="footnote" id="fnr3"><a href="#fn3">3</a></sup>+(a<sup class="footnote" id="fnr1"><a href="#fn1">1</a></sup>-c.height-40)</strong><span class="caps">0.5</span>),10);c.left=parseInt(Math.max(a<sup class="footnote" id="fnr2"><a href="#fn2">2</a></sup>-20,a<sup class="footnote" id="fnr2"><a href="#fn2">2</a></sup><ins>(a<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup>-c.width-40)*<span class="caps">0.5</span>),10);return c},V=function(){var a=e.orig?b(e.orig):false,c={};if(a&amp;&amp;a.length){c=a.offset();c.top</ins>=parseInt(a.css(&#8220;paddingTop&#8221;),<br />
10)||0;c.left+=parseInt(a.css(&#8220;paddingLeft&#8221;),10)||0;c.top+=parseInt(a.css(&#8220;border-top-width&#8221;),10)||0;c.left+=parseInt(a.css(&#8220;border-left-width&#8221;),10)||0;c.width=a.width();c.height=a.height();c={width:c.width+d.padding*2,height:c.height+d.padding*2,top:c.top-d.padding-20,left:c.left-d.padding-20}}else{a=U();c={width:d.padding*2,height:d.padding*2,top:parseInt(a<sup class="footnote" id="fnr3"><a href="#fn3">3</a></sup><ins>a<sup class="footnote" id="fnr1"><a href="#fn1">1</a></sup>*<span class="caps">0.5</span>,10),left:parseInt(a<sup class="footnote" id="fnr2"><a href="#fn2">2</a></sup></ins>a<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup><strong><span class="caps">0.5</span>,10)}}return c},Z=function(){if(t.is(&#8220;:visible&#8221;)){b(&#8220;div&#8221;,t).css(&#8220;top&#8221;,L</strong>-40+&#8221;px&#8221;);L=(L+1)%12}else clearInterval(K)};<br />
b.fn.fancybox=function(a){if(!b(this).length)return this;b(this).data(&#8220;fancybox&#8221;,b.extend({},a,b.metadata?b(this).metadata():{})).unbind(&#8220;click.fb&#8221;).bind(&#8220;click.fb&#8221;,function&#169;{c.preventDefault();if(</div><div class="imageZoom">&lt;a href=&#8220;h){h=true;b(this).blur();o=[];q=0;c=b(this).attr(&#8221;rel&#8221;)||&#8221;&#8220;;if(&#8221; class=&#8221;fancybox&#8221;&gt;&lt;img src=&#8220;h){h=true;b(this).blur();o=[];q=0;c=b(this).attr(&#8221;rel&#8221;)||&#8221;&#8220;;if(&#8221; alt=&#8220;none set&#8221; class=&#8221;myCell&#8221;&gt;</a></div><div class="textSection">c||c&#8221;&#8220;||c=&#8220;nofollow&#8221;)o.push(this);else{o=b(&#8220;a[rel=&#8221;+c+&#8221;], area[rel=&#8220;<ins>c</ins>&#8221;]&#8220;);q=o.index(this)}I()}});return this};b.fancybox=function(a,c){var g;if(!h){h=true;g=typeof c!==&#8221;undefined&#8221;?c:{};o=[];q=parseInt(g.index,10)||0;if(b.isArray(a)){for(var k=<br />
0,C=a.length;k&lt;C;k++)if(typeof a[k]==&#8220;object&#8221;)b(a[k]).data(&#8220;fancybox&#8221;,b.extend({},g,a[k]));else a[k]=b({}).data(&#8220;fancybox&#8221;,b.extend({content:a[k]},g));o=jQuery.merge(o,a)}else{if(typeof a==&#8220;object&#8221;)b(a).data(&#8220;fancybox&#8221;,b.extend({},g,a));else a=b({}).data(&#8220;fancybox&#8221;,b.extend({content:a},g));o.push(a)}if(q&gt;o.length||q&lt;0)q=0;I()}};b.fancybox.showActivity=function(){clearInterval(K);t.show();K=setInterval(Z,66)};b.fancybox.hideActivity=function(){t.hide()};b.fancybox.next=function(){return b.fancybox.pos(p+<br />
1)};b.fancybox.prev=function(){return b.fancybox.pos(p-1)};b.fancybox.pos=function(a){if(!h){a=parseInt(a);o=l;if(a&gt;-1&amp;&amp;a&lt;l.length){q=a;I()}else if(d.cyclic&amp;&amp;l.length&gt;1){q=a&gt;=l.length?0:l.length-1;I()}}};b.fancybox.cancel=function(){if(!h){h=true;b.event.trigger(&#8220;fancybox-cancel&#8221;);N();e.onCancel(o,q,e);h=false}};b.fancybox.close=function(){function a(){u.fadeOut(&#8220;fast&#8221;);n.empty().hide();f.hide();b.event.trigger(&#8220;fancybox-cleanup&#8221;);j.empty();d.onClosed(l,p,d);l=e=[];p=q=0;d=e={};h=false}if(!(h||f.is(&#8220;:hidden&#8221;))){h=<br />
true;if(d&amp;&amp;false===d.onCleanup(l,p,d))h=false;else{N();b(E.add(z).add(A)).hide();b(j.add(u)).unbind();b(window).unbind(&#8220;resize.fb scroll.fb&#8221;);b(document).unbind(&#8220;keydown.fb&#8221;);j.find(&#8220;iframe&#8221;).attr(&#8220;src&#8221;,M&amp;&amp;/^https/i.test(window.location.href||&#8221;&#8220;)?&#8220;javascript:void(false)&#8221;:&#8220;about:blank&#8221;);d.titlePosition!&#8221;inside&#8221;&&n.empty();f.stop();if(d.transitionOut&#8220;elastic&#8221;){r=V();var c=f.position();i={top:c.top,left:c.left,width:f.width(),height:f.height()};if(d.opacity)i.opacity=1;n.empty().hide();B.prop=1;<br />
b(B).animate({prop:0},{duration:d.speedOut,easing:d.easingOut,step:T,complete:a})}else f.fadeOut(d.transitionOut==&#8220;none&#8221;?0:d.speedOut,a)}}};b.fancybox.resize=function(){u.is(&#8220;:visible&#8221;)&amp;&amp;u.css(&#8220;height&#8221;,b(document).height());b.fancybox.center(true)};b.fancybox.center=function(a){var c,g;if(</div><div class="imageZoom"><a href="h){g=a===true?1:0;c=U();" class="fancybox"><img src="h){g=a===true?1:0;c=U();" alt="none set" class="myCell"></a></div><div class="textSection">g&amp;&amp;(f.width()&gt;c<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup>||f.height()&gt;c<sup class="footnote" id="fnr1"><a href="#fn1">1</a></sup>)||f.stop().animate({top:parseInt(Math.max(c<sup class="footnote" id="fnr3"><a href="#fn3">3</a></sup>-20,c<sup class="footnote" id="fnr3"><a href="#fn3">3</a></sup><ins>(c<sup class="footnote" id="fnr1"><a href="#fn1">1</a></sup>-j.height()-40)*<span class="caps">0.5</span>-d.padding)),left:parseInt(Math.max(c<sup class="footnote" id="fnr2"><a href="#fn2">2</a></sup>-20,c<sup class="footnote" id="fnr2"><a href="#fn2">2</a></sup></ins>(c<sup class="footnote" id="fnr0"><a href="#fn0">0</a></sup>-j.width()-40)*<span class="caps">0.5</span>-<br />
d.padding))},typeof a==&#8220;number&#8221;?a:200)}};b.fancybox.init=function(){if(!b(&#8220;#fancybox-wrap&#8221;).length){b(&#8220;body&#8221;).append(m=b(&#8217;<div id="fancybox-tmp"></div>&#8216;),t=b(&#8217;<div id="fancybox-loading"><div></div></div>&#8216;),u=b(&#8217;<div id="fancybox-overlay"></div>&#8216;),f=b(&#8217;<div id="fancybox-wrap"></div>&#8216;));D=b(&#8217;<div id="fancybox-outer"></div>&#8216;).append(&#8217;<div class="fancybox-bg" id="fancybox-bg-n"></div><div class="fancybox-bg" id="fancybox-bg-ne"></div><div class="fancybox-bg" id="fancybox-bg-e"></div><div class="fancybox-bg" id="fancybox-bg-se"></div><div class="fancybox-bg" id="fancybox-bg-s"></div><div class="fancybox-bg" id="fancybox-bg-sw"></div><div class="fancybox-bg" id="fancybox-bg-w"></div><div class="fancybox-bg" id="fancybox-bg-nw"></div>&#8216;).appendTo(f);<br />
D.append(j=b(&#8217;<div id="fancybox-content"></div>&#8216;),E=b(&#8217;<a id="fancybox-close"></a>&#8216;),n=b(&#8217;<div id="fancybox-title"></div>&#8216;),z=b(&#8217;<a href="javascript:;" id="fancybox-left"><span class="fancy-ico" id="fancybox-left-ico"></span></a>&#8216;),A=b(&#8217;<a href="javascript:;" id="fancybox-right"><span class="fancy-ico" id="fancybox-right-ico"></span></a>&#8216;));E.click(b.fancybox.close);t.click(b.fancybox.cancel);z.click(function(a){a.preventDefault();b.fancybox.prev()});A.click(function(a){a.preventDefault();b.fancybox.next()});<br />
b.fn.mousewheel&amp;&amp;f.bind(&#8220;mousewheel.fb&#8221;,function(a,c){if(h)a.preventDefault();else if(b(a.target).get(0).clientHeight0||b(a.target).get(0).scrollHeight=b(a.target).get(0).clientHeight){a.preventDefault();b.fancybox[c&gt;0?&#8220;prev&#8221;:&#8220;next&#8221;]()}});b.support.opacity||f.addClass(&#8220;fancybox-ie&#8221;);if(M){t.addClass(&#8220;fancybox-ie6&#8221;);f.addClass(&#8220;fancybox-ie6&#8221;);b(&#8217;&lt;iframe id=&#8220;fancybox-hide-sel-frame&#8221; src=&#8220;&#8217;+(/^https/i.test(window.location.href||&#8221;&#8220;)?&#8221;javascript:void(false)&#8220;:&#8221;about:blank&#8221;)+&#8217;&#8221; scrolling=&#8220;no&#8221; border=&#8220;0&#8221; frameborder=&#8220;0&#8221; tabindex=&#8220;-1&#8221;&gt;</iframe>&#8217;).prependTo(D)}}};<br />
b.fn.fancybox.defaults={padding:10,margin:40,opacity:false,modal:false,cyclic:false,scrolling:&#8220;auto&#8221;,width:560,height:340,autoScale:true,autoDimensions:true,centerOnScroll:false,ajax:{},swf:{wmode:&#8221;transparent&#8221;},hideOnOverlayClick:true,hideOnContentClick:false,overlayShow:true,overlayOpacity:<span class="caps">0.7</span>,overlayColor:&#8220;#777&#8221;,titleShow:true,titlePosition:&#8220;float&#8221;,titleFormat:null,titleFromAlt:false,transitionIn:&#8220;fade&#8221;,transitionOut:&#8220;fade&#8221;,speedIn:300,speedOut:300,changeSpeed:300,changeFade:&#8220;fast&#8221;,easingIn:&#8220;swing&#8221;,<br />
easingOut:&#8220;swing&#8221;,showCloseButton:true,showNavArrows:true,enableEscapeButton:true,enableKeyboardNav:true,onStart:function(){},onCancel:function(){},onComplete:function(){},onCleanup:function(){},onClosed:function(){},onError:function(){}};b(document).ready(function(){b.fancybox.init()})})(jQuery);</p>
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
