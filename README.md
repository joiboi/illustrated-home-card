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

- **Picks a drawing from the area's name or icon.** Supported kinds are living, dining, kitchen, bedroom, study, bathroom, entrance and balcony or garden. Anything else gets a plain room. Names are matched in English.
- **Finds the devices in each area:** lights, a fan, an air purifier, climate, a TV, speakers, a robot vacuum, motion, temperature, humidity and PM2.5. A switch counts as a light or fan if its name says so.
- **Prefers devices that are working,** and picks one of each kind except lights and motion, which it combines.
- **Skips** areas with nothing to show, hidden entities and speakers that are unavailable. TVs stay, because many go offline when switched off.
- **Finds the front door** by its name if it has no area.
- **Updates itself** when you add, move or rename devices.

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
| `layout`, `layout_narrow` | Rows of room names for wide and narrow screens, such as `[[living, kitchen], [bedroom, study]]`. A room left out of the list isn't shown. |
| `phase` | Force `day`, `dusk` or `night`. By default it follows `sun.sun`. |

## Rooms

The drawings are `living`, `dining`, `bedroom`, `kitchen`, `study`, `entrance`, `balcony`, `bathroom` and `other`. A room named after a drawing uses it. For any other name, such as a second bedroom, add `scene: bedroom`. Write `bathroom: {}` to show only the drawing.

| Option | Works in | What it does |
| --- | --- | --- |
| `scene` | all | Chooses the drawing. |
| `name` | all | Changes the label. |
| `light` | all | Button and glow. A list works as one light. |
| `fan` | all | Button. The fan is drawn in living, bedroom and study. |
| `ac` | all | Button. Airflow is drawn in living and bedroom. |
| `purifier` | all | Button. The purifier is drawn in living and bedroom. |
| `temperature`, `humidity`, `pm25` | all but entrance | Readings in the corner. |
| `motion` | living, bedroom | Shows a person. |
| `music` | living, kitchen | Shows notes while playing. |
| `speaker` | all | Button that opens the speaker's controls. |
| `tv` | all | Tap for controls. The living room and bedroom draw the screen; other rooms get a button. |
| `vacuum` | all | Button. The dock is drawn in the study, and the robot roams the living room while cleaning. |
| `door` | entrance | Opens and closes the door. |

`light`, `fan` and `purifier` accept anything that can be toggled, including a `switch`. Tap to toggle, or hold for details. `motion` and `music` accept a list. If a small room has more buttons than fit, the last ones in this order are left out: light, fan, AC, purifier, vacuum, speaker, TV.

## Credits

Inspired by ["Dashboard on my wall panel - made in collaboration with Claude"](https://www.reddit.com/r/homeassistant/comments/1yy52vm/dashboard_on_my_wall_panel_made_in_collaboration/) by u/spsneo in r/homeassistant. The layout, look and moving details follow that design. The drawings and code here were written separately, with Claude, and this project isn't affiliated with u/spsneo. Icons in the demo are from [Material Design Icons](https://pictogrammers.com/library/mdi/) (Apache 2.0).

## Licence

[MIT](LICENSE)
