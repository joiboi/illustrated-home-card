# Setup and options

[Back to the README](../README.md)

- [Automatic setup](#automatic-setup)
- [Tapping the drawings](#tapping-the-drawings)
- [Room pages](#room-pages)
- [Cameras](#cameras)
- [Solar and battery](#solar-and-battery)
- [Manual setup](#manual-setup)
- [Card options](#card-options)
- [Rooms](#rooms)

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

## Tapping the drawings

Tap a device in the picture to switch it. Hold it to open its details.

| Drawing | Tap |
| --- | --- |
| Lamp | All the room's lights on or off |
| Fan, air purifier | On or off |
| AC | Off, or back on in its last mode. Without a known last mode it uses cooling |
| TV | On or off |
| Speaker | Pause or play |
| Robot's dock | Opens its controls |
| Camera | Opens the room's cameras |

If a device can't do that, or is unavailable, its details open instead. Many TVs can't be switched on once they are off the network. The buttons work as before: light, fan and purifier buttons switch, and the others open controls.

## Room pages

Tap a room's background to open its page. It shows each light with its brightness, the AC's temperature and modes, fan and purifier speeds, TV and speaker volume, and the robot's start and dock buttons. A control appears only if the device supports it. Close the page with the back button, Escape or a tap outside it. In an entrance, balcony or garden with cameras, tap the floor or the top of the room instead, because tapping the drawing opens the cameras.

The card shows the result of a tap at once. If Home Assistant doesn't confirm it within a few seconds, the real state comes back. Lights that don't respond get the command once more.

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

If you list `rooms` without `auto: true`, only those rooms are drawn. See [example-dashboard.yaml](../example-dashboard.yaml), where every entity is a placeholder.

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
| `tv` | all | Screen that lights up. Tap it to switch it, or hold it or tap its button in smaller rooms for controls. Not drawn on the balcony or in the garden. |
| `vacuum` | all | Button and dock. The robot roams the living room while cleaning. |
| `door` | entrance | Opens and closes the door. |

`light`, `fan` and `purifier` accept anything that can be toggled, including a `switch`. Tap to toggle, or hold for details. `motion` and `music` accept a list. If a small room has more buttons than fit, the last ones in this order are left out: light, camera, fan, AC, purifier, vacuum, speaker, TV.
