---
title: The History of WAI-ARIA
description: The history of Web Accessibility Initiative – Accessible Rich Internet Applications from the 2000s to today. Starting with the initial stages as Accessible DHTML and why it is necessary, and then going on to cover early browser and technology adoption, maturing into ARIA, controversy surrounding standardisation, and present day agentic use.
og_description: "chore: made accessible"
pub_time: 2026-12-07
section: Essay
tags: [accessibility, development]
standardsite_rkey: 3n3zzakim5u25
---

'Web Accessibility Initiative – Accessible Rich Internet Applications (WAI-ARIA)', or as it is more concisely and commonly referred to, just 'ARIA', is a core part of accessibility on the web. It is a set of roles and attributes that are applied to markup for the express benefit of digital accessibility technologies. That is not, however, to say that that is the extent of their benefits.

ARIA allows designating the roles of elements which may otherwise lack semantic meaning or which need to have semantics conveyed which differ from the native semantics (but only if really necessary). It can also be used to label elements using the `aria-label` property, to alert accessibility technologies to something changing elsewhere on the page, or to help users navigate to locations within a page, among other purposes. It only handles meaning and not behaviours, states, or properties. It is a very versatile set of markup that is invaluable for creating accessible and meaningful experiences. It hasn't always been around, however, and that is what this article is taking a look at: the history of ARIA.

## The Problem

During the 2000s, as JavaScript's popularity rose and <abbr title="Asynchronous JavaScript and XML">AJAX</abbr> became the technique in vogue for creating more and more web content, interactivity became more than possible -- it became worth using widely -- and developers latched onto the opportunity and started pushing interactive boundaries in much the same way that CSS boundaries had been pushed in the period shortly before.

It was a time of great flux in the web's early life. Moving from ostensibly static HTML documents, often dashed with a bit of CSS (or perhaps just style attributes), to ambitious page layouts and complex, interactive sites that'd update, fetch material, and alter. A transition to increasingly application-like interfaces.

