# Design notes

[Back to the README](../README.md)

Read this before changing the card, whether by hand or with an AI tool.

- **One file, no build step.** The card is a plain custom element with inline SVG drawings. It needs no other cards, themes or helpers.
- **Rooms come from areas.** The card compares the area, device, entity and floor registries on each update, so adding, removing or moving a device changes the picture without editing anything.
- **Only draw what exists.** Furniture belongs to a room's drawing and is always there. Lamps, fans, ACs, TVs, speakers, purifiers, cameras and the robot's dock are separate pieces that show only when the room has that device.
- **Unavailable devices are skipped, except TVs.** Many TVs drop off the network when switched off, so hiding them would make them vanish every night.
- **Camera pictures load one at a time.** Asking several cameras at once made some of them fail during testing.
- **Phones get their own rows.** Large rooms with many buttons take a full row, and simpler rooms share one. Buttons are kept large enough to tap.
- **Similar rooms get different colours.** The first bedroom keeps the main colours, and later ones take the next set.
- **"All off" needs two taps** and leaves air purifiers running.

## Trying a change

Open `demo/index.html`, which runs the card with made-up devices:

| Address ending | Shows |
| --- | --- |
| none | A home with its rooms listed by hand |
| `?setup=auto` | A home set up from areas, with cameras and solar |
| `?phase=night` or `?phase=dusk` | A different sky |

Then raise `VERSION` at the top of `illustrated-home-card.js`.
