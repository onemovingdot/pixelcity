# Contributing to Pixel City

Thanks for wanting to help. There are four ways in, from easiest to most involved.

## 1. Ideas and feedback (no code)

- **Idea:** [post one](https://github.com/onemovingdot/pixelcity/issues/new?template=idea.yml). One idea per post, so people can 👍 it on its own.
- **Vote:** add a 👍 reaction to ideas you want. Please don't comment "+1"; the 👍 count is what ranks the [Ideas board](https://onemovingdot.github.io/pixelcity/#ideas).
- **Problem:** [report it](https://github.com/onemovingdot/pixelcity/issues/new?template=bug.yml) with your device, browser and the link from the map's share button.
- **Questions and chat:** [Discussions](https://github.com/onemovingdot/pixelcity/discussions).

## 2. Improve the promo kit or the hub page

Everything on the hub page comes from files in this repo, so a small pull request is all it takes.

| To change… | Edit |
|---|---|
| A caption, a date, the posting order | `promo/posting-plan.md` |
| The launch posts | `promo/launch-posts.md` |
| Anything else on the page | `index.html` |

Easiest route: open the file on GitHub, click the ✏️ pencil, make the change, and choose "Propose changes". GitHub makes the fork and the pull request for you.

Rules for the promo files:
- Keep the table rows and the `**Day N – name**` caption headings in the same shape; the page reads them. The check on your pull request tells you if something no longer parses.
- **Keep it honest.** Cars are a traffic-model replay, not live traffic. Only buses, trams, trains, planes and weather are live. Don't claim features that aren't on the site yet.
- Don't add video files to git. If you've made a new clip, attach it to your pull request or link to it, and we'll add it to the Releases page.

To preview the page on your own computer, run a tiny web server in the repo folder (opening the file directly won't load the data):

```
python3 -m http.server 8000
# then open http://localhost:8000
```

## 3. Build something on top

Plugins, map layers, Mac or desktop apps, games, bots. Read [docs/build-on-it.md](docs/build-on-it.md) first, then **open a [plugin / app proposal](https://github.com/onemovingdot/pixelcity/issues/new?template=plugin.yml) before you build much**. It's the quickest way to find out what hooks exist, avoid duplicate work, and get your project linked from the hub.

When it's ready, post it in [Show and tell](https://github.com/onemovingdot/pixelcity/discussions/categories/show-and-tell).

## 4. Never commit secrets

API keys, tokens and passwords never go in this repo, in an issue, or in a pull request, not even "temporarily". Use your own free keys for the open data sources and keep them in environment variables or a git-ignored file. Every pull request is scanned for secrets automatically. If you think you've leaked a key, rotate it first, then tell us.

## Ground rules

Be kind, assume good intent, keep it about Pixel City. See the [Code of Conduct](CODE_OF_CONDUCT.md). Contributions to this repo are accepted under its licences (see [LICENSE-CONTENT.md](LICENSE-CONTENT.md)).
