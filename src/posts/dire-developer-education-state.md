---
title: The Dire State of Developer Education
description: Developer education is in a poorly state that is only worsening. Artificial intelligence and other aspects of industry at present have hideously damaged developer education, bringing into question its feasibility moving forward. This article looks at the poor state and the rough outlook on improvement moving forward.
og_description: Code is cheap. Knowledge isn't.
pub_time: 2026-12-17
section: Essay
tags: [development, education, AI]
standardsite_rkey: 3n4tk6yvclj2p
---

A lot of fields have been hit hard by Artificial Intelligence (AI), but one of the hardest hit is the technology sector. Development particularly has been wildly impacted, which has had knock-on effects on everything adjacent and peripheral to it. Beyond the direct impacts on developer tooling, deprioritisation of developer experience (DX) in favour of AI experience (AX), the ever-looming threat of layoffs during a cost of living crisis, loss of professional identity, and everything else plaguing the profession during its tumultuous state of change, one of the worst-off niches is developer education.

> [!NOTE]
> To disclose bias upfront, I write educational development articles professionally, enjoy doing so, and am often paid for it. I also read a lot of blog posts and developer resources and would like for people to keep authoring great works into the future.

For all the aforementioned reasons and others, developer education has fallen into a dire state. I'm not the first to think or write about this. Mathias Schäfer wrote about the problems with many examples in his post, [The death of web development education](https://molily.de/web-dev-education/). It is no secret that things are bad. Changes in the world aren't simply changing means of learning -- they're undermining the systems that make learning possible. They're undermining the people who create resources, the platforms that distribute them, the communities around them, the means of promotion, and the sustaining economic incentives. The impacts reach beyond simply learning and into development of new talent and the ability for the industry at large to maintain and grow collective knowledge.

There are two marked points worth keeping front of mind given their direct influences on the industry:

- ChatGPT launched at the end of November 2022, kicking off the AI arms race.
- September through November 2025 is commonly cited as when agentic workflows transitioned into general use. Claude Sonnet 4.5, GPT-5.1 & Codex-Max, Gemini 3, and Context Engineering all came about in quick succession in a fairly decent leap for the space. Claude Code had only released a few months earlier, in February.

## The Decline of Q&A

Articles, courses, and documentation tend to be the first thing one thinks of when considering developer education material, but historically one of the most valuable taps of information were question and answer type threads, where people would share solutions to problems others encountered.

