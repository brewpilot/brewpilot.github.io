# Outset website

The marketing site for Outset, served by GitHub Pages at https://www.outsetapp.com. Plain HTML, CSS and JavaScript with no build step.

## Layout

| Path | What it is |
| --- | --- |
| `index.html`, `404.html` | Homepage and not-found page |
| `for/*.html` | One page per profession, served at `/for/<name>` |
| `guides/*.html` | Guides, served at `/guides/<name>` |
| `static/css/site.css`, `static/js/site.js` | Shared by every page |
| `static/css/home.css`, `static/js/home.js` | Homepage only |
| `privacy.html`, `termsgeneral.html`, `sms_policy.html`, `legal/`, `components/`, `static/custom.css`, `static/favicon/`, `static/images/brand/` | Legal pages kept from the old BrewPilot site |

The header, footer and waitlist popup are repeated in every page, so a change to one has to be made in all of them.

## Adding a guide

1. Copy a file in `guides/` and change the content, title, description, canonical URL and JSON-LD.
2. Link to it from the matching page in `for/`.
3. Add it to `sitemap.xml`.

## Email sign-ups

The forms post JSON to `WAITLIST_ENDPOINT` in `static/js/site.js`:

```json
{ "email": "a@example.com", "list": "waitlist", "source": "popup", "website": "" }
```

`list` is `waitlist` or `guides`. `source` is `popup`, `page` or `footer`. `website` is a hidden field that only bots fill in: the API returns success for those but saves nothing. Any 2xx response counts as success. The endpoint has to allow cross-origin requests from `https://www.outsetapp.com`.

## Previewing locally

Links have no `.html`, as on GitHub Pages, so use a server that handles that:

```bash
npx serve .
```
