<div align="center">

# Illustrated Home Card

**A Home Assistant dashboard card that draws your home as a doll's house. Lamps glow, fans spin, the TV lights up, the front door opens and the sky follows the sun, all from your live devices.**

[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-dashboard%20card-41BDF5?logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![Marketplace and HACS](https://img.shields.io/badge/Marketplace%20%2F%20HACS-custom%20repository-41BDF5)](#install)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Built with Claude](https://img.shields.io/badge/built%20with-Claude-D97757?logo=anthropic&logoColor=white)](#built-with-claude)

<img src="images/day.png" alt="A doll's house of seven illustrated rooms in daylight, with a clock, weather and temperature chart above it" width="900">

<sub>Every picture here comes from the demo and shows made-up data.</sub>

</div>

The original idea and design are by [u/spsneo on Reddit](https://www.reddit.com/r/homeassistant/comments/1yy52vm/dashboard_on_my_wall_panel_made_in_collaboration/). They now publish their own card, [Picturebook Card](https://github.com/spsneo/ha-picturebook-card). See [Credits](#credits).

## What you get

| | |
|---|---|
| **Your rooms, drawn for you** | 13 drawings, from living room and kids' room to pantry and garden, picked from your Home Assistant areas |
| **Only the devices you have** | Lamps, fans, ACs, TVs, speakers, air purifiers, cameras and the robot's dock appear when a room has one |
| **Live details** | Lights glow, fans spin, the AC blows, music notes float, a person sits down when there's motion and the robot sets off to clean |
| **Controls** | Tap a drawn lamp, fan, AC, purifier, TV or speaker to switch it, or use the buttons. "All off" needs a second tap |
| **Room pages** | Tap a room's background for every light, AC temperature, fan speed and volume |
| **Sky and weather** | Day, dusk and night follow the sun, and it rains outside when your weather says so |
| **Cameras** | Tap the entrance, balcony or garden to see its cameras |
| **Solar and battery** *(optional)* | Solar, grid and battery level at the top |
| **Phones and wall panels** | Rooms rearrange to fit. Homes with several floors are stacked like the real one |

It is one JavaScript file. It needs no other cards, themes or helpers.

<table>
<tr>
<td><img src="images/night.png" alt="The same house at night, with lit rooms glowing and dark rooms dimmed" width="440"></td>
<td><img src="images/auto.png" alt="A larger home on two floors that the card set up by itself" width="440"></td>
</tr>
<tr><td align="center"><sub>Night</sub></td><td align="center"><sub>A two-floor home, set up automatically</sub></td></tr>
<tr>
<td align="center"><img src="images/phone.png" alt="The phone layout, with smaller rooms side by side" width="220"></td>
<td><img src="images/cameras.png" alt="A grid of three camera pictures" width="440"></td>
</tr>
<tr><td align="center"><sub>Phone</sub></td><td align="center"><sub>Cameras</sub></td></tr>
</table>

## How it sets itself up

```mermaid
flowchart LR
    A["Your areas and floors"] --> C["Pick a drawing<br/>for each room"]
    B["Devices in each area"] --> D["Pick what to show<br/>light, fan, AC, TV..."]
    C --> E["Arrange the rooms<br/>for the screen"]
    D --> E
    E --> F["Illustrated home"]
    G["Your corrections<br/>(optional)"] --> C
    G --> D
    H["Live states"] --> F
```

Add, remove or move a device in Home Assistant and the drawing follows. You can correct anything it gets wrong, or list every room yourself.

## Install

**Home Assistant 2026.11 or later.** You need to be an administrator, and the Marketplace asks you to connect a GitHub account.

1. Go to **Settings > Marketplace**.
2. Select **Add from link**, enter `https://github.com/joiboi/illustrated-home-card` and select **Add**. If it asks for a type, choose the dashboard one.
3. Open **Illustrated Home Card** in the list and install it.
4. If Home Assistant asks for a restart, restart it. Then reload the browser.

[![Open this repository in the Marketplace of your Home Assistant.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=joiboi&repository=illustrated-home-card&category=plugin)

**Before Home Assistant 2026.11, with HACS.** In HACS, open the menu with the three dots, select **Custom repositories**, and add the same address with the type **Dashboard**. Then download the card and reload the browser.

**By hand.** Copy `illustrated-home-card.js` to `/config/www/`. In **Settings > Dashboards**, open the menu with the three dots, select **Resources**, and add `/local/illustrated-home-card.js?v=1` as a JavaScript module. If the `www` folder is new, restart Home Assistant. To update, replace the file and raise the number after `?v=` so browsers load the new one.

## Use

1. **Give your devices areas** in **Settings > Areas**. The card builds the rooms from these.
2. **Add the card to a dashboard.** It looks best alone in a `panel` view:

   ```yaml
   type: custom:illustrated-home-card
   ```

That's all it needs. To correct a room or add solar, list only the changes:

```yaml
type: custom:illustrated-home-card
auto: true
energy:
  solar: sensor.solar_power
  grid: sensor.grid_power
  battery_level: sensor.battery_level
rooms:
  spare_room:
    scene: study          # use a different drawing
    name: Den
  garage: false           # hide this room
```

**Every option is in [docs/SETUP.md](docs/SETUP.md).** If something looks wrong, try [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md).

## Try it without Home Assistant

Download this repository and open `demo/index.html` in a browser. Add `?setup=auto` to the address for a home that sets itself up, or `?phase=night` for the night sky.

## What's in here

```
illustrated-home-card.js   the card
example-dashboard.yaml     a dashboard with every room listed by hand
demo/index.html            the card with made-up devices
docs/SETUP.md              automatic setup, cameras, solar and every option
docs/TROUBLESHOOTING.md    what you see, and what to check
docs/DESIGN.md             why it works the way it does
images/                    the pictures on this page
```

## Good to know

- Area names are matched in English. Other rooms get a plain drawing, which you can change with `scene`.
- The card has been run in two homes, installed by hand. Installing through the Marketplace or HACS hasn't been tested yet.
- Your settings stay in your Home Assistant dashboard. Remove names, addresses and entity IDs you'd rather keep private before sharing them or a screenshot.

## Built with Claude

The drawings, code and guides were made with [Claude](https://claude.com/claude-code). If you change the card with an AI tool, give it [docs/DESIGN.md](docs/DESIGN.md) first.

## Credits

Inspired by ["Dashboard on my wall panel - made in collaboration with Claude"](https://www.reddit.com/r/homeassistant/comments/1yy52vm/dashboard_on_my_wall_panel_made_in_collaboration/) by u/spsneo in r/homeassistant. The idea of a page for each room, and of showing a tap's result at once, comes from their [Picturebook Card](https://github.com/spsneo/ha-picturebook-card). The layout, look and moving details follow that design. The drawings and code here were written separately, with Claude, and this project isn't affiliated with u/spsneo. Icons in the demo are from [Material Design Icons](https://pictogrammers.com/library/mdi/) (Apache 2.0).

## License

[MIT](LICENSE)
