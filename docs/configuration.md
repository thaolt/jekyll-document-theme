---
layout: chapter
title: "Configuration and front matter"
overline: "Reference"
lede: "Site keys in _config.yml control the top bar, sidebar footer and breadcrumb. Front matter on each chapter controls its place in the navigation."
nav_label: "Configuration"
nav_group: "Documentation"
nav_order: 2
---

## Site keys

Set these in `_config.yml`. Every key is optional except `title`.

| Key | Purpose |
| --- | --- |
| `title` | Site name. Used in the page title and as the brand fallback. |
| `description` | Default meta description. |
| `brand_prefix` | Text before the bold brand name, such as `Jekyll`. |
| `brand_name` | Bold brand name in the top bar. Defaults to `title`. |
| `topnote` | Short text shown in the top bar. |
| `edition` and `edition_date` | Two lines at the bottom of the chapter sidebar. |
| `footer_text` | Text in the page footer. |
| `breadcrumb_label` | Breadcrumb link text. Defaults to `Handbook`. |

## Chapter front matter

Pages without `layout: chapter` are left out of the navigation.

| Key | Purpose |
| --- | --- |
| `layout` | Use `chapter` for every page in the handbook. |
| `title` | Page heading and browser title. |
| `overline` | Optional small label above the heading. |
| `lede` | Optional summary paragraph under the heading. |
| `nav_label` | Text in the sidebar. Defaults to `title`. |
| `nav_group` | Sidebar section heading. Chapters with the same group share one heading. |
| `nav_order` | Sort order and chapter number. Lower numbers come first. |

## Example

A complete front-matter block for a chapter in the "Documentation" section:

```yaml
---
layout: chapter
title: "Configuration and front matter"
overline: "Reference"
lede: "Short summary under the heading."
nav_label: "Configuration"
nav_group: "Documentation"
nav_order: 2
---
```

## Sorting and grouping

Chapters are sorted by `nav_order`, not by file name. The sidebar groups consecutive chapters that share a `nav_group`, and each group appears where its first chapter appears in the sort. Give every chapter a unique `nav_order` so the chapter numbers and the previous and next links stay in a predictable sequence.

## Search

The search dialog opens with the `/` key or the Search button. It finds chapters by title, sidebar label and body text. Search reads the chapter pages over HTTP the first time it is opened, so it works on GitHub Pages and on `jekyll serve`, but not when the built files are opened directly from disk.
