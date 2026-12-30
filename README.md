# jekyll-document-theme

A Jekyll theme for chaptered technical handbooks. It provides a sticky top bar, grouped chapter navigation, a reading column with breadcrumbs and a hero, an "On this page" table of contents, copyable code boxes, styled tables, search, and previous/next chapter pagination.

## Installation

Add the theme to your site's `Gemfile`:

```ruby
gem "jekyll-document-theme", path: "path/to/jekyll-document-theme"
```

Or install the gem and set it in `_config.yml`:

```yaml
theme: jekyll-document-theme
```

## Configuration

Set these keys in your site's `_config.yml`:

| Key | Purpose |
| --- | --- |
| `title` | Site name; used in the page `<title>` and as the brand fallback |
| `description` | Default meta description |
| `brand_prefix` | Optional text before the bold brand name (for example `SDL3`) |
| `brand_name` | Bold brand name in the top bar (defaults to `title`) |
| `topnote` | Short text shown in the top bar |
| `edition`, `edition_date` | Lines shown at the bottom of the chapter sidebar |
| `footer_text` | Page footer text |
| `breadcrumb_label` | Breadcrumb link text (defaults to `Handbook`) |

## Chapters

A chapter is any page with `layout: chapter`. The theme builds the sidebar, the chapter numbers, the breadcrumb and the previous/next links from these front-matter keys:

```yaml
---
layout: chapter
title: "Portable GUI applications in C with SDL3"
overline: "Portable GUI development"   # optional eyebrow above the title
lede: "One-paragraph summary shown under the title."   # optional
nav_label: "Start here"                # sidebar label (defaults to title)
nav_group: "Foundations"               # sidebar section heading
nav_order: 1                           # sort order and chapter number
---
```

Chapters are sorted by `nav_order`. Consecutive chapters with the same `nav_group` appear under one heading, in the order they first appear. Pages without `layout: chapter` are not listed in the navigation.

Write the chapter body in Markdown or HTML. Fenced code blocks are wrapped automatically in a code box with a language label and a Copy button. Tables are wrapped in a horizontally scrollable container. Each `h2` appears in the "On this page" list, so give headings the default Kramdown IDs or any explicit `id`.

## Search

Pressing `/` or the Search button opens a dialog that searches chapter titles, labels and body text. The first search fetches each chapter listed in the sidebar and caches the text. This requires serving the site over HTTP. Opening the built files directly with `file://` leaves search matching on chapter labels only.

## Styling

The stylesheet is `assets/css/style.css`. Colors are CSS custom properties in `:root` (`--ink`, `--muted`, `--paper`, `--line`, `--accent`, and others), so you can retheme the site without editing the rules below them. The theme follows the visitor's system light/dark setting by default. The `Theme` dropdown lets visitors choose `System`, `Light`, or `Dark`, and remembers the selected preference in local storage.

The stylesheet also includes classes for diagrams, metric tiles, download panels and demo mockups (`.diagram`, `.metrics`, `.downloads`, `.screen-mock`, and others) for use in raw HTML inside chapters.
