---
title: "Vale.Rocks"
description: "Personal website of Declan Chidlow, writer and front-end web developer specialising in HTML, CSS, and JavaScript, known mononymously as Vale. Contains thoughts, musings, and otherwise unhinged ramblings. Long-form structured writings, portfolio items, photography, hosted services, links, microblog posts, and much more."
og_description: "The hippest site this side of MySpace."
stylesheet: "pages/index.css"
canonical: ""
---

<pre id="puddle-container" aria-hidden="true"></pre>

<div class="reasonable-width">
<section class="hero" data-pagefind-filter="Content Type:Page">
    <h1>Vale</h1>
    <p>Developer</p>
    <p>Designer</p>
    <p>Writer</p>
</section>
</div>

<div class="content">
<div class="reasonable-width">
<section class="readable">

## Ahoy!

I'm Declan Chidlow; I often go by Vale online, and this site is the gateway to all the horrific abominations I concoct.

I'm both a front-end developer and writer. As a developer I have a skew towards the front-of-the-front-end. My expertise lies in core web technologies – HTML, CSS, and JavaScript – and leveraging them to craft digital experiences that are both functional and visually appealing. As a writer, I span an assortment of topics, though they are oft technical.

When not bodging together scripts (both the kinds you run and the kinds you read), you may find me cruising around on a unicycle, browsing the crevices of cyberspace, or inadvertently converting an otherwise functional piece of technology into a paperweight.

</section>
</div>

<section data-pagefind-ignore>
<div class="reasonable-width">

## Explore My Site

</div>

<div id="container" role="group" aria-label="Interactive force-directed graph of the site structure.">
    <canvas id="canvas" aria-hidden="true"></canvas>
    <div id="info" aria-hidden="true"></div>
    <button id="fullscreen-btn" aria-label="Open fullscreen">
        <svg viewBox="0 -960 960 960" height="21" aria-hidden="true" focusable="false">
            <path d="M144-144v-192h72v120h120v72zm480 0v-72h120v-120h72v192zM144-624v-192h192v72H216v120zm600 0v-120H624v-72h192v192z"/>
        </svg>
    </button>
    <div id="zoom-controls">
        <button id="zoom-in-btn" title="Zoom In">
            <svg viewBox="0 -960 960 960" height="21" role="img" aria-labelledby="index-zoom-in-title">
                <title id="index-zoom-in-title">Zoom in</title>
                <path d="M765-144 526-384q-30 23-66 36-36 12-76 12-100 0-170-70t-70-170 70-170 170-70 170 70 70 170q0 40-12 76-13 36-35 66l239 239zM384-408q70 0 119-49t49-119-49-119-119-49-119 49-49 119 49 119 119 49m-36-60v-72h-72v-72h72v-72h72v72h72v72h-72v72z"/>
            </svg>
        </button>
        <p id="zoom-level" aria-live="polite" aria-atomic="true"><span class="sr-only">Zoom level: </span><span id="zoom-level-value">80%</span></p>
        <button id="zoom-out-btn">
            <svg viewBox="0 -960 960 960" height="21" role="img" aria-labelledby="index-zoom-out-title">
                <title id="index-zoom-out-title">Zoom out</title>
                <path d="M765-144 526-384q-30 23-66 36-36 12-76 12-100 0-170-70t-70-170 70-170 170-70 170 70 70 170q0 40-12 76-13 36-35 66l239 239zM384-408q70 0 119-49t49-119-49-119-119-49-119 49-49 119 49 119 119 49m-96-132v-72h192v72z"/>
            </svg>
        </button>
    </div>
    <button id="recenter-btn">
        <svg viewBox="0 -960 960 960" height="21" role="img" aria-labelledby="index-recenter-title">
            <title id="index-recenter-title">Recenter view</title>
            <path d="M444-72v-150l-33 33-51-51 120-120 120 120-51 51-33-33v150zM240-360l-51-51 33-33H72v-72h150l-33-33 51-51 120 120zm480 0L600-480l120-120 51 51-33 33h150v72H738l33 33zm-240-60q-25 0-42.5-17.5T420-480t17.5-42.5T480-540t42.5 17.5T540-480t-17.5 42.5T480-420m0-180L360-720l51-51 33 33v-150h72v150l33-33 51 51z"/>
        </svg>
    </button>
</div>

<div class="reasonable-width">
<div class="readable right-block">

There is much here to explore and observe, and it is my hope that your curiosities will be catered to. Please mind the rabbit holes.