Perhaps the most famous of these sites through the 2010s was [Stack Overflow](https://stackoverflow.com). Stack Overflow's culture and moderation problems are deep-seated, and the site's decline has been evident for years, but post-AI the decline has been steep:

<figure class="shorter">
    <svg role="img" viewBox="13 14 575 342" fill="none" stroke-linecap="square" aria-labelledby="developer-education-status-stackoverflow-questions-title">
        <title id="developer-education-status-stackoverflow-questions-title">A graph of Stack Overflow questions per month from July 2008 to mid-December 2026. Questions rise from near zero in 2008 to around 175,000 per month by 2012 and around 250,000 by 2014, fluctuate between about 200,000 and 300,000 through 2021 with a peak just over 300,000 in 2020, then decline steeply from 2023 and fall below 25,000 per month by 2026.</title>
        <path stroke="var(--grey)" d="M119.5 26.5v293m26-293v293m26-293v293m25-293v293m26-293v293m26-293v293m26-293v293m25-293v293m26-293v293m26-293v293m26-293v293m26-293v293m25-293v293m26-293v293m26-293v293m26-293v293m26-293v293m25-293v293 M106.5 319.5h475 M106.5 277.5h475m-475-42h475m-475-42h475m-475-42h475m-475-42h475m-475-42h475m-475-41h475" />
        <clipPath id="clip-stackoverflow">
            <path d="M106.6 26h474.9v293.2h-475z" />
        </clipPath>
        <path stroke="var(--blue)" stroke-width="2"	d="m106.6 319.2 2.1-4.5 2.2-10.3h2.1l2.2 2.2 2.2.4 2.1-3.6 2.2-1.6 2-2.3 2.2-.9 2.1-4.1 2.2-2.4 2.1-4 2.2-.6 2.2-.4 2.1-3.3 2.2-2 2.1.4 2.2-6.8 2.2-.3 2-7.7 2.2 1.7 2-2 2.3-4 2-4.7 2.3-3.1 2.2 2.6 2-2.5 2.3-5.3 2-.7 2.3-8.9 2.2-3.5 2-19 2.1 4.2 2.1-4.8 2.2.7 2.2-2.5 2.1-6.7 2.2 3.1 2.1 1.2 2.2-7.1 2.2 5 2.1-12.6 2.2-9.7 2-10.9 2.3 4.6 2-6.9 2.3 4.1 2-12.8 2.3.7 2.2 8.8 2-19.6 2.3 2.5 2 11 2.3-26 2.2 2 2-25.7 2.1 2.3 2.2 6.8 2.1 7.2 2.2-20.3 2.1 8 2.2 4 2.2-21.4 2.1 7.5 2.2 12.3 2.1-25.4 2.2-.5 2-24 2.2 12.5 2.1 13.4 2.2 16.2 2.1-14 2.2 15.9 2.2-4.7 2.1-8.4 2.2 6.2 2.1 13.3 2.2-10.4 2.2-1.2 2-26.3 2.2 6 2 4.5L285 97l2-7.6 2.3 16.2 2.2 1.9 2-12.2 2.3 9 2 8.2 2.3-9.6 2.2-11.6 2-18.5 2.2 6.1 2.1 8.4 2.2 5.7 2.1 9 2.2-5.6 2.2 10.5 2.1-5.6 2.2-1.2 2.1 17.2 2.2-15 2.2.4 2-33.5 2.2 25.4 2-8.5 2.3 9.6 2.1-1.5 2.2 2.8 2.2 16.2 2-12 2.3-1.5 2.1 31.3 2.2-17.1 2.2 7 2-27.5L358 108l2.2-3.5 2.1 15 2.2-5.2 2.2 4.7 2.1 15.8 2.2-22.2 2.2 11.8 2 22.4 2.3-20 2.1 4.7 2-21 2.2 9.5 2.1 4 2.1 20 2.1-18.3 2.2 12.8 2.2 3.1 2.1-18.3 2.2 2.7 2.1 16.5 2.2-15 2.2-1.1 2-22.7 2.2-35.2 2.2-2.7 2.2 20 2 6.5 2.3 22.4 2.1.5 2.2-7.3 2.2 9.2 2 9.7 2.3-6.8 2.2 10.4 2-25.6 2.1 16.2 2.1 3.5 2.2 8.7 2.1 8.4 2.2 3.7 2.2 3.4 2.1-2 2.2.2 2.1 10.5 2.2-8.2 2.2 6.3 2-15.6 2.2 12 2.1-5.6 2.2 8 2.1 2.8 2.2-3.7 2.2 9.8 2.1-4.7 2.2-6 2.1 19.2 2.2.9 2.2 15.1 2-2.6 2.2 25.8 2 2.9 2.3 8.2 2 .4 2.3 1.7 2.2 10.4 2-2.1 2.3 3.6 2 11.4 2.3-6.3 2.2 2.4 2-.2 2.2 3.7 2.1 3.6 2.2 15.9 2.1-.8 2.2 6 2.2 6.7 2.1 4 2.2 4.9 2.1 3.6 2.2-.6 2.2 4 2-.8 2.2 5.4 2 3 2.3 3.2 2 2 2.3 3.7 2.2-2 2 1 2.3 1.2 2 1.4 2.3.6 2.2 1.1 2 .2 2.1.6 2.1.4 2.2.6 2.1.8 2.2.3 2.2.3 2.1.3 2.2.2 2.2.8" clip-path="url(#clip-stackoverflow)" />
        <g fill="light-dark(var(--black), var(--bright_white))" font-size="0.75rem">
            <text x="30" y="173" text-anchor="middle" transform="rotate(-90 30 173)">Questions per Month</text>
            <g text-anchor="end">
                <text x="101" y="324">0</text>
                <text x="101" y="282">50,000</text>
                <text x="101" y="240">100,000</text>
                <text x="101" y="198">150,000</text>
                <text x="101" y="156">200,000</text>
                <text x="101" y="114">250,000</text>
                <text x="101" y="72">300,000</text>
                <text x="101" y="31">350,000</text>
            </g>
            <g text-anchor="end">
                <text x="129.5" y="327" transform="rotate(-45 129.5 327)">2009</text>
                <text x="155.5" y="327" transform="rotate(-45 155.5 327)">2010</text>
                <text x="181.5" y="327" transform="rotate(-45 181.5 327)">2011</text>
                <text x="206.5" y="327" transform="rotate(-45 206.5 327)">2012</text>
                <text x="232.5" y="327" transform="rotate(-45 232.5 327)">2013</text>
                <text x="258.5" y="327" transform="rotate(-45 258.5 327)">2014</text>
                <text x="284.5" y="327" transform="rotate(-45 284.5 327)">2015</text>
                <text x="309.5" y="327" transform="rotate(-45 309.5 327)">2016</text>
                <text x="335.5" y="327" transform="rotate(-45 335.5 327)">2017</text>
                <text x="361.5" y="327" transform="rotate(-45 361.5 327)">2018</text>
                <text x="387.5" y="327" transform="rotate(-45 387.5 327)">2019</text>
                <text x="413.5" y="327" transform="rotate(-45 413.5 327)">2020</text>
                <text x="438.5" y="327" transform="rotate(-45 438.5 327)">2021</text>
                <text x="464.5" y="327" transform="rotate(-45 464.5 327)">2022</text>
                <text x="490.5" y="327" transform="rotate(-45 490.5 327)">2023</text>
                <text x="516.5" y="327" transform="rotate(-45 516.5 327)">2024</text>
                <text x="542.5" y="327" transform="rotate(-45 542.5 327)">2025</text>
                <text x="567.5" y="327" transform="rotate(-45 567.5 327)">2026</text>
            </g>
        </g>
    </svg>
    <figcaption>Stack Overflow questions per-month from the site's launch in July 2008 to November 2026. <cite>Data <a href="https://data.stackexchange.com/stackoverflow/query/1882532/questions-per-month">from Stack Exchange Data Explorer</a></cite>.</figcaption>
</figure>

The drop from the end of 2022 is dramatic, and this isn't isolated. The majority of forums are long dead, and the monoliths which have replaced them aren't looking too hot either. Reddit is deep into profit extraction over product improvement and restricting content behind login. This gating of content isn't helped by age verification requirements. With the requirement to have an account and the inability to get an account, discussion is inaccessible for many younger people or those not willing to give up their privacy and personal details.

## The Course Market

As for the more formal and structured material, that isn't performing too well either. I spoke to a number of course creators directly, and they told me how dire things are. Over the course of the past few years, sales have changed from being enough to be financially viable to being non-sustainable or even non-existent. Course sales naturally slow as time goes on. The people interested in buying them have bought them, there isn't as much advertising as at launch, the content drifts out of vogue, and other factors combine to taper off sales. However, this is more drastic than is typical.

Of the course authors I spoke to, some provided me direct data:[^1]

[^1]: Unfortunately, it is hard to present the drop in sales. There are natural fluctuations over previous periods, and the natural slight drop-off somewhat masks sales slumps, but speaking with course authors. the financials are poor.

<figure class="shorter">
    <svg role="img" fill="none" stroke-linecap="square" viewBox="11 12 592 313" aria-labelledby="developer-education-status-course-sales-title">
        <title id="developer-education-status-course-sales-title">A line graph of course sales during Black Friday from 2021 to 2026, with each course indexed to 100% in its first year of data. Every Layout rises to about 170% in 2022 before declining to roughly 65% in 2025 and recovering to just under 100% in 2026. CSS for JS Devs declines from 100% in 2022 to about 5% in 2026. Complete CSS declines from 100% in 2024 to about 35% in 2026.</title>
        <path stroke="var(--grey)" stroke-linecap="butt" d="M56.5 53.5v245m105-245v245m105-245v245m105-245v245m105-245v245m105-245v245 M56.5 298.5h525 M56.5 237.5h525m-525-62h525m-525-61h525m-525-61h525"/>
        <clipPath id="clip-courses">
            <path d="M56.6 53.4h524.9v245h-525z"/>
        </clipPath>
        <path stroke="var(--blue)" stroke-linecap="butt" stroke-width="2" d="m56.6 176 105-82.2 105 45 104.9 16 105 63.2 105-36.2" clip-path="url(#clip-courses)"/>
        <path stroke="var(--red)" stroke-dasharray="8 6" stroke-linecap="butt" stroke-width="2" d="m161.5 176 105 38 105 46.4 105 10.2 105 22.4" clip-path="url(#clip-courses)"/>
        <path stroke="light-dark(var(--green), var(--yellow))" stroke-dasharray="2 3" stroke-linecap="butt" stroke-width="2" d="m371.5 176 105 24.4 105 56.9" clip-path="url(#clip-courses)"/>
        <g fill="light-dark(var(--black), var(--bright_white))" font-size="0.75rem">
            <g text-anchor="end">
                <text x="50" y="58">200%</text>
                <text x="50" y="119">150%</text>
                <text x="50" y="180">100%</text>
                <text x="50" y="242">50%</text>
                <text x="50" y="303">0%</text>
            </g>
            <g text-anchor="middle">
                <text x="56.5" y="315">2021</text>
                <text x="161.5" y="315">2022</text>
                <text x="266.5" y="315">2023</text>
                <text x="371.5" y="315">2024</text>
                <text x="476.5" y="315">2025</text>
                <text x="581.5" y="315">2026</text>
            </g>
            <text x="131" y="30">Every Layout</text>
            <text x="266" y="30">CSS for JS Devs</text>
            <text x="402" y="30">Complete CSS</text>
        </g>
		<path stroke="var(--blue)" stroke-linecap="butt" stroke-width="4" d="M110.5 26h12"/>
		<path stroke="var(--red)" stroke-dasharray="13 9" stroke-linecap="butt" stroke-width="4" d="M222.5 26h35"/>
		<path stroke="light-dark(var(--green), var(--yellow))" stroke-dasharray="4 5" stroke-linecap="butt" stroke-width="4" d="M380.5 26h13"/>
	</svg>
    <figcaption>Course sales during Black Friday over time, indexed to the first year for which I received data. Shown are: <a href="https://every-layout.dev">Every Layout</a>, <a href="https://css-for-js.dev">CSS for JavaScript Developers</a>, and <a href="https://piccalil.li/complete-css/">Complete CSS</a>.</figcaption>
</figure>

The above graph is only relative and doesn't indicate that the sales on release from which the figures decline are also much lower than they were pre-AI. I can't provide figures for this, unfortunately, as most course creators understandably don't want to disclose exact financials, and other creators don't have comparable courses from the pre-AI era.

## Shrinking Reach

Some of the dip in course sales may be down to the damage to means of advertising and communication. Twitter was acquired by Elon Musk, rebranded to X, and quickly [became a horrid cesspool](<https://en.wikipedia.org/wiki/Criticism_of_X_(social_network)#Criticisms_and_controversies_since_acquisition_by_Elon_Musk>) of hate material, non-consensual sexual images (including child sexual abuse material (CSAM)), and deliberate algorithmic manipulation. Followings that were, in some cases, built for over a decade and which were invaluable for advertising had to be abandoned. Many of the independent publications and sources which once could support the creation of courses and through which courses could be advertised have shut down or scaled back operations.

[Kevin Powell](https://kevinpowell.co), by far the biggest CSS YouTuber, has been publishing videos for over a decade. In recent years, however, his channel has been on a slow decline. His videos have not become worse, and CSS has recently seen some of the most exciting and fast-paced development ever which has driven great interest in the language, yet his channel declines. There has not been some much larger, more successful channel that has taken his viewer base. The number of viewers has just harshly declined.

<figure class="shorter">
    <svg role="img" fill="none" stroke-linecap="square" viewBox="13 14 576 344" aria-labelledby="developer-education-status-youtube-views-title">
      <title id="developer-education-status-youtube-views-title">A graph of engaged views of long-form videos on Kevin Powell's YouTube channel from late 2020 to mid-December, 2026. Views start around 15,000, spike above 110,000 in early 2021, fluctuate mostly between 30,000 and 80,000 through 2024, then decline to around 10,000 by the end of 2026.</title>
      <path stroke="var(--grey)" stroke-linecap="butt" d="M116.5 26.5v305m78-305v305m79-305v305m78-305v305m79-305v305m78-305v305 M104.5 331.5h477 M104.5 270.5h477m-477-61h477m-477-61h477m-477-61h477m-477-61h477"/>
      <clipPath id="clip-youtube">
        <path d="M104.6 26h476.9v305.5h-477z"/>
      </clipPath>
      <path stroke="var(--blue)" stroke-linecap="butt" stroke-width="2" d="m104.6 302.3.2-.9.2-1.2.2 1 .2-10.5.2 4.5.2-.5.3.9.2-1.7.2 2.4.2-.3.2-8 .2 6.6.2 5.2.3 1.8.2-1.5.2-2.4.2 1 .2-3.5.2 5.2.3 4.5.2.7.2-2.1.2-1.2.2.6.2-8 .2 4.4.3 4.8.2 1.8.2-3.3.2-.8.2 1 .2-9.7.2 5.7.3-2.6.2 4.6.2-.1.2-1.2.2 2.4.2-9 .3 3.6.2 5.2.2 1.6.2-2 .2-1.2.2 2 .2-10.6.3 9.2.2 4.5.2.9.2-2.4.2-3.6.2 1.9.2-10.5.3 10.7h.2l.2-4.3.2-.8.2-2 .2-10.2.3 6.9.2-11.3.2 12.7.2 4.7.2-.2.2-1.4.2 2 .3-8.5.2 6.4.2-3 .2 3.6.2-.5.2-1.3.2-12.8.3 7.1.2-6 .2-7.8.2 14.3.2-.3.2-.3.3 3.1.2-12.5.2 8.5.2-8 .2 12.1.2.4.2-.7.3 1.5.2-15.4.2 6.6.2-17.6.2 12.1.2-.5.2.4.3 4 .2-14.1.2 6.6.2-9.6.2 8.9.2 2.7.3-5.5.2-.9.2 6 .2-.4.2 9.5.2 2.6.2-1.2.3-2.8.2-13.9.2 6.4.2-9.3.2 7.2.2.8.2-1.3h.3l.2-49.4.2-20.4.2-25 .2 16.1.2-5 .3-11.2.2-3 .2.9.2-14.9.2 26.8.2 7.6.2 21.5.3 8.6.2-2.8.2-15.5.2 11.6.2-19.5.2 14.4.2 5.5.3 8.3.2-3 .2-27 .2 25.8.2-19 .2 32.6.3 14.3.2 1.5.2 1 .2-11.3.2 17.2.2 7.6.2-80.5.3-23 .2-72.4.2-27 .2-14.7.2 13.6.2 61 .2 54.7.3 13.4.2 7.3.2 16.2.2 11.6.2-22.9.2-18.1.3 35.8.2 11.5.2-3.6.2 4 .2-9.2.2 13 .2-27.2.3 36 .2 12 .2-1.3.2.6.2 3.6.2-29 .2 16 .3-31.5.2 17.5.2 1.5.2 4.2.2-25 .2 13.9.3-29.1.2 19.3.2 6.8.2 1 .2-.8.2-21.1.2 10.5.3-9.2.2 9.6.2 5.6.2-2.9.2 7.4.2-16 .2 9.8.3-33 .2 25.2.2 16 .2-18 .2-8.8.2-29.8.3 13.7.2-21.4.2 17.8.2 27.3.2 6.2.2 6.7.2-32 .3 25.2.2-45.7.2 29.6.2 5.9.2-.2.2 7.3.2-28.5.3 27.8.2-12.2.2 10 .2 10.1.2 4.4.2 4.6.3-30.1.2 24.6.2 15.1.2 10.9.2 9.3.2-.2.2-4.8.3-13.9.2 13.6.2-9.8.2-3.7.2 12 .2-2.1.2 1.2.3-14.8.2 6.6.2-36.5.2 17.9.2 9 .2-4.6.3-3 .2-14.1.2 13 .2-42.6.2 22.3.2 13 .2-22.2.3-28.2.2-66.6.2-1.2.2-9.9.2 58.7.2 28.4.2 16.3.3 5.7.2 4.2.2 5 .2-17 .2 26 .2 17 .3-1.5.2 3.5.2-32.8.2 21 .2-2.7.2 20.4.2 11.8.3-6.6.2-7.3.2-25.8.2 8.5.2 6.8.2 18 .2 12 .3-4.6.2-1 .2-23.1.2 15.5.2-16.1.2.4.3 23.4.2.5.2-3.2.2-23.9.2 9.8.2-23.6.2 23.5.3 9.2.2-1.2.2-2.5.2-17 .2 13.9.2-20.6.2 18.7.3 10.7.2 1 .2-3.6.2-53.5.2 28.9.2-28.7.3 41.1.2 13.7.2-6 .2-7.7.2-35.5.2 27.3.2-31.5.3 32 .2 11.5.2 3.1.2-3.3.2-32.6.2 24.5.2-6.8.3 21.3.2 3.7.2 3.2.2-5.7.2-29.8.2 16.2.3-14 .2 20.7.2 7.3.2-3.8.2-9.6.2-30.7.2 23.5.3-31.7.2 27.5.2 14.2.2-4.3.2-2.3.2-28.4.2 16.7.3-47.1.2 36.7.2 10.5.2-2 .2-2.7.2-18.4.3 13.4.2-4 .2 11.5.2 15.3.2 4 .2 5 .2-22.8.3 7 .2-4.2.2 24.7.2 1 .2 2 .2-3 .2-3.6.3-10.7.2 2.5.2 21.9.2 10.4.2-4.5.2-8 .3-33.5.2 17.9.2-48.9.2 27.2.2 20.4.2-3.2.2 1.1.3-61.8.2 31 .2-21 .2 14.7.2-17.7.2 3.5.3 4.6.2-47.3.2 28.3.2-36.2.2 37.2.2 29.4.2 7.3.3-8.1.2-30.5.2 28.6.2-42.1.2 11.6.2 22.2.2-4 .3.8.2-24.9.2 12.6.2-35 .2 32.7.2 16.5.3 1.1.2 7 .2-7.9.2 14.6.2-24 .2 9.1.2 22.3.3-1.3.2-.3.2-39 .2-7.2.2 3.2.2 20.1.2-3.5.3 8.7.2-9.4.2-87.2.2 41.1.2 1.1.2 23.5.3-12.2.2 3.6.2-18.2.2 18.7.2 43.8.2-33.7.2 44 .3 1.7.2-1.4.2-15.7.2-14 .2 1.6.2-22.7.2 29.3.3 4.3.2-6.4.2 6 .2-24.7.2 8.7.2-22 .3 31.4.2 1.3.2-7.3.2 5.5.2-22.4.2 8.3.2-21.4.3 31.6.2 25.6.2-4.7.2 9 .2-47.8.2 33 .2-29.6.3 31.5.2 9 .2 1 .2-2.4.2-17.9.2 17 .3-18.7.2-13.4.2 12.2.2 1.5.2-5.4.2-1.6.2 28.2.3-29.5.2 27 .2 14.4.2 5.5.2-9 .2-32.6.2 20.5.3-24 .2 27.6.2 11.4.2 5.3.2-5.6.2-46.1.3 33 .2-23.3.2 21.6.2 21.9.2-10.9.2-1 .2-20.6.3 19.1.2-16 .2 27.6.2 6 .2-11 .2-5 .2.4.3-39.5.2-3.1.2 33.8.2 11.6.2-.1.2-5.7.3-30 .2 12.7.2-30.5.2 33.2.2 16.2.2 2.5.2-3.3.3-40.7.2 15.3.2-43.1.2 34 .2 29.2.2 8.8.2-3.7.3-49.4.2 36.7.2-10.8.2 32 .2 14.2.2-2.7.3-4 .2-29.1.2 30.6.2-18.2.2 26.5.2 10.4.2-4.4.3-11.2.2-33.9.2 20 .2-31.2.2 22.2.2 9.8h.2l.3-23 .2-20.3.2 22.5.2-52.6.2 27.4.2 22.8.3-3.9.2-4.1.2-16.3.2 12.5.2-5.3.2 23.7.2 20.8.3-5.4.2-1.6.2-25.5.2 21.2.2-24.2.2 18 .2 25 .3 1 .2-10.6.2-14.1.2 13 .2-19.9.2 27 .3 12 .2-1.8.2-12.8.2-23.6.2 13.8.2-11.8.2 20.3.3 17.9.2-7.7.2-5.1.2-12.2.2 20 .2-24.5.2 13.4.3 12.6.2.8.2 2.6.2-51.1.2 30.7.2-51 .3 29.9.2 28.3.2 7.5.2-5.5.2-26.6.2 23.6.2-30.6.3 30.3.2 16 .2 2 .2-5.8.2-43.4.2 24.4.2-29.6.3 38.6.2 14.6.2-1.6.2-20.1.2-19.5.2 16.3.3-26.5.2 20.6.2 17.6.2-4.4.2-2.2.2-28.4.2 12.4.3.8.2 15.4.2 1.5.2 2.4.2-12.7.2-47.3.2-6.4.3-32.6.2 19.7.2 26.8.2-3.5.2 13.3.2 3.6.3-2.6.2-1.9.2 17.9.2 13.3.2 2.1.2-11.6.2-24.6.3 10 .2-14.8.2 30.7.2 6.9.2-4.6.2-2.5.2-16.3.3 9.7.2-27.7.2 26.3.2 5 .2-1.3.2.6.3 7.5.2 2 .2-9.5.2-.4.2 27.9.2 5.6.2-3.4.3-4.8.2 8 .2-22.3.2 9.3.2 7 .2-16.1.2 1.2.3 3.2.2 17.3.2-21.7.2 23 .2 13.9.2-.2.3-9.2.2-13 .2 9.8.2-25.9.2 26.5.2 8.5.2-2.2.3-7.7.2-7.3.2 10.1.2-31.2.2 22.3.2 17.5.2-6.7.3-9.2.2-45.2.2 28 .2-65.5.2 43.3.2 17.9.3-1 .2-1.1.2-56.8.2 38 .2-55.5.2 43.5.2 19 .3 4.7.2-1.7.2-39.8.2 28.7.2-31.1.2 39 .2 12.6.3-13.8.2-1.4.2-51 .2 43.4.2-8 .2 34.9.3 14.7.2-3 .2-3.5.2-42.5.2 31.3.2-32.8.2 36.1.3 13.6.2-2.5.2-5.3.2-48.7.2 33.6.2-50.2.2 53 .3 18 .2-3.9.2-12.7.2-2.5.2 19.3.2-68.3.3 37.3.2 19.8.2-4 .2-2.6.2-44.3.2 24.5.2-25.6.3 22.5.2 19.9.2-6.3.2-4.3.2-36 .2 27.7.2-36 .3 34.9.2 15 .2 2.1.2.7.2-87.3.2 53.8.3-26.4.2 44.6.2 9.3.2-7.3.2 5.3.2-32.6.2 20.7.3-14.5.2 32.8.2-2.3.2 2 .2 5.5.2-9 .3 10 .2-17.4.2 33.2.2 7.4.2-2.5.2-4 .2-28.3.3 16 .2-58.4.2 41.4.2 23 .2 5 .2.2.2-43.9.3 32.8.2-6.6.2 33 .2 13 .2-3 .2-.7.3-30 .2 22.3.2-48.2.2 36 .2 17.3.2 2.1.2-8.2.3-39 .2 36 .2-61 .2 55 .2 30.4.2-1.6.2-12.8.3-66.7.2 30.2.2-45.9.2 45.5.2 34.3.2-17.5.3-6.7.2-19.8.2 16 .2-27 .2 35.9.2 18.2.2-1.3.3-5.9.2-33.3.2 20.4.2-8 .2 23.3.2 10.7.2-1.2.3-5.5.2-39.2.2 29.3.2-19.6.2 24.7.2 13.9.3-2 .2-4.8.2-23.5.2 17 .2-43.8.2 37.7.2 17.1.3-12 .2-6.8.2-32.7.2 24 .2-22.2.2 17.4.2 9.9.3-4.9.2 7.5.2-64.8.2 34.2.2-3.3.2 29.7.3 10.9h.2l.2-10.3.2-17 .2 16.8.2-46.7.2 20.1.3 36.9.2-1.5.2-13 .2-43.8.2 29.4.2-31.4.2 33.8.3 20 .2 13.3.2-1.7.2-40.2.2 28.2.2-22 .3 23.2.2 15.4.2-3.7.2-5.3.2-47.1.2 35 .2-34 .3 37.5.2 16.9.2 1.3.2-7.7.2-45.2.2 20 .2-22.7.3 31.9.2 16 .2-.1.2-10 .2-19.7.2 17.6.3-29.5.2 31.4.2 11.3.2-2.5.2-10.3.2-28.2.2 26.9.3-14.7.2 34.6.2 4.5.2.9.2-4.2.2-27.8.2 22.4.3-37.4.2 36.3.2 18 .2-1 .2-4.5.2-30.6.3 18.3.2-84.4.2 67.8.2 17.3.2 4.5.2-1.6.2-28.5.3 27 .2-41.7.2 39.5.2 16.8.2-5 .2-6.8.2-51.3.3 35 .2-30.4.2 33 .2 19 .2 5.8.2-5.3.3-79.4.2 34.7.2-34.7.2 50.7.2 26.1.2 1.6.2-8 .3-35.2.2 29.9.2-80.2.2 67.3.2 24.7.2 5.4.2-7.3.3-48.4.2 36.4.2-18.2.2 22.6.2 16 .2-.3.3-5 .2-44.7.2 28.9.2-55.5.2 54.6.2 16.8.2 3.2.3-9.9.2-29 .2 26.8.2-31.9.2 39.2.2 14 .2-4.7.3-4.8.2-65.3.2 37.5.2-69.5.2 65.4.2 24.3.3.1.2-4.3.2-37.7.2 25.1.2-13.6.2 31.6.2 15.8.3-.8.2-7 .2-45.1.2 27.9.2-5.7.2 27 .2 12 .3-3.3.2-8 .2-40.2.2 29.2.2-19.6.2 27.7.3 12 .2-4.8.2-4 .2-30.3.2 15.8.2-.6.2 13.9.3 13.6.2-.6.2-11 .2-16.9.2 13.6.2-16.2.2 21.7.3 9.2.2-3.1.2-9.5.2-41.2.2 27.5.2-12 .3 22.1.2 12.3.2 1 .2-9.2.2-22.5.2 18.7.2 6.1.3-24.4.2 26.9.2 2 .2-5.1.2-48.7.2 21 .2-8.3.3 29.9.2 16.5.2-2.1.2-7.4.2-22 .2 15.3.3-40.9.2 35.2.2 17.2.2-10.1.2-3.1.2-26.7.2 25 .3-10.4.2 21.4.2 11.2.2-2.4.2-4.4.2-27.8.2 22.6.3-33.1.2 33.5.2 12.7.2-2.7.2-7.3.2-18 .3 13.7.2-33.8.2-12.4.2 41 .2 4.5.2-4 .2-16.2.3 16.2.2-8 .2 21.9.2 8.2.2 1.8.2-7.3.2-23.2.3 12 .2-46.4.2 31 .2 30.4.2-6 .2-7.8.3-25.9.2 12.5.2-28.3.2 35.5.2 8.6.2 1.4.2-9.8.3-17.5.2 21 .2-40.3.2-16 .2 46 .2 1.8.2-5.2.3-17.1.2 19.5.2-34.5.2 24.8.2 21.8.2 2.8.3-5.7.2-17.4.2 15.3.2-69.4.2 56.2.2 13.2.2-12.1.3 3.6.2-41.9.2 26.9.2-40 .2 44.3.2 16.4.2-2 .3-7.2.2-97.3.2 59 .2-18.7.2 45.2.2 18.4.3-2.2.2-4.3.2-46.7.2 33.2.2-80.5.2 65.3.2.1.3 15 .2 9.4.2-67.2.2 40.6.2-98.6.2 85 .2 14.5.3 12.9.2-2.8.2-20.7.2 33.1.2-106.8.2 77.8.3 20.5.2 2.9.2-11.3.2-34.3.2 33.6.2-49 .2 40.7.3 22.3.2-12.8.2-5 .2-44.2.2 45.7.2-27.4.3 41.5.2 10.8.2 5.4.2-4.7.2-52.8.2 39.6.2-7 .3 27.1.2 9.7.2-4 .2-4.8.2-53 .2 35.1.2-79 .3 64.9.2 20.7.2-2 .2-8 .2-30.3.2 27.5.3-56.4.2 24.9.2 34.9.2 17.6.2 3.2.2-39.4.2 11.5.3-54.4.2 58.9.2 20.2.2 14.1.2-11.2.2-46.7.2 21.5.3 14 .2-29.8.2 28.7.2 11.8.2-4.6.2-43.4.3 30.1.2-42 .2 35.6.2 8.9.2.9.2-6.6.2-52.4.3 37 .2-14.7.2 11.3.2 18.5.2-4.5.2 5.2.2-35.9.3 24.3.2-31.8.2 40.5.2 15.1.2 1 .2-6.4.3-26.3.2 22.8.2-32.2.2 11 .2 20.9.2 3.6.2-7 .3-19.2.2 10.4.2-15 .2 35 .2 9 .2.3.2-1.5.3-25 .2 18.8.2 3.8.2 9.1.2 3.9.2-3.5.3-1.6.2-31.6.2 15.7.2-24 .2 16 .2 28.9.2 2.3.3-2.4.2-37.6.2 25.4.2-19.6.2 25.5.2 13.7.2.5.3-9 .2-29 .2 18.7.2-2.3.2 16.1.2 11 .3-.2.2-6.3.2-28 .2 13.4.2-22 .2 33.5.2 13.7.3-1.2.2-6.8.2-31.4.2 18.8.2-12.5.2 28.3.2 12.5.3-.3.2-10.9.2-34 .2 14.7.2-11.1.2 22 .3 11.6.2 4.2.2-5.5.2-41 .2 18.4.2-27.4.2 30.3.3 13.7.2-1.7.2-5.8.2-11 .2 8.4.2-28.9.2 27.8.3 16.7.2-1.6.2-4.3.2-22.2.2 16.4.2-13.8.3 20.1.2 13.1h.2l.2-29.9.2-7.7.2 18 .2-35.6.3 37.7.2 11.9.2-6 .2-2.4.2-25.3.2 20.4.2-33 .3 24.3.2 21.1.2-1.4.2-12 .2-19 .2 17.5.3-87.4.2 41.5.2 22.2.2 10.5.2 2.8.2-112.2.2 88.3.3-21.9.2 42.9.2 23.4.2-4.5.2-7.1.2.4.2-34.5.3 20 .2 17.2.2 14.3.2.3.2-4 .2-.9.3-32.9.2 20.2.2 16.8.2 8.6.2-4.2.2-6.4.2-3 .3-3.7.2-73.4.2 53 .2 25.4.2-2.1.2-4 .2 4.1.3-20 .2 13.3.2 13.9.2 9 .2-.5.2-5.2.3-11.4.2 9.3.2-27.8.2 17.7.2 17.5.2-5.4.2-3 .3 2.7.2-22 .2 17.8.2 10.1.2 6.4.2.3.2-10.3.3-.9.2-34.5.2 21.3.2 11.2.2 5.3.2-2.1.3-4.4.2 2.7.2-36.7.2 11 .2 19.5.2 8.8.2 2 .3-6.5.2 2 .2-23 .2 18.1.2 10.3.2 7.5.2-2.4.3-8.5.2.8.2.3.2.9.2 6.1.2 4.5.3-1.2.2-6.5.2-1.7.2-26 .2 14.1.2 11.7.2 6h.3l.2-8 .2.5.2-38 .2 28.8.2 8.8.2 5.3.3 1.4.2-8.6.2.2.2-21 .2 21 .2-28 .3 22.7.2 2.6.2-25.3.2 22.4.2 4.8.2-15.4.2 16.8.3 9.7.2-.8.2-6.4.2 2.6.2-18.1.2 13 .2-10 .3 19 .2 1.8.2-3.6.2-.4.2-38 .2 21.6.3-2.3.2 17 .2-1.7.2-6 .2-15 .2.2.2 17 .3 8.1.2 6 .2-2.4.2-3 .2.7.2-14.2.2 11 .3 5.7.2 5.8.2-2 .2-5.9h.2l.2-19.9.3 14.7.2 7.2.2 5.8.2-.7.2-34.2.2 19.5.2-9.4.3 11.5.2 6.1.2 6.8.2-1.8.2-5.2.2 1 .2 1 .3 2.2.2-18.8.2 15.6.2.8.2-4.6.2 1.2.3-41.2.2 24.9.2 15.5.2 8 .2-2 .2-6.5.2.1.3-37.8.2 19.3.2 8.9.2 16.1.2-.2.2-6.2.2 1 .3-32.6.2 20.4.2 5.6.2 5.2.2 1.3.2-1.2.3 2.3.2-22 .2 2 .2 16.3.2 6.8.2-.1.2-3.9.3-1 .2-38.9.2 35.6.2 9.5.2 4.2.2-2.9.2-2.4.3 1.6.2-38.5.2 19.5.2 15.5.2 5 .2-3.2.3-5 .2 3.3.2-17.6.2 13.2.2 6 .2 6.5.2-4.2.3-5.1.2.6.2-24.1.2 18.8.2 10.4.2 5.5.3-2 .2-7.9.2-.2.2-22 .2 8.4.2-8.1.2 18 .3 1.5h.2l.2 1.6.2-32.7.2 19.9.2 15.1.2 8.7.3-1.8.2-.8.2 6.1.2 1.2.2-3.2h.2l.3 2.5h.2l.2-2.4.2 7.5.2-4.4.2-43.3.2 11 .3 21.1.2 4 .2-2.8.2-.4.2-12.2.2 11.9.2-16 .3 14 .2-3.2.2.3.2 1.5.2-18.7.2 13.4.3 8.2.2 4.2.2-1.3.2-6.1.2-.2.2-16 .2-.6.3 15.3.2 8 .2-.2.2-6.5.2 1.3.2-24.6.2 15.3.3 7 .2 7.4.2-2.5.2-5.6.2-2.2.2-25.4.3 17.3.2-3.8.2 18.8.2-1.4.2-23.2.2 13.6.2-21.4.3 19.9.2 11.7.2 3.7.2-.9.2-9.4.2 2.5.2-36.2.3 17.3.2 16 .2 7.3.2-3.6.2-4.2.2 1.8.3 4 .2 3.3.2 5 .2 3 .2-2.3.2-5.7.2 2 .3-23.2.2 13 .2 8.1.2 5.8.2 1 .2-7.1.2-1.5.3-16.8.2 12.2.2 7.3.2 5.9.2-1.5.2-5.5.3.7.2-16.7.2 11.9.2 6.5.2 6.2.2-2.9.2-4.5.3.7.2-15.4.2 10 .2 5 .2 6 .2-1.5.2-4 .3-23.8.2 4.3.2 7.5.2 8.7.2 3.1.2-1.3.3-4.8.2 1.4.2-18.5.2 14.1.2 6.9.2 7.5.2-.7.3-5.6.2-8.5.2-19.4.2 19.3.2 6.7.2 5 .2 1 .3-7 .2-.3.2-26 .2 20 .2 11 .2 8.1.3-1.6.2-3.4h.2l.2-17.6.2 14.6.2 3.2.2 5.3h.3l.2-6.6.2 2 .2-34.7.2 21.9.2-52.8.2 38 .3 8.3.2-2.3.2 1.8.2-29 .2 24.4.2-8.6.3 20.3.2-2.4.2-6.9.2 3.7.2-16.2.2 18.2.2-6.2.3 15.9.2 3.1.2-5 .2-.2.2-24.6.2 19.5.2 10 .3 5.1.2-.4.2-7.2.2.5.2-28.7.2 18.9.3 8.9.2 6.3.2-.8.2-4 .2-1 .2-44.4.2 29.9.3-17.3.2 29.3.2-5.9.2-18 .2 16 .2-22.4.2 22.3.3 9.2.2 6.3.2-.4.2-7 .2 4.5.2-20 .3 11 .2 10.9.2 4.6.2-1.2.2-5.2.2.6.2-19 .3 15.2.2 6.8.2 2.7.2-1.2.2-4.6.2-.5.2-18.4.3 7.5.2 6.9.2 3.7.2 1 .2-5.5.2.1.3-14.5.2-2 .2 18.8.2 7 .2.8.2-6.6.2 1.6.3-23.1.2 16.3.2 9.9.2 5.4.2.5.2-4.7.2-.7.3-17.3.2 12.3.2 7.3.2.5.2-.3.2-3.4.3.6.2-13.7.2 7.4.2 8.9.2 5.4.2-.6.2-4.4.3 1.5.2-12.1.2 8.1.2 5.5.2 3.4.2-1.8.2-3.6.3-1 .2-16.5.2 7.3.2 6.8.2 7.1.2-1 .3-2.8.2 1.2.2-8.6.2 5.9.2 4.5.2 3.7.2-1.5.3-4.3.2-1.5.2-7.4.2 3.2.2 2.6.2 4h.2l.3-4.8.2 1.3.2-8.5.2 6.6.2 5.7.2 4.2.3-.7.2-3.9.2-25 .2 7.7.2-8.4.2 15.6.2 9.3.3-.2.2-16.4.2 8 .2-17.9.2 13.4.2 10.5.2 4.7.3-1.2.2-2.5.2 1.6.2-30.4.2-9.6.2 15.5.3 12.7.2 8.8.2-6.3.2 1.5.2-22.7.2 4.1.2 12.6.3 10.1.2-1 .2-5.7.2 2.8.2 3.9.2 2.5.2 4 .3 3.9.2-1.7.2-3.5.2.4.2.5.2-.2.3 2.8.2 3.1.2-1.9.2-4.7.2.6.2-17.4.2 8.1.3 10.4.2 2.7.2-2.3.2-2.2.2.6.2-16.8.2 8.5.3 6.9.2 3.6.2-1 .2-2.1.2 2.8.2-18.1.3 9.8.2-19 .2 19.4.2 4.3.2-.9.2.4.2-30.8.3 21.9.2 9.2.2 4.4.2-1.7.2-15 .2 8.2.2-50.7.3 40.5.2 12.2.2 4.5.2-1 .2-9.1.2 4.5.3-10.2.2 11.3.2 6 .2 3.3.2-2.3.2-2.3.2 1.6.3-13.6.2 7.5.2 7.5.2 2.9.2-1.7.2-2.4.3 1.4.2-30.7.2 17.2.2 10.1.2 6.6.2-1.2.2-.5.3.4.2-.7.2 5 .2-1.3.2.4.2.8.2-2.6.3.7.2-11 .2-.6.2 5.6.2 5.4.2-.5.3-2.3.2-.7.2-16 .2 7.5.2-14.2.2 6.3.2 11.4.3 2.3.2 1.6.2-9.3.2 8.3.2 3.5.2 3.1.2-.7.3-22.9.2 15.7.2-14.8.2 12.9.2 3.9.2 3.8.3-.6.2-2.4.2 1.5.2-15 .2 9 .2 3.9.2 4.9.3-1.7.2-3 .2 1 .2-20.4.2 12.6.2 7 .2 4.9.3-1.4.2-3.9.2.2.2-27.8.2 8.9.2 11.5.3 7.9.2-1.7.2-1 .2 1.8.2-26 .2 9.8.2 9.6.3 6.4h.2l.2-1.4.2 2 .2-30.8.2 21.4.2-7 .3 13.4.2.9.2-.8.2 2 .2-13.6.2 11 .3 3.4.2 3.6.2 1 .2-7 .2 1.7.2-16 .2 11.1.3 6.6.2 4.5.2-.3.2-3 .2 1.6.2-16.4.2 6.7.3 10.5.2 4.2.2-2 .2-2.6.2-.7.2-11.5.3 6.6.2 5.9.2 3.3.2-.5.2-2.6.2-10.2.2 6.3.3-12 .2 1.1.2 12 .2 1.8.2-13 .2 10.3.2-23.7.3 15.2.2 3 .2 4.7h.2l.2-1.1.2 4 .3-14.9.2 10.5.2 5.3.2 4.3.2-.5.2-2.7.2 1.1.3-25.2.2 7 .2 12.9.2 4.7.2 1.2.2-2.3.2 1 .3-21.9.2 9.3.2 10.2.2 4 .2-.4.2-2.7.3.7.2-11.2.2 7 .2 5.5.2 2.5.2.6.2-5 .3.5.2-17.4.2 5 .2 8.8.2 5.7.2.2.2-2.4.3.4.2-20 .2 11.1.2 7.3.2 4.2.2-.3.3-1 .2-1.7.2-15 .2 9.7.2 6.5.2 3.9.2-1.4.3-2 .2.2.2-19h.2l.2 11 .2 7 .2 1.1.3-3.5.2 2.6.2 1.1.2.7.2 1.2.2 2.4.3-1.8.2-3.8.2 1.3.2-14.3.2 8.8.2 4.3.2 3.3.3.9.2-2.5.2-.3.2-18.1.2 5.4.2 9.6.2 4 .3-1.3.2-1.7.2 1.7.2-17 .2 7 .2 8.2.3 2.2.2-1.7.2-1.2h.2l.2-21.4.2 11 .2 6.7.3 3.4.2 1.5.2-1.9.2-.6.2-19.2.2 9.2.2 10.2.3 4 .2 1 .2-2.6.2.5.2-11.9.2 6.8.3 6.2.2 2.5.2.2.2-2.8.2.3.2-14.7.2 6.8.3 6.2.2 3.2.2.3.2-1.8h.2l.2-27.4.2 6.6.3-.3.2 13.2.2 3 .2-1.6.2 2.7.2-15.7.3 9.1.2 6.3.2 5.3h.2l.2-3 .2.1.2-36.4.3 21 .2 8.9.2 6.6.2 2.1.2-2.7.2 1 .2-20.6.3 12.7.2 8.7.2 3.5.2-1.5.2-3.8.2.8.3-25.6.2 8.8.2 13.9.2 4 .2-1.3.2-.7.2 1.8.3-14.7.2 9.3.2 4.3.2 3.3.2-.7.2-3.7.2 2.3.3-13.7.2 9.4.2 5.5.2 2.6.2.6.2-3 .3-.2.2-23.5.2 15.2.2 4.4.2 3.3.2-2.1.2-1 .3 1 .2-12.9.2 9.5.2 5.3.2 3.5.2-.7.2-1.6.3 1 .2-22.2.2 12.5.2 5.5.2 4.8.2-1.2.3-1.1.2.3.2-9.2.2 9.3.2 3.7.2 1.4h.2l.3-2.2.2-.6.2-24.9.2 11.6.2 8.3.2 5 .2.7.3-.1.2.5.2-21.7.2 13.3.2 5.3.2 3.7.3-2 .2-.3.2 1.4.2-10.9.2 8 .2 3.8.2 2.5.3-.6.2-1 .2.1.2-11.7.2 7.7.2 3.9.2 1.8.3-.3.2-2.1.2.6.2-13.8.2 9.4.2 4.8.3 2.9.2-1.2.2-1h.2l.2-.4.2-12.1.2 8.2.3 4.7.2.4.2-1 .2-1 .2-7 .2 4.4.3 3.8" clip-path="url(#clip-youtube)"/>
      <g fill="light-dark(var(--black), var(--bright_white))" font-size="0.75rem">
          <text x="30" y="179" text-anchor="middle" transform="rotate(-90 30 179)">Engaged Views</text>
          <g text-anchor="end">
              <text x="99" y="336">0</text>
              <text x="99" y="275">25,000</text>
              <text x="99" y="214">50,000</text>
              <text x="99" y="153">75,000</text>
              <text x="99" y="92">100,000</text>
              <text x="99" y="31">125,000</text>
          </g>
          <g text-anchor="middle">
              <text x="116.5" y="348">2021</text>
              <text x="194.5" y="348">2022</text>
              <text x="273.5" y="348">2023</text>
              <text x="351.5" y="348">2024</text>
              <text x="430.5" y="348">2025</text>
              <text x="508.5" y="348">2026</text>
          </g>
      </g>
    </svg>
    <figcaption>The number of <a href="https://blog.youtube/inside-youtube/engaged-views-youtube-explained/">'engaged' views</a> of long-form videos on Kevin's YouTube Channel.</figcaption>
</figure>

The decline is happening everywhere. Regardless of platform, regardless of content type, regardless of quality. Views and engagement are declining across the board. It is a similar state of affairs reported by anyone publishing on the internet. AI summaries especially are taking content and presenting it without sending people to the site with the actual information, causing [gargantuan drops in traffic](https://www.ukaop.org/hub/strategies-for-publisher-survival-as-ai-syphons-search-engine-referrals) -- especially for tutorial content. The [social contract is broken](/micros/20260521-0440).

What does seem to be holding steady is opinion and commentary content, and while it can stray to educational, it is much more broadly entertainment and does not cover technical specifics. Kevin is increasing investment into his second channel, [General Musings with Kevin Powell](https://www.youtube.com/@GeneralMusings), to address this shift in viewer behaviour. Even content of this type isn't safe, though. The decline is across publishing, and it is a lot harder to provide commentary when there is less high-quality work being published to react to and comment on.

Ignoring the financial ruin and complete disassembly of a sustainable business model, many educators are simply demotivated by everything they do being non-consensually used as training data. That, paired with the apathy of people seeing their roles as redundant in the new AI world and obsession of the industry with AI over all else, would wear anyone down.

## Loss

During the early 2010s, Peter-Paul Koch (PPK) popularised `<meta name="viewport" content="width=device-width, initial-scale=1.0">` to address some undesirable browser behaviour. A decade and a half or so later, in August 2026, I gave feedback to Manuel Matuzović on a draft of [a post about his HTML boilerplate](https://matuzo.at/blog/2026/html-boilerplate). In reference to the viewport declaration line, I noted in my feedback:

> I seem to remember `initial-scale=1` remaining relevant for cases where iOS resizes text based on device orientation. I believe I kept this in my boilerplate when I revised it a year or so ago for a reason, though I can't recall what it was.

In the finished post, Manuel notes that multiple people told him the same, and none of them recalled why it was needed. This prompted me to break out a lot of devices and do testing of my own in September, where I came to the conclusion that it wasn't necessary as a default any longer. I shared this online, and it ended up back in front of PPK, who had a look into it himself. He shortly after [published a short post explaining the history and it being no longer needed](https://quirksmode.org/quirksblog/2026/0902-initial.html), and [I published one myself](/micros/20260902-1350). These posts did the rounds: there was plenty of discussion, blog posts were penned, podcast hosts chatted, and documentation was updated. PPK then followed it up with further analysis [in December for HTMHell](https://www.htmhell.dev/adventcalendar/2026/8/). Now it is known that `initial-scale` isn't a necessary default.

Had there been no articles written and material published, this wouldn't have happened. There is no discovery -- or at least a lot less -- with AI. An agent is hardly going to notice something like this, go out of its way to research a range of details, challenge the status quo, publish meaningfully about it, and spark discussion. If we say that there are no more developer resources other than the direct documentation and specifications, then this riffing on each other's ideas will not happen.

Developer education is far from just transferring existing knowledge. It's also about generating new knowledge, and that doesn't happen when people don't even have knowledge of what they're working on and hand cognitive effort off to large language models. Documentation tells you what something does and specifications tells you what is supposed to happen, but it takes people experimenting, disagreeing, publishing their results, and a feedback loop to discover what we often need to know and the realities in reality.

## Juniors

Junior developers obviously have the most to learn, and the destruction and condemnation of future developer resources is impacting them both directly and via knock-on effects. The juniors that'd take courses to help them learn have thinned because organisations refuse to invest in anything that doesn't include the word 'intelligence', because juniors don't see the value and feel overconfident due to artificial intelligence, and because it is hard to spare money for learning resources during a cost of living crisis.

The companies at the forefront of the industry (for better or worse), which establish the very trends that the industry follows, are cutting down the number of juniors they're taking on. In [How employment is changing at Anthropic](https://www.anthropic.com/research/employment-at-anthropic), Anthropic makes a number of statements, including:

> Anthropic has been hiring for a smaller share of junior technical positions. This occurred as hours worked by AI agents relative to employees rapidly expanded. By August interactive AI agent hours outnumbered employees’ six to one.

> _[...]_ the share of junior-level employees in technical departments at Anthropic slipped from 21% to 14% since early 2025. The proportion of junior technical hires fell even faster, from 27% to 9%. Postings for juniors have fallen particularly sharply since December 2025.

Anthropic, as an AI company, obviously has much to gain from saying that their product can do the jobs of many humans, so we can take their decisions and claims with a grain of salt (however it is still significant even factoring in hyperbole).

I've said before in my contribution to the State of Devs survey, '[It is easy for an industry to be defined by the established, but there is no future without new blood.](https://2025.stateofdevs.com/en-US/declan-chidlow/)'.[^2] With no new juniors, there will be no new seniors. If we subscribe to the mantra that all white-collar workers are soon to be replaced by machines, then this will work out. No new seniors will be needed, for the machines will do it. If we decide the inverse, then the future looks rather bleak indeed. Even should the trends change, they do not reverse overnight, and there will be a lost generation of capable developers who were never given a chance.

[^2]: Speaking of the [Devographics](https://devographics.com) 'State of' surveys, even their future is uncertain. In [the conclusion for the 2026 State of JS survey](https://2026.stateofjs.com/en-US/conclusion/), Sacha Greif questions the future of the surveys and what form they'll have to take going forward, if they continue at all.

## Technical Debt

From a purely present numbers perspective, there is much to gain. In the short term, the line goes up. Fewer employees to pay, fewer employees to train, less management to manage the lesser number of employees, less documentation to produce, etc. However, technical debt increases, and in the long term things worsen. Not just the typical codebase decay to sloppy practices -- though sloppy AI use is speeding that up to a major degree -- but also in a new way: mental technical debt. Rather than the codebase slipping away from developers, your developers slip away from the codebase. Not only is familiarity lost, but [skills atrophy](https://www.sciencedirect.com/science/article/pii/S2451958826001764), and the gap between what developers know and the codebase does widens.

As the codebase decays into chaos, developers' familiarity and knowledge with the code, the systems it uses, and every other aspect of development decay too. So much of learning is reinforcing knowledge, so insulation from reinforcement means that knowledge is lost. Without working on things directly, you're insulated and abstracted away from the actual meaning and value.

At the end of the day, though, it is the same problem as everywhere with AI. If you take away the means to learn, and you take away the support from those who publish and create, then eventually there will be no new data to feed off. <abbr title="Large Language Models">LLM</abbr>s are only as good as the data they're trained on, and with no new data beyond that which they're already built upon or that which is itself AI-authored, they _will_ lack knowledge about anything new and succumb to a degree of model collapse.[^3]

[^3]: Yes, it is true that training on curated synthetic data can be advantageous, as is evidenced by [Textbooks Are All You Need](https://arxiv.org/abs/2306.11644); however, that is only _curated_ data and still doesn't solve the inherent problems of model collapse. Synthetic data alone isn't sufficient and is not a replacement for human-created work. You cannot get a bigger model to generate material for a smaller model if the bigger model itself cannot generate good output because there is nothing to train on. Working up the chain, at some point you need seed material.

## A Future

Many people consider 'learning to learn' the most valuable part of higher education. Yes, ideally at university or similar, you learn a lot directly, but fields are always changing, and a lot of people cite learning the best way to learn as one of the most valuable assets. If you can learn to learn, then you can always adapt, and where everything seems to be in flux and is changing daily, that is a valuable skill to be gained. Some courses which would previously stay close to the details are now expanding out to better equip people with the soft skills beyond the knowledge.

Otherwise, many existing courses and resources have changed their pitch and marketing to explain why they're valuable in the context of AI and how they can make you a better AI-wielding developer. Others have taken the opposite approach. [Piccalilli](https://piccalil.li), for example, have positioned themselves entirely around quality and care. The differing approaches are a necessary adaptation, but it does mean the style of course that has for so long been the status quo and which has served so many people's learning styles is no longer in vogue.

---

Things are bad out there. I don't know what the future looks like any more than you do, but I do know that things are changing, and for developer education, it seems to be for the worst. There is hope, however. There are people who take moral and ethical stances against artificial intelligence and there are people who care deeply about craft. You can build a table out of wood with power tools, or you can build one using hand tools. Neither is the more 'correct' way of doing it, and the gap between them will only expand as time progresses.

In my conversations with them, some course authors have called 2026 'the worst year in recent history', and others have called it 'the worst year in recent history (but not as bad as they expected)', so there is something reminiscent of hope in the air. We're in uncharted territory, and everything changes by the day, so what developer education looks like in coming years is unknown, but it is clear that the variation is great and uncertainty is certain. One just hopes the field survives. Things aren't looking good, though.

<small>_With thanks to [Andy Bell](https://bell.bz), [Josh W Comeau](https://www.joshwcomeau.com), and [Kevin Powell](https://kevinpowell.co) for providing data, and with further thanks to everyone else who provided details in research for this post._</small>
