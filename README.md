# Illustrated Home Card

A Home Assistant dashboard card that draws your home as a doll's house. Lamps glow, fans spin, the TV lights up, the front door opens and the sky follows the sun, all from your live device states.

The original idea and design are by [u/spsneo on Reddit](https://www.reddit.com/r/homeassistant/comments/1yy52vm/dashboard_on_my_wall_panel_made_in_collaboration/).

![Day](images/day.png)
![Night](images/night.png)

It also adapts to phones ([preview](images/phone.png)). All pictures use made-up data.

## Install

**HACS:** add this repository as a custom repository of type *Dashboard*, then download it.

**By hand:**
1. Copy `illustrated-home-card.js` to `/config/www/`.
2. In **Settings > Dashboards > Resources**, add `/local/illustrated-home-card.js?v=1` as a JavaScript module. Raise the number after each update so browsers load the new file.

Then add the card to a dashboard. It looks best alone in a `panel` view:

```yaml
type: custom:illustrated-home-card
```

That's all it needs. The card draws your rooms from your Home Assistant areas and the devices in them.

To try it without Home Assistant, open `demo/index.html` in a browser. Add `?phase=night` or `?phase=dusk` to change the sky, or `?setup=auto` to see a home set up automatically.

## Automatic setup

Give your devices areas in **Settings > Areas** first. The card then:

- **Picks a drawing from the area's name or icon.** Supported kinds are living, dining, kitchen, pantry, bedroom, kids' room, guest room, study, bathroom, entrance, balcony and garden. Anything else gets a plain room. Names are matched in English.
- **Tells similar rooms apart.** Several bedrooms or living rooms each get their own colours, and bedrooms get different wall decoration.
- **Finds the devices in each area:** lights, a fan, an air purifier, climate, a TV, speakers, a robot vacuum, cameras, motion, temperature, humidity and PM2.5. A switch counts as a light or fan if its name says so.
- **Draws only what's there.** Lamps, fans, ACs, TVs, speakers, purifiers, cameras and the robot's dock appear in a room when it has that kind of device, and disappear when it doesn't.
- **Prefers devices that are working,** and picks one of each kind except lights and motion, which it combines.
- **Skips** areas with nothing to show, hidden entities and speakers that are unavailable. TVs stay, because many go offline when switched off.
- **Stacks floors.** If your areas have floors, upstairs rooms are drawn above downstairs ones.
- **Finds the front door** by its name if it has no area.
- **Updates itself** when you add, remove, move or rename devices. If you set your own `layout`, add new rooms to it.

"All off" turns off the lights, fans and climate shown on the card. Air purifiers stay on.

To correct something, keep `auto: true` and list only the changes. Use the area ID as the room name:

```yaml
type: custom:illustrated-home-card
auto: true
rooms:
  spare_room:
    scene: study          # use a different drawing
    name: Den
  bedroom:
    purifier: fan.bedroom_purifier
  garage: false           # hide this room
```

## Cameras

A room with cameras gets a camera button. In the entrance, balcony and garden you can also tap the drawing. One camera opens straight away. Several open as a grid of still pictures that load one after another and keep refreshing. Tap one for its live view. To choose the cameras yourself:

```yaml
rooms:
  garden:
    camera: [camera.driveway, camera.back_yard]
```

## Solar and battery

Add `energy` to show power at the top. Use any of these, and tap one for its history:

```yaml
energy:
  solar: sensor.solar_power
  grid: sensor.grid_power           # above zero means importing
  battery_level: sensor.battery_level
  # grid_invert: true               # if above zero means exporting
```

Solar and grid need power sensors in W or kW, not energy in kWh. With `auto`, the temperature chart makes way for these unless you set `history_sensor`.

## Manual setup

If you list `rooms` without `auto: true`, only those rooms are drawn. See [example-dashboard.yaml](example-dashboard.yaml), where every entity is a placeholder.

## Card options

| Option | What it does |
| --- | --- |
| `auto` | Find rooms and devices automatically. On unless you list `rooms`. |
| `rooms` | The rooms to show or correct; see below. |
| `weather` | Weather entity for the header, the balcony and rain. |
| `all_off` | Script or scene to run from the "All off" button, or `false` to hide it. The button needs a second tap. |
| `history_sensor`, `history_name` | Temperature sensor for the small 24-hour chart, and its label. |
| `energy` | Solar, grid and battery readings; see above. |
| `layout`, `layout_narrow` | Rows of room names for wide and narrow screens, such as `[[living, kitchen], [bedroom, study]]`. A room left out of the list isn't shown. |
| `phase` | Force `day`, `dusk` or `night`. By default it follows `sun.sun`. |

## Rooms

The drawings are `living`, `dining`, `bedroom`, `kids`, `guest`, `kitchen`, `pantry`, `study`, `entrance`, `balcony`, `garden`, `bathroom` and `other`. A room named after a drawing uses it. For any other name, such as a second bedroom, add `scene: bedroom`. Write `bathroom: {}` to show only the drawing.

| Option | Works in | What it does |
| --- | --- | --- |
| `scene` | all | Chooses the drawing. |
| `name` | all | Changes the label. |
| `style` | living, bedroom | Picks the colours: 1 to 3 for living, 1 to 4 for bedroom. |
| `camera` | all | Button for one camera or a list. |
| `light` | all | Button, lamp and glow. A list works as one light. |
| `fan` | all | Button and ceiling fan. Not drawn on the balcony, in the garden or in the entrance. |
| `ac` | all | Button, AC unit and airflow. Not drawn on the balcony or in the garden. Heating without cooling gets a button only. |
| `purifier` | all | Button and air purifier. Not drawn on the balcony or in the garden. |
| `temperature`, `humidity`, `pm25` | all but entrance | Readings in the corner. |
| `motion` | living, bedroom | Shows a person. |
| `music` | all | Shows notes above the speaker while playing. |
| `speaker` | all | Speaker, and a button for its controls. |
| `tv` | all | Screen that lights up. Tap it, or its button in smaller rooms, for controls. Not drawn on the balcony or in the garden. |
| `vacuum` | all | Button and dock. The robot roams the living room while cleaning. |
| `door` | entrance | Opens and closes the door. |

`light`, `fan` and `purifier` accept anything that can be toggled, including a `switch`. Tap to toggle, or hold for details. `motion` and `music` accept a list. If a small room has more buttons than fit, the last ones in this order are left out: light, camera, fan, AC, purifier, vacuum, speaker, TV.

## Credits

Inspired by ["Dashboard on my wall panel - made in collaboration with Claude"](https://www.reddit.com/r/homeassistant/comments/1yy52vm/dashboard_on_my_wall_panel_made_in_collaboration/) by u/spsneo in r/homeassistant. The layout, look and moving details follow that design. The drawings and code here were written separately, with Claude, and this project isn't affiliated with u/spsneo. Icons in the demo are from [Material Design Icons](https://pictogrammers.com/library/mdi/) (Apache 2.0).

## Licence

[MIT](LICENSE)
