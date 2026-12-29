# Ember Sky 1.2 and 1.3: steadier, quicker to start, and a facelift

Produced by Jack Orville Rose Jr

December 29, 2026. No mission, machine, shortcut or saved game was removed.

## 1.3, the same afternoon: a bigger window at the same speed

- The game now starts in a window **two fifths** of the screen (768 by 432 on a 1920 by 1080 screen, where one third was 640 by 360). One third is still in the list.
- **Quick window** is new in Options, Picture, and is on. A window that does not fill the browser never draws more than 1280 by 720 dots, which is what the one-third window drew at 4K. So two fifths, half and two thirds all cost the same as one third did. Full, and full screen, are not held back.
- The limit is taken before "Hold the frame rate" takes its share, so a slow computer also draws the same in a big window as in a small one.
- On a 1920 by 1080 screen the two-fifths window is still drawn with more dots than it shows (1.67 times each way), and two thirds is drawn dot for dot. On a screen of 2560 by 1440 or more, the two-thirds window shows more dots than 1280 by 720, so the picture is softer there; turn Quick window off if the computer can keep up.
- A browser still on the one-third start from 1.2 is moved to two fifths once. A window the player picked is left alone.
- Timed the same way as below: menu up in 2.5 s, one frame after a minute 0.49 s at 538 by 302, the same as the one-third window.

Everything from here down describes 1.2, where the window started at one third.

## The play window

- The game, the title and every menu sit inside one box. It starts at **one third of the screen**, set to **4K**, with **effects off**.
- **Options, Picture** is new. It has Play window (one third, half, two thirds, full), Full screen, Picture detail, Hold the frame rate and Effects.
- A named size (720p to 5K) now means the sharpness of a whole screen of that size. A window that covers part of the screen is drawn with its share of the dots, so 4K in a window a third of the screen is 1280 by 720. Full screen at 4K is still 3840 by 2160.
- Under the window, while it does not fill the browser, a line says what size it is and what it is drawn at, with a **Fill the window** button. Both are hidden during a mission.
- On a phone or tablet the box always fills the screen and detail starts on Auto.
- These starting settings are given once to a browser that had older settings. Progress and the player's sound, aim and difficulty settings are kept. After that, whatever is picked stays.
- Everything is measured from the box, not the browser window (`cqw`, `cqmin`, `@container box` in `src/shell_top.src.html`; `HUD.size` and `Gfx.size` in the game code). The script at the top of the page owns the box.

## Effects off

With Effects off there is no contact shade, glow, sun rays, thick cloud, dark corners, film grain, rain on the glass or inset view, and the library's stand-out outlines (`pop.js`) are off. Tone, colour, sharpening, shadows and smooth edges stay, because the picture needs them. Turning Effects on in Options brings everything back; the outlines follow from the next start.

## What the speed test found

| Found | What it did | Now |
| --- | --- | --- |
| The picture was drawn at 3456 by 1944 to fill a canvas of 1193 by 671 | A shared setting shrank the canvas to save work, but the game then drew 1.8 times the window's size anyway. About eight times more dots than were shown | The canvas is as sharp as the screen, and the first picture is 1280 by 720 |
| Frames slower than 0.42 s were ignored by the part that lowers detail | They were meant to be single hitches. A computer that was that slow on every frame never got any relief | Four in a row drops two levels at once |
| 12 MB of script was read before anything showed | The map data for Real places (3.5 MB to download) and the ground photos (4.9 MB) were inside two scripts that had to be read first | The maps are fetched when Real places is opened, and quietly after the game is up. The photos are a plain file, `photo.bin` |
| The ground photos were unpacked on the page | The ground could not be built until they were done | A worker started at the top of the page fetches and unpacks them on another processor core while the ground is built |
| The first picture was drawn before the menu could be used | Building shaders held the page | The menu is up and answers first. Shaders are built side by side behind it (`compileAsync`), then the picture comes on |
| A 190 kB picture was downloaded early and never used | It belongs to a lighting script that is off until the player turns it on | Not downloaded until then |

## Leaks and loops

