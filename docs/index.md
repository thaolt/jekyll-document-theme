---
layout: chapter
title: "Build a chaptered docs site with Jekyll"
overline: "Overview"
lede: "A Jekyll theme for handbooks and reference guides. Chapters get a grouped sidebar, a reading column, an on-page table of contents, search and copyable code."
nav_label: "Overview"
nav_group: "Documentation"
nav_order: 1
---

## What the theme gives you

- A sticky top bar with a brand, a short note and a search button.
- A chapter sidebar grouped by section, with numbered chapters and the current page highlighted.
- A reading column with breadcrumbs, a hero, and previous and next chapter links.
- An "On this page" table of contents built from the `h2` headings of each chapter.
- Code blocks wrapped in a code box with a language label and a Copy button.
- Tables that scroll horizontally on narrow screens.
- Full-text search that opens with the `/` key.
- A mobile layout where the chapter list collapses behind a Chapters button.

## Install

Set the theme in your site's `_config.yml`. This documentation site uses `remote_theme`, which GitHub Pages fetches from this repository:

```yaml
remote_theme: thaolt/jekyll-document-theme
```

For a local gem install, use `theme: jekyll-document-theme` instead.

## Write a chapter

Each chapter is a Markdown file with `layout: chapter` and a few front-matter keys. Sections become entries in the table of contents as soon as they use `##`.

```markdown
---
layout: chapter
title: "Getting started"
nav_label: "Getting started"
nav_group: "Documentation"
nav_order: 1
---

## First section
```

## Next steps

Read the [configuration reference]({{ '/configuration.html' | relative_url }}) for every site key and front-matter field. The [components page]({{ '/components.html' | relative_url }}) shows the diagram, metric, download and mock blocks you can place in any chapter.
