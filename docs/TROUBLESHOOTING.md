# Troubleshooting

[Back to the README](../README.md)

| What you see | What to check |
| --- | --- |
| "Custom element doesn't exist" | The resource is missing or its path is wrong. Check **Settings > Dashboards > Resources**, then reload the page. If you installed through the Marketplace or HACS, check that the download finished. |
| The old version after an update | Browsers keep `/local/` files for a long time. Raise the number after `?v=` in the resource, then reload. The browser console shows the version that is running. |
| A room is missing | The area needs at least one device the card can show, and the device must be assigned to that area. If you set `layout`, add the room there too. |
| A room has the wrong drawing | Set `scene` for it. Area names are matched in English only. |
| A device is missing | It may be hidden, unavailable, or have a name that doesn't say what it is, such as a purifier that appears as a plain fan. Name it in `rooms`, with `auto: true`. |
| A room shows no temperature | The sensor is unavailable, or it isn't assigned to that area. |
| A TV is always dark | Many TVs go offline when switched off, and the card can't tell that apart from a fault. |
| Camera pictures are slow | Each one is requested in turn, because some cameras fail when asked for several at once. A camera can take a few seconds to answer. |
| A camera says "No picture" | Open the camera in Home Assistant. If it has no picture there either, the problem is the camera or its integration. |
| Importing and exporting are swapped | Add `grid_invert: true` under `energy`. |
| Solar shows a dash | The sensor is unavailable or isn't a number. |
| Nothing moves | Your device may be set to reduce motion, which the card respects. |
