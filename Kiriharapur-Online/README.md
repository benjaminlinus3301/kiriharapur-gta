# Kiriharapur Online

Play at https://benjaminlinus3301.github.io/kiriharapur-gta/. The built index.html includes the game, Three.js, PeerJS and the original summer music. On the first move, music starts. Tap HD to switch to Lite and lower the graphics cost.

## Driving and touch controls

Open **Garage** or press **V**. Browse four original models with the side buttons or the left and right arrow keys. Choose **Drive** or press Enter to spawn and drive a repaired car near your position. The gold Savera is also parked by Warsu’s home. Use E or the action button to get in or out. Press Escape or Close to leave the garage without switching.

| Model | Body | Top speed |
| --- | --- | ---: |
| Savera | Classic sedan | 86 km/h |
| Baaz GT | Sport coupé | 137 km/h |
| Pahadi | Trail 4×4 | 76 km/h |
| Neel | Farm pickup | 68 km/h |

On touchscreens the left stick moves Warsu relative to the camera. When driving, push up for throttle, down for reverse and sideways to steer. The right stick looks around, or aims when using the paint gun. Both sticks support independent touches. Dragging the scene also rotates the camera. While driving, hold Brake or Space to stop. W/S accelerate or reverse, A/D steer.

Impacts cause recoil, sound and particles. Hard impacts reduce vehicle condition and top speed. The garage restores vehicle condition. Collisions with characters cause emergency stops without injury. Vehicle sounds can be muted separately in Garage. The right stick does not directly steer the vehicle. Other players see the model, wheel motion, brake lights and collision bursts; local physics is not server-authoritative.

## Online play

By default the game attempts to join one shared Main village. The first browser to claim the village ID becomes its host. Up to eight people can participate including the host. When full, new players can roam solo while automatically retrying or start their own room. Remaining players attempt to elect a new public host after a disconnect. A browser must be active to host. GitHub Pages serves the game files, while the free PeerJS broker introduces browsers. There is no always-running dedicated game process or permanent world save.

Select the room button at the top (Main, Custom or Offline) to set a nickname and shirt colour, view scores, leave, or create a custom room. Copy the invite link or share the 12-character code privately. The host must remain in a custom room. To return, select Main server.

Direct WebRTC peers may learn each other's IP addresses. Only share codes with trusted people. Room codes are bearer invitations, not accounts. Voice starts off. Choose Voice off and approve microphone access to talk to other voice participants. Mic live stops capture. Distance is a local playback effect only. This build uses STUN. Networks blocking direct connections may require a TURN relay configured under broker in online.js. Use temporary credentials provided by a server, never commit permanent secrets.

## Controls and activities

- W and S move, A and D steer, drag to look. Shift runs, Space jumps, F punches, E interacts, M opens the map and N changes the host clock. Touch controls are on screen.
- Map → Paintball range equips the paintball gun. Drag to aim and fire with F or tap the view. G equips or holsters, R reloads. Hit five targets for a timed round. An inner hit earns 30 points and an outer hit earns 10. Local rounds reset automatically. Players see each other's shot effects and scores. The paintball gun does not damage people.
- Visit the bazaar at Chai junction, school, bus stand and clock tower. These new fictional landmarks complement a stylized interpretation of the village based on rooftop photos and the two map screenshots. Only generated game geometry and textures are included.
- Land five punches at the akhara. Jump over the trainer's counter. Walk through eight mangoes north of the grove. At cricket, swing when the indicator turns green. Talk to villagers for seven memories. Each player has a local vehicle and individual minigame progress.

## Editing

Use Node 22 or newer. In Kiriharapur-Online run npm ci, npm test and npm run build. Copy the resulting index.html to the repository root for GitHub Pages. Both HTML files should match. GitHub Pages uses main and the root directory. Keep the included license files.

- game.js handles the scene, character, controls, activities, map and scoring. Negative Z is north. Coordinates use approximate metres.
- vehicles.js contains the original vehicle geometry and specs. drive.js handles movement, collisions, particles and vehicle sounds. touch.js handles independent joysticks.
- district.js contains the new buildings and fast travel points.
- atmosphere.js contains procedural road and tree textures, sky, lighting details and birds.
- online.js manages main hosting, failover, custom invitations, avatar snapshots and opt-in voice. Change CAPACITY consistently across clients. Choose a new MAIN identifier for a separate public world.
- shell.html supplies the HUD and dialogs. build.cjs bundles the page. check.cjs exercises geometry and game logic with a stub display.