Looking back at the initial Working Draft of [Roadmap for Accessible Rich Internet Applications (WAI-ARIA Roadmap)](https://www.w3.org/TR/2006/WD-aria-roadmap-20060926/) from September 26th, 2006, we can get an understanding of the state of affairs and intentions of ARIA. To compress the crux of its argument:

> 1. Accessibility is dependent on abstracting semantics from both content and presentation information. Extracting this semantics from today's HTML content is typically not reliable. Today, semantics are limited to the tag elements names.
> 2. HTML allows content to be repurposed for presentation formatting without providing a way to convey this information. A common example of this is the use of tables for formatting content as opposed to style sheets.
> 3. HTML, when combined with script and CSS may be repurposed to create dynamic custom components without the ability for the author to convey this information to the native accessibility architectures designed to support dynamic GUI content.
> 4. HTML lacks the ability to attach meaningful meta data about document structure.
>
> Authors of JavaScript generated content do not want to tie themselves to the standard tag elements that define the actual user interface element such as tables, ordered lists, etc. JavaScript also make extensive use of tag elements such as DIVs where they will dynamically apply a UI through the use of style sheets and dynamic content changes. An HTML DIV provides no semantic information. _[...]_
>
> In short JavaScript needs an accessibility architecture it can write to such that a solution could be mapped to the accessibility frameworks on the native platform by the user agent.

In fact, as the document states, 'the W3C WAI has discouraged the use of JavaScript per [Web Content Accessibility Guidelines (WCAG) 1.0](https://www.w3.org/TR/WCAG10/wai-pageauth.html#tech-scripts)' -- making pages usable even when JavaScript is disabled or unavailable was designated Priority 1. Something needed to change, and ARIA was the solution. That isn't to say it was the only solution proposed or suggested.

## Early Development

ARIA's lineage can be traced back to 'Accessible <abbr title="Dynamic Hypertext Markup Language">DHTML</abbr>' which was worked on by IBM and Mozilla circa 2004 to address the accessibility problems of custom widgets. 'Widget' being the popular verbiage of the time for any custom interface controls such as drop-down menus, tabs, tooltips, and tree views. Today the term 'component' is more widely used to mean similar. These being common desktop interface patterns, the fundamental idea was to map web widgets to desktop accessibility APIs such as Windows' Microsoft Active Accessibility (MSAA) and Gnome's Accessibility Toolkit (ATK).

During the earliest period Accessible DHTML was also commonly just referred to by references along the lines of 'IBM and Mozilla's accessibility efforts'. The name wasn't so much an official title as much a description of what it was. Regardless, the 'Accessible DHTML' name was phased out as the buzzword 'DHTML' became a relic of the past as AJAX took over as the popular method of building interactive pages on the web. It was also too narrow, as it needed to apply to the likes of XHTML and SVG -- not just HTML.

In early 2005, joint Web Accessibility Initiative discussions began, including the likes of the User Agent Accessibility Guidelines Working Group (UAWG), Protocols and Formats Working Group (PFWG), and the Web Content Accessibility Guidelines Working Group (WCAG WG). As was desired for further development of the standard, this brought it fully under the World Wide Web Consortium. The [Dynamic Accessible Web Content Roadmap](https://www.w3.org/WAI/PF/roadmap/DHTMLRoadmap040506.html) was developed through mid/late 2005, which solidified 'Dynamic Accessible Web Content' as the name of the effort.

Some individuals, such as IBM's Richard Schwerdtfeger, the editor of the roadmap, were already part of these working groups operating within World Wide Web Consortium (W3C) structures during the existing efforts, so a large part of this was just formalising cross-group coordination. This coordination paid off because it allowed all working groups to consolidate efforts around the chosen direction and for development to continue through 2005 and 2006, furthering the specs and laying the groundwork towards a full solution.

It wasn't until the first public working draft of _Roadmap for Accessible Rich Internet Applications (WAI-ARIA Roadmap)_ document in September 2006 from the Protocols and Formats Working Group that the name ARIA became properly established. References to 'Accessible DHTML' and 'Dynamic Accessible Web Content' persisted through 2007, however.

## Getting It Adopted

Early support for what was then Accessible DHTML was seen in Firefox 1.5 and Firefox 2.0, which were released in November 2005 and October 2006, respectively. Using [code contributed by IBM](https://www-archive.mozilla.org/access/dhtml/#:~:text=The%20code%20for%20DHTML%20accessibility%20in%20Firefox%20has%20been%20contributed%20by%20IBM), version 1.5 introduced support for some of the draft spec, albeit not with the syntax seen in finalised ARIA. For example, instead of `role="checkbox"`, it would be written `role="wairole:checkbox"`. 2.0 only made small tweaks and fixed some bugs in the implementation.

Charles L Chen released [Fire Vox](http://firevox.clcworld.net), a screen reader specifically for Firefox, in January of 2005. Version 4.9, released in January of 2006, purported to be 'the world's first assistive technology to support Live Regions tagged with WAI-ARIA'.

JAWS 7 [implemented partial support for Accessible DHTML](https://support.freedomscientific.com/Downloads/JAWS/JAWSWhatsNew?version=7#fixes:~:text=Freedom%20Scientific%20is%20continuing%20to%20work%20with%20its%20beta%20team%20and%20IBM%20to%20complete%20full%20access%20to%20all%20the%20functionality%20and%20features%20of%20this%20exciting%20new%20accessible%20Web%20browser%2E) in late 2005, and in November 2005, the then-popular screen reader Window Eyes released version [5.5, which added support](https://web.archive.org/web/20061030103734/http://www.gwmicro.com/Window-Eyes/Latest_Features/#:~:text=Accessible%20DHTML).

In Firefox 3.0, which released in June 2008, proper, more complete ARIA support was added. The prefixes were gone, and live region support was also introduced. In September, Opera Presto 2.1 [experimentally added support](https://web.archive.org/web/20090331195417/http://dev.opera.com/articles/view/presto-2-1-web-standards-supported-by/#aria). JAWS 10 also released in 2008 [with improved ARIA support](https://support.freedomscientific.com/Downloads/JAWS/JAWSWhatsNew?version=10#:~:text=ARIA,Previous%20Landmark), namely for live regions and landmarks.

<figure class="shorter pixelated">
    <img src="/assets/posts/aria-history/firefox-3-maa-inspector.gif" alt="Firefox window displaying a page with five tabs, with 'Tab Zero' selected and 'Panel 0' visible below. An Inspect window reports the focused 'Tab Zero' element's accessibility properties: role 'page tab', states 'selected, focused, focusable', description '1 of 5', and parent role 'page tab list'.">
    <figcaption><a href="https://www-archive.mozilla.org/access/dhtml/tabpanel">Tabbed UI demo</a> open in Firefox 3 being inspected by the Microsoft Active Accessibility 2.0 SDK's inspector (<code>inspector32.exe</code>).</figcaption>
</figure>

While ARIA was the most popular proposal, there was some disagreement and some differing proposals thrown about. The likes of XHTML 2.0's `role` attribute, Resource Description Framework in Attributes (RDFa), XForms, and Mozilla's XML Binding Language (XBL) were all thrown about as ways to address some of the same problems ARIA aimed to address. Direct hooks like having sites tie into Microsoft Active Accessibility (MSAA) and later UI Automation (UIA) were also promoted using the likes of [HTML Components](/posts/css-relics#html-components) or ActiveX controls, which would be individually handled on a low level by each page.

Members of and contributors to the Web Hypertext Application Technology Working Group (WHATWG) resisted ARIA's proposal, primarily citing two major reasons. Firstly, that ARIA is a bolt-on to HTML rather than something that truly respects HTML's design. Secondly, that ARIA permits conflicts [between HTML semantics and accessibility meaning](https://lists.w3.org/Archives/Public/public-pfwg-comments/2008JanMar/0102.html#:~:text=The%20second,worse%2E). The three main individuals most publicly critiquing or arguing against ARIA were Anne van Kesteren, Henri Sivonen, and Ian Hickson -- especially Ian, who was then of Google and editor of the HTML5 specification.

In late 2007 [ISSUE-14, Integration of WAI-ARIA roles into HTML5](https://www.w3.org/html/wg/tracker/issues/14), was opened in the W3C HTML Working Group issue tracker by accessibility advocate Gregory Rosmaita because HTML continued to lack normalised support for ARIA attributes. Throughout late 2007, 2008, and early 2009 the `public-html`, `whatwg`, and `public-pfwg-comments` mailing lists were home to much discussion and many disputes. Initially discussion was about whether ARIA should even be a thing at all, though as time went on it transitioned into begrudging, albeit critical, acceptance, with discussion focusing on perceived things to change.

The final working draft of _Roadmap for Accessible Rich Internet Applications (WAI-ARIA Roadmap)_ would be published in February 2008, from which point ARIA became a much more active topic of discussion. It was a year later that [WAI-ARIA 1.0 reached Last Call](https://lists.w3.org/Archives/Public/w3c-wai-ig/2009JanMar/0037.html) complete with spec, implementation guide, and best practices. Despite this, it saw no mention in published drafts from the WHATWG or W3C HTML groups.

Tensions were high. A lot of people called out Ian Hickson and the wider WHATWG for what they perceived as hostility towards ARIA and sabotage of its success. On the other side, people turned around and criticised ARIA for being insufficiently mature to be at a Last Call stage. Jeremy Keith [summed up some of the chatter happening as of 2009](https://adactio.com/journal/1564), and Anne van Kesteren [responded to Jeremy's post](https://annevankesteren.nl/2009/04/html5-wai-aria), expounding some of the arguments against.

Henri Sivonen, at the time representative of Mozilla on the HTML Working Group of the W3C, [criticised ARIA](https://hsivonen.fi/aria-html5-bis/) (while accepting it as the inevitable forwards path), noting that attributes to designate role attributes are problematic where semantics could be adapted instead. In a comment on Anne van Kesteren's aforementioned blog post, he stated:

> It should be a no-brainer that in the long run one would want to have `<footer>` rather than `<div role=contentinfo>`, because [Architectural Forms](http://web.archive.org/web/20000815212803/www.isogen.com/papers/archintro.html) are crufty. (Don't agree with me? Imagine writing all HTML elements like `<div html=h1>` instead of `<h1>`. Still not seeing the cruftiness? Really?)

It should be noted that this was occurring in the lull between HTML4 and HTML5's eventual finalisation in late 2014, which officially specified many more semantic elements such as: `<article>`, `<aside>`, `<section>`, `<header>`, `<footer>`, and `<nav>`. These elements were adopted in browsers throughout 2010 and 2011.

When WCAG 2.0 debuted as a W3C Recommendation in December 2008, it came with sections discussing how ARIA can be used in supporting techniques for implementation. This built on pre-Recommendation Working Drafts that had also made mention of it through 2007 and earlier in 2008. The same month, SVG 1.2 Tiny became a W3C Recommendation, likewise covering usage of ARIA.

In August 2008 [basic support for ARIA was added to NVDA](https://download.nvaccess.org/documentation/changes.html#:~:text=0%2E6p2). Change was in the wind through 2009. In March Internet Explorer 8 introduced partial ARIA support. At a time when Internet Explorer was the most popular browser by a significant margin, this was a major turning point in adoption. After [beginning work on ARIA support in 2008](https://mail.gnome.org/archives/desktop-devel-list/2008-April/msg00225.html), WebKit merged support, bringing ARIA to Safari with Safari 4 in June.

Then, _finally_, in August/September of 2009, a major turning point in ARIA's adoption occurred as ARIA support was integrated into the HTML5 Editor's Draft. The fight wasn't over, but from here adoption bloomed.

In January of 2010, Google Chrome 4 released with some ARIA support, though nothing comprehensive. It was over the next several releases that support was rolled out more widely, though it was slow and lagged far behind other browsers. Google cited the [effect of a multi-process architecture on implementation](https://chromium.googlesource.com/chromium/src/+/main/docs/accessibility/browser/how_a11y_works.md) as the reason why. In a [July 2015 survey by WebAIM](https://webaim.org/projects/screenreadersurvey6/#browsers), only 6.3% of surveyed screen reader users reported using Chrome, despite it being the most popular browser at 45% market share at the time, [as reported by Statcounter](https://gs.statcounter.com/browser-market-share/all/worldwide/2015).

Entering into the 2010s, ARIA was not only officially specced, but it was accepted and support was spreading in a major win for web accessibility. Not perfect, but a huge improvement over anything before it and, more importantly, a core part of the web usable by all.

## Maturing

With ARIA in browsers and support among accessibility technologies, the next items on the agenda were polishing ARIA, helping developers use it, and ensuring proper support.

Developers chronically under-prioritise accessibility and treat it as an afterthought. That was true as much in the earlier days of the web as it is now. ARIA was seen by some as a band-aid solution to their accessibility woes that they could simply apply to get out of a tricky situation without addressing a core problem. As a result, a lot of ARIA misuse went on, which contributed to the establishment of the first two famous rules of ARIA stated in [Using WAI-ARIA in HTML](https://www.w3.org/TR/2013/WD-aria-in-html-20130214/) in early 2013:

1. > If you can use a native HTML element or attribute with the semantics and behaviour you require already built in, instead of re-purposing an element and adding an ARIA role, state or property to make it accessible, then do so.
2. > Do not change native semantics, unless you really have to.

In late 2013, the third rule of ARIA [made its debut](https://www.w3.org/TR/2013/WD-aria-in-html-20131003/):

3. > All interactive ARIA controls must be usable with the keyboard.

In March 2014, WAI-ARIA 1.0 became an official W3C Recommendation.

In mid-2014 the final two of the famous 'rules of ARIA' [were published](https://www.w3.org/TR/2014/WD-aria-in-html-20140626/):

4. > Do not use `role="presentation"` or `aria-hidden="true"` on a visible focusable element.
5. > All interactive elements must have an accessible name.

This slow progression and acceptance of how ARIA should be used, as demonstrated in the rules, is important. They outline recognition that supplying accessibility metadata is only one part of producing an accessible interface -- not a complete solution.

In late 2014, HTML5 _finally_ made it out the door.

In December 2017, WAI-ARIA 1.1 became an official W3C Recommendation with [a substantial number of additions](https://www.w3.org/WAI/ARIA/wiki/ARIA_1.1_Changes). Most notably among them, a collection of new states and properties, including `aria-current`, `aria-details`, and `aria-modal`, as well as new roles, including `figure`, `searchbox`, and `switch`.

In June 2023, WAI-ARIA 1.2 became an official W3C Recommendation. The [changes were smaller in scope](https://www.w3.org/TR/wai-aria-1.2/#changelog) and primarily a clarification of existing advice with some small tweaks where necessary. Some roles were added, most of which were directly related to ensuring parity with semantic HTML roles, such as `blockquote`, `caption`, `code`, and others.

Unlike HTML and CSS, the ARIA specification is quite willing to make breaking changes -- especially where it promotes best practices. For example, ARIA 1.2 prohibited the use of `aria-label` and `aria-labelledby` on various roles to prevent situations where they were known to be abused or to cause screen reader problems.

During the mid 2020s ARIA took on another purpose never intended nor expected. As Artificial Intelligence (AI) agents became popular and Large Language Models (LLMs) have become more capable, browser-use situations -- where an AI agent directly interacts or is integrated with a browser -- have become fashionable. When doing so, an agent harness typically connects to the browser's accessibility tree due to it presenting material in meaningful, machine-readable terms. The accessibility tree is built primarily from HTML semantics and ARIA and is preferable to the plain markup for being an abstraction of the interface's meaning rather than simply its visual appearance or underlying implementation. An agent does not need to see three nested layers of `<div>`s -- that just burns tokens.

This has led to some misuse of ARIA as a surface for communicating with AI, often to the detriment of users making use of accessibility technologies. Uses have included adding and introducing `aria-label` attributes to provide instructions for LLMs that are unseen by most users (but which are still exposed to assistive technologies).

This is gross misuse of the markup that is only made worse by companies explicitly promoting it. For their short-lived Atlas browser, OpenAI advised, 'Website owners can also add ARIA tags to improve how ChatGPT agent works for their websites in Atlas.'. This is inappropriate due diligence that promotes application of ARIA roles and attributes that has [direct and damaging effects on its perception and use](https://adrianroselli.com/2025/10/openai-aria-and-seo-making-the-web-worse.html) -- something that is already poor due to deprioritisation of accessibility in the world. Google consider the accessibility tree as part of [Lighthouse page scoring](https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring). Unfortunately people have cared more about optimising for AI than they have for optimising for people with disabilities.

---

ARIA emerged because the World Wide Web was expanding rapidly beyond the semantic capabilities of the technologies of the time during a period of massive change. I do wonder, if it were today and we were adopting a system for accessibility information conveyance on the web, what would that look like? Would we create ARIA again, or would the living standard mean that HTML would handle it directly as those who opposed ARIA in the late 2000s desired?

Moving forward, it seems that a large topic of discussion will be what to do about the misuse of ARIA as a surface for AI markup, and it is already [a topic of discussion within web standards communities](https://www.w3.org/events/meetings/0e101aaf-9f0a-4386-b572-e63869c77771/).
