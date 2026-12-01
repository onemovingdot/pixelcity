# Build on Pixel City

Plugins, Mac apps, games, bots, data mash-ups: this page says what you can use today, what isn't available yet, and how to get your project linked from the hub.

**Start by opening a [plugin / app proposal](https://github.com/onemovingdot/pixelcity/issues/new?template=plugin.yml).** A short one is fine. It lets us tell you about hooks that are coming, and stops two people building the same thing.

## What you can use today

### 1. Link to the map

The map lives at `https://pixelcity.win/bham/`. Links you can build:

| Link | What it does |
|---|---|
| `https://pixelcity.win/bham/?src=yourapp` | Opens the map and counts the visit as coming from `yourapp` (please use this so we can see what sends people) |
| `https://pixelcity.win/bham/?live=buses` | Opens straight on the live buses, at UK time now |
| Share links | The map's share button makes a link to the exact place and view; any of those work too |

Opening the map inside your own app (a web view in a Mac app, a screensaver, a kiosk) is fine for personal and community projects. Please tell us in your proposal, and keep the credit line visible.

### 2. Open data, straight from the source

These public feeds power the live layers. Use them directly with **your own** key; don't call Pixel City's servers for this data.

| Data | Source | Key | Notes |
|---|---|---|---|
| Live bus positions (SIRI-VM), timetables (GTFS / TransXChange) | [Bus Open Data Service](https://www.bus-data.dft.gov.uk/) | Free | West Midlands ~800 buses at peak |
| Metro tram delays (GTFS-RT trip updates) | [TfWM API](https://api-portal.tfwm.org.uk/) | Free | Trams are not in BODS |
| Train departures | [National Rail Darwin](https://www.nationalrail.co.uk/developers/) | Free | Live departure boards |
| Aircraft positions (ADS-B) | [adsb.lol](https://www.adsb.lol/) | None | Be gentle with polling |
| Weather | [Open-Meteo](https://open-meteo.com/) | None | |
| Roads, buildings, stops, places | [OpenStreetMap](https://www.openstreetmap.org/) via [Overpass](https://overpass-turbo.eu/) or [Geofabrik extracts](https://download.geofabrik.de/europe/united-kingdom/england/west-midlands.html) | None | ODbL: credit "© OpenStreetMap contributors" |

More West Midlands open data (roadworks, air quality, bike hire, flood warnings, heritage…) would make great layers. Propose one.

## Not available (yet)

Be upfront about these so nobody wastes a weekend:

- **No public API for the map.** There's no supported way to add layers to pixelcity.win from outside, or to read its vehicles. If you need one, say what in your proposal; the most-requested hooks get built first.
- **The map's own servers are not for other apps.** The stickers, leaderboard, multiplayer and live-relay endpoints the site uses are private, rate-limited and can change without notice. Please don't call them from your code.
- **The pixel basemap can't be reused.** Don't download tiles or screenshot the map to build something else (see [LICENSE-CONTENT.md](../LICENSE-CONTENT.md)). Draw your own pixels, or start from OpenStreetMap.
- **The traffic-model replay isn't public data.**

## Project ideas to steal

- **Menu-bar "next bus" (Mac, SwiftUI):** pick a stop, poll BODS every 30 s, show a tiny pixel bus and minutes away. Click opens the map at `?live=buses&src=menubar`.
- **City-window screensaver:** a full-screen web view of the map at night with Christmas lights, slowly panning.
- **Weather wallpaper:** a pixel skyline whose sky follows Open-Meteo for Birmingham.
- **Departure-board widget:** National Rail data drawn in a chunky pixel font for New Street, Moor Street or Snow Hill.
- **Discord / Telegram bot:** "is the 50 late?" answered from BODS, with a link back to the map.
- **Mini-games:** a junction-signal puzzle, a bus driver's shift, a canal boat race. Pitch them on the [ideas board](https://github.com/onemovingdot/pixelcity/issues/new?template=idea.yml).

## How to get linked from the hub

1. Open a proposal and say what you're building.
2. Build it in **your own** repository, with your own licence (MIT is a good default).
3. Post it in [Show and tell](https://github.com/onemovingdot/pixelcity/discussions/categories/show-and-tell) with a screenshot or short clip.
4. Good, working projects get a card on the hub page.

## Secrets

Never put API keys or tokens in issues, pull requests, screenshots or code you share. Keep them in environment variables or a git-ignored file (`.env`, `secrets/`). This repo scans every pull request for secrets. If a key leaks, rotate it at the provider first.