- **Leak, fixed.** Every building made its own square for its ground shade, every tower its own searchlight cone, every helicopter its own rotor blur and every Orb its own ball. None were given back to the graphics card. After 24 missions there were 1,167 shapes held; now there are 429, and the nine that arrived in the last twelve missions were models kept for reuse (`Life.ground`, `spawn` and `setPlayer`).
- **Leak, fixed.** The copy of three.js in this game was missing one of the library's patches: if getting shaders ready failed part way, three.js kept hold of the scene. `node speed/repatch.mjs` from JORJ1989F10 put it back.
- **Loop, fixed.** The music timer made sound sources four times a second even with Music turned right down, or with sound not yet started. It now waits.
- **Input, fixed.** Two quick key presses between two frames counted as one, so on a slow computer menu moves were lost. They are counted now.
- Nothing else piles up: listeners, timers, page elements, textures and shader programs are level across repeated missions, in the campaign and in Real places.

## Steadier

- **Saves.** Every value read from storage is checked and put right, so one wrong value cannot stop the game from starting. A save that cannot be read is set aside as `ember-sky-1.bad`, not deleted, and the title screen says so. If the browser will not let the game save, the title says that too.
- **Frames.** One frame that fails is logged and skipped. If frames keep failing for three seconds the game stops, says so and offers a reload.
- **Graphics card lost.** A message with a reload, and the page reloads itself if the card comes back.
- **Start-up.** A start that fails shows what failed and a Reload button, not an endless "Standing by". The picture file is tried twice.
- **Real places** says when the maps did not arrive and offers another try.
- **Leaving.** Switching tabs, or letting go of a captured mouse with Esc, pauses a mission.
- Sizes can no longer be set larger than the graphics card can hold (5K on a small card).

## Facelift

- One idea on every sheet: the **tracer**, a short streak that is white-hot at the tip with an ember tail. It marks the row you are on, heads each sheet, splits the name on the title, and burns down under each radio message.
- Volume and aim speed are a **belt of ten rounds**. The start-up screen is a belt of twelve that fills as the real work gets done, with one line saying what that work is.
- Switches say On or Off beside them. Value arrows are thin chevrons. Tags have a cut corner. The theatre name on the title sits on a slate chip so it reads on snow.
- In a small window everything is a size down, only the row you are on shows its second line, and the title menu fits at 640 by 360 without scrolling.
- Instruments are measured from the window, a little larger in a small one, with radar ticks at the quarters and a lighter outline on small letters.

## Checked

By script, on a computer with no graphics card (`software rendering`), 1920 by 1080 screen:

- A first start with nothing saved: window 640 by 360 in the middle, 4K set, drawn at 1280 by 720, every effect off, shadows on.
- An older save: progress and own settings kept, new start given once, later choices kept after a reload.
- Six kinds of damaged save, and storage switched off.
- The four window sizes; a mouse click landing on the right row in the offset window; keyboard through Options to Picture.
- The pictures with the worker, without it, with the file failing once, and with the file never arriving.
- A fault in three frames (skipped), a fault in every frame (stopped with a message), a lost graphics card.
- The menu answering while shaders are still being built (the wait was simulated).
- Leaving the tab during a mission.
- Real places opened with and without a connection, and a real-map mission.
- 24 campaign missions and 12 real-map missions with the automatic player, counting what is held.
- The one-file build (`bash build.sh`) opened from disk.

## Speed, before and after

Same stopwatch, fresh browser, nothing saved, 100 Mbit a second:

| | Before | Now |
| --- | ---: | ---: |
| Menu up | 3.2 to 3.3 s | 2.5 to 2.9 s |
| Downloaded before the menu | 8.8 MB | 5.2 MB |
| Longest freeze in the first minute | 21 to 23 s | about 5 s |
| Frames drawn | 4 in 60 s | 81 in 75 s |
| Time for one frame after a minute | 18.5 s | 0.5 s |

The test computer draws with its processor, so every figure is far slower than a real graphics card would give. Only the comparison means anything.

## Not checked

Frame rate on a real graphics card, including whether full-screen 4K is smooth on integrated graphics (Hold the frame rate is on by default for that reason). How long shader building takes on a real card, and the real gain from building them behind the menu. Mouse capture and full screen in a real browser. Firefox and Safari. A controller. Phones and tablets. Sound. A long play session by hand.
