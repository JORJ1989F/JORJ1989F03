# What was done to make these games load faster

Produced by Jack Orville Rose Jr

Every page in this repo was loaded and timed. The slow ones were profiled, and the slowest start-up steps were rewritten. The numbered lists below say what was changed in each one. Levels, rules, sounds and pictures are meant to be the same as before.

**How it was timed.** The original page and the patched page were opened one after the other in Chrome with an empty profile, over a stand-in for GitHub Pages held to 100 Mbit a second and 30 ms, on a slow two-core computer with no graphics card. "Ready" is when the first screen is up and answers. Each figure is one visit, and two visits to the same page can differ by a tenth, so a small change either way means nothing. That computer cannot show what is gained from more processor cores or from a graphics driver that builds shaders side by side.

**Later visits.** What a game has downloaded is kept on the computer, so it starts without asking the site for each file again, and it also starts without a connection. A new publish clears it.

**If you build a game again** from its source folder, run `node speed/repatch.mjs ../JORJ1989F03/games/the-game` from the JORJ1989F10 repo afterwards. It puts the three.js patches back.

| Game | Ready before | Ready now | Changes |
|---|---:|---:|---:|
| ! platformer: 62 styles | 0.4 s | 0.4 s | 5 |
| Amberdeep | 2.8 s | 2.6 s | 11 |
| Clay Studio | 3.0 s | 1.7 s | 5 |
| Ember Sky | 5.8 s | 5.1 s | 13 |
| Farm | 1.6 s | 1.2 s | 9 |
| Harbor Battery | 5.8 s | 5.6 s | 11 |
| Icebreaker Drift | 5.0 s | 4.3 s | 11 |
| Ironbeam Rescue | 4.1 s | 3.4 s | 12 |
| Jingle Jungle Jam | 1.4 s | 1.1 s | 6 |
| Lantern Run | 0.2 s | 0.2 s | 3 |
| Liberty ’95 | 0.5 s | 0.3 s | 5 |
| Millrace | 8.5 s | 8.9 s | 11 |
| Nobody’s Purrfect | 0.2 s | 0.2 s | 2 |
| OneShotE | 2.6 s | 2.0 s | 4 |
| Plush Voltage | 2.1 s | 2.1 s | 2 |
| Post | 1.1 s | 1.1 s | 10 |
| Tansy Hollow | 4.3 s | 3.2 s | 15 |
| The Unrung Bell | 0.3 s | 0.3 s | 3 |
| Time Served | 1.1 s | 1.0 s | 13 |
| Walls That Move | 8.7 s | 8.1 s | 13 |
| Windhusk | 5.3 s | 5.0 s | 13 |
| Windmill Isles | 6.8 s | 5.5 s | 8 |

## ! platformer: 62 styles
`games/platformer-62/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. 1 typeface file is fetched with the page, so words do not appear late.
3. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
4. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
5. Pointing at Play in the library starts its downloads before you click.

## Amberdeep
`games/amberdeep/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Laptops with two graphics chips are asked for the faster one.
5. 27 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
6. 28 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
7. 3 typeface files are fetched with the page, so words do not appear late.
8. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.

## Clay Studio
`games/claystudio-max/`

1. The title card gives way to the studio after 0.9 seconds instead of 2.1.
2. 1 picture, model and data file start downloading at once, behind the code, instead of waiting for the game to ask.
3. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
4. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
5. Pointing at Play in the library starts its downloads before you click.

## Ember Sky
`games/ember-sky/`

1. Noise pictures for sky and ground are worked out a whole layer at a time from a small table instead of point by point (same picture, about ten times less work).
2. The 26 ground photos are unpacked side by side on other processor cores instead of one at a time on the main one.
3. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
6. Laptops with two graphics chips are asked for the faster one.
7. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
8. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
9. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
10. 1 picture, model and data file start downloading at once, behind the code, instead of waiting for the game to ask.
11. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
12. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
13. Pointing at Play in the library starts its downloads before you click.

## Farm
`games/farm/`

1. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
2. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
3. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
4. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
5. 13 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
6. 4 typeface files are fetched with the page, so words do not appear late.
7. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
8. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
9. Pointing at Play in the library starts its downloads before you click.

## Harbor Battery
`games/harbor-battery/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 46 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
7. 47 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 4 typeface files are fetched with the page, so words do not appear late.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.

## Icebreaker Drift
`games/icebreaker-drift/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. 10 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
6. 10 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
7. 2 typeface files are fetched with the page, so words do not appear late.
8. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.

## Ironbeam Rescue
`games/ironbeam-rescue/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 28 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
7. 28 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 4 typeface files are fetched with the page, so words do not appear late.
9. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
10. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.

## Jingle Jungle Jam
`games/jingle-jungle-jam/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Laptops with two graphics chips are asked for the faster one.
4. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
5. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
6. Pointing at Play in the library starts its downloads before you click.

## Lantern Run
`games/lantern-run/`

1. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
2. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
3. Pointing at Play in the library starts its downloads before you click.

## Liberty ’95
`games/liberty-95/`

1. 1 picture, model and data file start downloading at once, behind the code, instead of waiting for the game to ask.
2. 3 typeface files are fetched with the page, so words do not appear late.
3. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
4. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
5. Pointing at Play in the library starts its downloads before you click.

## Millrace
`games/millrace/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
6. 115 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
7. 2 typeface files are fetched with the page, so words do not appear late.
8. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
9. 1 PNG picture is packed tighter with not one pixel changed, which saves 9 KB.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.

## Nobody’s Purrfect
`games/nobodys-purrfect/`

1. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
2. Pointing at Play in the library starts its downloads before you click.

## OneShotE
`games/one-shot-e/`

1. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
2. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
3. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
4. Pointing at Play in the library starts its downloads before you click.

## Plush Voltage
`games/plush-voltage/`

1. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
2. Pointing at Play in the library starts its downloads before you click.

## Post
`games/post/`

1. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
2. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
3. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
4. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
5. 13 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
6. 13 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
7. 3 typeface files are fetched with the page, so words do not appear late.
8. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
9. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
10. Pointing at Play in the library starts its downloads before you click.

## Tansy Hollow
`games/tansy-hollow/`

1. How far each patch of ground is from the paths: every path’s reach is worked out once, not again for each of the map’s hundreds of thousands of points (same map).
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
7. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
8. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
9. 28 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
10. 1 picture, model and data file start downloading at once, behind the code, instead of waiting for the game to ask.
11. 3 typeface files are fetched with the page, so words do not appear late.
12. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
13. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
14. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
15. Pointing at Play in the library starts its downloads before you click.

## The Unrung Bell
`games/unrung-bell/`

1. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
2. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
3. Pointing at Play in the library starts its downloads before you click.

## Time Served
`games/time-served/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
6. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
7. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
8. 2 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
9. 1 picture, model and data file start downloading at once, behind the code, instead of waiting for the game to ask.
10. 1 typeface file is fetched with the page, so words do not appear late.
11. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
12. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
13. Pointing at Play in the library starts its downloads before you click.

## Walls That Move
`games/walls-that-move/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
7. 70 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 3 typeface files are fetched with the page, so words do not appear late.
9. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
10. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
11. 9 PNG pictures are packed tighter with not one pixel changed, which saves 1115 KB.
12. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
13. Pointing at Play in the library starts its downloads before you click.

## Windhusk
`games/windhusk/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. 20 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
6. 3 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
7. 75 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 3 typeface files are fetched with the page, so words do not appear late.
9. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
10. Its libraries were shipped with every comment and space. They are now squeezed, which saves 16 KB of download.
11. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
12. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
13. Pointing at Play in the library starts its downloads before you click.

## Windmill Isles
`games/windmill-isles/`

1. The 32 ground photos are unpacked side by side on other processor cores instead of one at a time on the main one.
2. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
3. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Laptops with two graphics chips are asked for the faster one.
6. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
7. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
8. Pointing at Play in the library starts its downloads before you click.