- [Posts](/posts) - polished long-form structured writings.
- [Portfolio](/portfolio) - showing off.
- [Micros](/micros) - short-form, often ephemeral, micro-posts.
- [Photography](/photography) - captures of the world.
- [Videos](/videos) - pictures in motion.
- [Elsewhere](/elsewhere) - my external writings, contributions, and appearances.
- [Library](/library) - records of almost every piece of media I've ever consumed.
- [Links](/links) - directory of links.

You can also access my stream of consciousness via the <a href="/firehose">firehose</a>, <a href="/tags">filter by content topic</a>, and find ways to follow and subscribe to my output on my <a href="/syndication">syndication page</a>.

If you wish to know more about the specifics of this site, you can read [The Design of This Site](/posts/the-design-of-this-site) and [The Implementation of This Site](/posts/the-implementation-of-this-site).

</div>
</div>

<p class="pleasure">It is my true and great pleasure to have you here<span id="period"></span>.</p>

<svg aria-hidden="true" class="svg-filter">
	<defs>
		<filter id="distort">
			<feTurbulence baseFrequency="0.01 0.03" numOctaves="1" />
			<feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="R" />
		</filter>
	</defs>
</svg>

</section>
</div>

<div class="reasonable-width">
<div id="web-badges">
    <img src="/assets/buttons/valerocks_button.avif" alt="'Vale.Rocks' badge.">
    <a href="https://weborigami.org"><img src="/assets/buttons/web-origami_button.gif" alt="'Built with Origami' badge."></a>
    <img src="/assets/buttons/html5_button.gif" alt="'Hypertext Markup Language' badge.">
    <img src="/assets/buttons/made-with-css_button.gif" alt="'Made with Cascading Stylesheets' badge.">
    <img src="/assets/buttons/ecmascript_button.gif" alt="'Contains ECMAScript' badge with exclamation points.">
    <img src="/assets/buttons/anti-fascism_button.gif" alt="'No Fascism / No Bigotry' badge with crossed-out swastika.">
    <img src="/assets/buttons/progressively-enhanced_button.gif" alt="Rainbow 'Progressively Enhanced' badge.">
    <img src="/assets/buttons/link-freely_button.gif" alt="'Link Freely' badge with chain links.">
</div>

</div>

<script type="module" src="/assets/scripts/puddle.js"></script>
<script type="module" src="/assets/scripts/graph.js"></script>
<script>
    const d = new Date();
    const h = d.getHours();
    const key = `${d.getMonth() + 1}-${d.getDate()}`;

    const events = {
        "1-1": " on this nascent awakening of the new year",
        "1-8": " thinking about the conscience of a hacker",
        "1-15": " on this anniversary of Wikipedia's first edit",
        "1-24": " to see why 1984 won't be like 1984",
        "2-1": " when ELIZA feigned sentience",
        "2-8": " in the spirit of the Declaration of the Independence of Cyberspace",
        "2-14": " on the day the ENIAC was publicly unveiled",
        "3-12": " on this anniversary of the World Wide Web proposal",
        "3-15": " on this commemoration of RSS' premiere",
        "4-1": " during this period ripe for tomfoolery",
        "4-2": " for your charming author's birthday",
        "4-12": " on from the first human leaving Earth",
        "5-3": " long past spam's advent",
        "5-11": " on the day Deep Blue checkmated humanity",
        "5-25": " with your towel",
        "7-20": " in reflection of humanity's first lunar footprints",
        "8-6": " on this birthday of the first public website",
        "8-10": " on the day Zero Cool crashed 1,507 systems",
        "8-20": " as Voyager 2 began its grand tour",
        "9-17": " as we remember Linux's debut",
        "9-19": " ye landlubbers",
        "10-29": " on this, the anniversary of the first message over ARPANET",
        "11-2": " long past when the first worm wriggled through systems",
        "11-9": " as Firefox rose from the ashes of Netscape",
        "11-30": " wearing a blue beanie",
        "12-9": " in the wake of the Mother of All Demos",
        "12-17": " on the birthday of our dear friend, CSS",
        "12-31": " as the old year wanes into memory",
    };

    let period = events[key];

    if (!period) {
        if (h < 1) period = " during the witching hour";
        else if (h < 6) period = " this sidereal nocturne";
        else if (h < 8) period = " in these hours of the sun's first blush";
        else if (h < 12) period = " this effulgent morn";
        else if (h < 13) period = " this beautiful midday";
        else if (h < 15) period = " this ambrosial post meridiem";
        else if (h < 17) period = " this languid afternoon tide";
        else if (h < 19) period = " on this vespertine eventide";
        else if (h < 20) period = " this gathering gloaming";
        else if (h < 22) period = " in this velvet nightfall";
        else period = " at these late hours";
    }

    document.getElementById("period").textContent = period;
</script>
