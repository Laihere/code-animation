---
layout: base.njk
title: About
permalink: /about/
---
<article class="prose">

# About this project

I'm {{ site.author }}, a Computer Science graduate getting back into coding. This site is where
I learn animation in code: five small scenes first (a sunset, a sunrise, a night sky, a falling
star and ink-style mountains), and then animations of my own design.

Each animation is written from scratch, kept to one file, and explained line by line, so it can
be read as a short lesson as well as watched.

## Copy the code

All the code is open source under the [MIT licence]({{ site.repo }}/blob/main/LICENSE). You are
free to copy, change and share it, including in your own projects, as long as the copyright line
stays in the file. Each animation page has a **Copy code** button and a small HTML page you can
use to run it yourself.

<h2 id="how-ai-was-used">How AI was used</h2>

This site is built with **Claude**, an AI assistant made by Anthropic. Every animation says so,
because readers should know how the work was made.

| Claude helped with | My part |
|---|---|
| Ideas for each scene and how to break it into steps | Choosing the scenes and the look I want |
| Writing and explaining code, and setting up this site | Reading, running and changing the code, and deciding what's published |
| Drafting text | Reviewing and editing it |

## Privacy

This site sets no cookies, has no analytics, and loads nothing from other websites. The
animations run entirely in your browser.

## Contact

Questions or spotted a bug? Email [{{ site.email }}](mailto:{{ site.email }}). My other work is on
my [portfolio]({{ site.portfolio }}).

</article>
