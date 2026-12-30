---
layout: chapter
title: "Components"
overline: "Reference"
lede: "Raw HTML blocks styled by the theme. Use them inside any chapter to show a flow, key numbers, a download or a screen mockup."
nav_label: "Components"
nav_group: "Documentation"
nav_order: 3
---

## Diagrams

A diagram stacks labeled layers and draws a target row below them. Write it as raw HTML in the chapter body.

<div class="diagram" role="img" aria-label="Chapters flow through the theme layouts into the generated site">
<div class="layer core"><strong>Chapter Markdown</strong><span>Front matter · body · code blocks</span></div>
<div class="stem"></div>
<div class="layer sdl"><strong>Theme layouts</strong><span>Sidebar · reading column · TOC · search</span></div>
<div class="stem"></div>
<div class="targets"><div>Pages<small>HTML</small></div><div>Search<small>JS</small></div><div>Styles<small>CSS</small></div></div>
</div>

## Metrics

Metric tiles place key numbers side by side and wrap on narrow screens.

<div class="metrics">
<div><small>Layouts</small><strong>2</strong></div>
<div><small>Includes</small><strong>6</strong></div>
<div><small>Assets</small><strong>2</strong></div>
</div>

## Download panel

A download panel highlights a single call to action, such as the source repository.

<div class="downloads">
<strong>Theme source</strong>
<p>Clone the repository, or copy the theme folders into an existing Jekyll site.</p>
<a class="primary" href="https://github.com/thaolt/jekyll-document-theme">View on GitHub</a>
</div>

## Screen mockup

A screen mockup shows a small preview of an interface, here a search form.

<div class="screen-mock">
<div class="mock-card">
<div class="mock-line"></div>
<div class="mock-input"></div>
<div class="mock-input"></div>
<div class="mock-button">Search</div>
</div>
</div>

<p class="muted">Each component is plain HTML and CSS, so a chapter needs no extra plugins or JavaScript to use them.</p>
