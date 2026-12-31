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

Then create a dashboard, open its raw configuration editor and paste [example-dashboard.yaml](example-dashboard.yaml). Every entity in it is a placeholder, so replace each one with your own. The card looks best alone in a `panel` view.

To try it without Home Assistant, open `demo/index.html` in a browser. Add `?phase=night` or `?phase=dusk` to change the sky.

## Card options

| Option | What it does |
| --- | --- |
| `rooms` | Required. The rooms to show; see below. |
| `weather` | Weather entity for the header, the balcony and rain. |
| `all_off` | Script or scene to run from the "All off" button. It needs a second tap. |
| `history_sensor`, `history_name` | Temperature sensor for the small 24-hour chart, and its label. |
| `layout`, `layout_narrow` | Rows of room names for wide and narrow screens, such as `[[living, kitchen], [bedroom, study]]`. A room left out of the list isn't shown. |
| `phase` | Force `day`, `dusk` or `night`. By default it follows `sun.sun`. |

## Rooms

Use any of `living`, `bedroom`, `kitchen`, `study`, `entrance`, `balcony` and `bathroom`. Leave a room out to hide it, or write `bathroom: {}` to show only the drawing.

| Option | Works in | What it does |
| --- | --- | --- |
| `name` | all | Changes the label. |
| `light` | all | Button and glow. |
| `fan` | living, bedroom, study | Button and ceiling fan. |
| `ac` | living, bedroom | Button and airflow. |
| `purifier` | living, bedroom | Button and air purifier. |
| `temperature`, `humidity`, `pm25` | all but entrance | Readings in the corner. |
| `motion` | living, bedroom | Shows a person. |
| `music` | living, kitchen | Shows notes while playing. |
| `speaker` | all | Button that opens the speaker's controls. |
| `tv` | living | Lights the screen; tap it for controls. |
| `vacuum` | study | Shows the dock. The robot roams the living room while cleaning. |
| `door` | entrance | Opens and closes the door. |

`light`, `fan` and `purifier` accept anything that can be toggled, including a `switch`. Tap to toggle, or hold for details. `motion` and `music` accept a list.

## Credits

Inspired by ["Dashboard on my wall panel - made in collaboration with Claude"](https://www.reddit.com/r/homeassistant/comments/1yy52vm/dashboard_on_my_wall_panel_made_in_collaboration/) by u/spsneo in r/homeassistant. The layout, look and moving details follow that design. The drawings and code here were written separately, with Claude, and this project isn't affiliated with u/spsneo. Icons in the demo are from [Material Design Icons](https://pictogrammers.com/library/mdi/) (Apache 2.0).

## Licence

[MIT](LICENSE)
