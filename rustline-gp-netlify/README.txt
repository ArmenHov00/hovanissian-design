Rustline GP • static browser edition

Extract the ZIP, then drag the folder containing index.html into Netlify’s manual deployment area. That folder is rustline-gp-netlify. No build command, login integration, API key, or environment variables are required by the game.

Play locally by opening index.html or by running python -m http.server 8000 in this folder and visiting http://localhost:8000.
Garage: drag the car to orbit, select model, paint and finish, then choose Use this car. Settings and saved rides are local to the current browser and site address.
Solo keyboard: A/D or arrows steer, S/down brakes, Space drifts and N boosts.
Play Together: P1 A/D, S, left Shift, E. P2 arrows, down, right Shift, Enter. Escape pauses.
Phones: hold the left or right half of the race view to steer. Brake, drift and nitro are separate buttons.
Credits: Rustline GP uses ten free low-poly vehicle GLBs by vinish.dev, licensed CC BY 4.0. The required attribution and license are included in CREDITS.txt and assets/cars/LICENSE.txt. The models are recolored in-game; their wheel meshes rotate with vehicle speed. Procedural circuits, lighting shaders, and menu artwork were made for this project. No brand logos, external fonts, or runtime library dependencies are required.

Soundtrack: Blood on the Blueprint (cover), supplied by the project owner. Music starts on the first race button press. Serve the game over HTTP (including Netlify) for sample-accurate crossfading. Direct file opening uses native media looping.

Expanded courses
Undertier City — 1.67 km per lap
Harvest Highway — 2.07 km per lap
Ion Park GP — 1.77 km per lap
Each race is three laps. Full scenery and the redesigned racing meshes use WebGL 2.

Five-course championship
Arcade runs Undertier City, Harvest Highway, Ion Park GP, Neon Dreams, then Moon Rail. Each course is also selectable in solo and local split-screen modes.
The full course scenery, wet-road shader, and dynamic skies use WebGL 2. The compatibility renderer draws a simplified view.
Artwork and scenery use original procedural geometry and the existing Rustline GP menu and user-supplied soundtrack. Neon Dreams and Moon Rail take visual inspiration from the supplied references.

Latest maintenance update
Moon Rail now launches at an open-air course section after the tunnel, and its rendered road ribbon continues beneath the jump arc. The Undertier crossing keeps its lower roadway and has added bridge supports. Hard and Urban Hell rival pace has been softened from the previous build. Controlled, moving drifts refill nitro faster on all difficulty settings; the reward stops when the car is no longer making a clean drift. The nitro edge blur uses a gradual center-to-edge mask, and the mobile garage layout keeps its car preview and controls in a portrait-friendly stack. Play Together remains desktop-only.

Validation note
This package passed embedded-JavaScript syntax checks, static feature assertions, and local HTTP responses for index.html, menu.webp, and soundtrack.mp3. A browser runtime was unavailable in the build workspace, so live race, mobile interaction, measured race times, and new gameplay screenshots remain unverified. See QA-STATUS.txt.

Race startup hotfix
Race car and opponent state is now created before soundtrack startup, so audio initialization cannot strand the game in countdown. A frame-scheduling guard keeps one runtime/render exception from silently stopping the whole race loop, and a countdown watchdog releases the start gate if browser frame throttling leaves the countdown negative.

Lighting and vehicle update
The renderer now uses a brighter, directional key light; stronger environment reflections and clearcoat highlights on paint and glass; district-tinted neon reflections; wet-road reflections; softer contact shadows; and headlight illumination. The garage/race roster uses ten included low-poly GLB models with independent wheels and selectable paint. GLB files are loaded from assets/cars/ on a web server and have an embedded offline fallback for direct local opening.
Car shadow update
The hard rectangular patch under cars has been removed. Vehicle contact shadows now use a blended, soft-edged oval whose footprint follows each model's dimensions.
