# Kiriharapur Online

Play at https://benjaminlinus3301.github.io/kiriharapur-gta/. The built index.html includes the game, Three.js, PeerJS and the original summer music. Play starts the music and connects to a room. Tap HD to switch to Lite and lower the graphics cost.

## Home and character

Start as Warsu or type a different name. Use Customize for shirt, trousers, shoes, headwear and glasses. Drag the character to rotate the preview, or try Shuffle outfit. Play saves your choices in this browser and enters the game. The room button offers Edit character during play. Resume returns to your existing session. An invite link waits for Join room before connecting. Only the display name and appearance are shared with other players, along with the existing live game state.

## Main street and riverside

Press M, tap Map or tap the minimap. The full map shows the river, fields, streets, buildings and 19 destinations. The blue arrow marks you and cyan dots mark other players. Drag to pan, pinch or scroll to zoom, or use the zoom buttons. Select a pin or choose Find a place, then Travel. The location button centers on you. Walk with W/S and steer with A/D or use the left thumbstick. E and the gold action button do the same thing.

## Sitting and food

- Press C or tap Sit to sit cross-legged. Drag to look around. Press C or tap Stand to get up. Moving also stands you up.
- Press B or tap Food while on foot or seated. Each session begins with one portion each of paan, chai, samosa, jalebi and mango. Tap a food to consume it. Open Food at a stall to pack an extra portion. Mangoes from the grove are added to the bag. Other players see sitting and eating.
- The title screen links to developer Warsu on Instagram at https://www.instagram.com/cyber_warsu/.

## Places

- **Hero Garage** sits at the north end of the home lane. The blue grid glazing, dark top cladding, lattice panels, striped sign, split staircases and metal rails follow the supplied showroom photograph. It is a stylized model. Walk to either end of the steps and turn inwards to go upstairs. Use Browse near the steps or in the showroom. Drive or Ride delivers the selected model outside, facing the village. Garage is still available anywhere as a shortcut.
- Three additional cars and three cycles are parked beside the roads near the east and west lanes, home, bus stand, cricket field and school. Approach a vacant vehicle and choose Drive or Ride. The previous vehicle stays where you left it when you switch roadside vehicles. Each player's parked fleet is local. Active player vehicles and the four moving villagers are shared. The room host simulates traffic along two lanes. Drivers slow for obstructions.
- Visit **पप्पू पान भंडार** and use Paan ₹5 for meetha paan. A session starts with ₹50. Each mango picked up in the grove earns ₹5. Chai, fruit and bazaar snacks are free. Approach the left side of the food counter for samosas and the right side for jalebi. Using the action button consumes the item, restores three training hearts and boosts sprint speed for 30 seconds.
- **DPS Kiriharapur** is next to the river. Walk through the flower-lined courtyard into the classroom. Go west over the steel bridge to **Sayed Baba Dargah**. The tricolour school wings and the orange shrine with its garlanded interior are stylized interpretations of the supplied references. Both landmarks, the showroom, Warsu’s home and Larsiya Library have walkable interiors. The bridge is the crossing for pedestrians, cycles and cars.

## Driving and touch controls

Open **Garage** or press **V**. Browse eleven original models with the side buttons or the left and right arrow keys. Select Show cycles or Show cars to jump between categories. Choose **Drive** or **Ride** to spawn and drive a repaired car near your position. The gold Savera is also parked by Warsu’s home. Use E or the action button to get in or out. Press Escape or Close to leave the garage without switching.

| Model | Body | Top speed |
| --- | --- | ---: |
| Savera | Classic sedan | 86 km/h |
| Baaz GT | Sport coupé | 137 km/h |
| Pahadi | Trail 4×4 | 76 km/h |
| Neel | Farm pickup | 68 km/h |
| Tara | City hatchback | 97 km/h |
| Noor | Touring wagon | 104 km/h |
| Jalsa | Festival van | 68 km/h |
| Raat | Midnight racer | 155 km/h |
| Aam | Market cycle | 24 km/h |
| Pawan | Mountain bike | 38 km/h |
| Bijli | BMX cycle | 29 km/h |

H sounds a horn or a bicycle bell. Time trial starts a nine-gate village loop with the selected model. Follow the gold gates and minimap line. Each vehicle has its own local best time. Exit the vehicle to end a run.

On touchscreens the left stick moves Warsu relative to the camera. When driving, push up for throttle, down for reverse and sideways to steer. The right stick looks around, or aims when using the paint gun. Both sticks support independent touches. Dragging the scene also rotates the camera. While driving, hold Brake or Space to stop. W/S accelerate or reverse, A/D steer.

Impacts cause recoil, sound and particles. Hard impacts reduce vehicle condition and top speed. The garage restores vehicle condition. Collisions with characters cause emergency stops without injury. Vehicle sounds can be muted separately in Garage. The right stick does not directly steer the vehicle. Other players see the model, wheel motion, brake lights and collision bursts; local physics is not server-authoritative.

## Online play

Play tries S1 first. If all eight slots are taken or an existing host cannot be reached, it tries S2, S3 and S4 in order. Each room has up to eight people including the host. If all four are unavailable, the game offers a custom room or solo play. The first browser to claim each village ID becomes its host. Remaining players attempt to elect a new public host after a disconnect. A browser must be active to host. GitHub Pages serves the game files, while the free PeerJS broker introduces browsers. There is no always-running dedicated game process or permanent world save.

Select the room button at the top (S1–S4, Custom or Offline) to set a nickname and shirt colour, view scores, leave, or create a custom room. Copy the invite link or share the 12-character code privately. The host must remain in a custom room. To return, select Find a public server.

Direct WebRTC peers may learn each other's IP addresses. Only share codes with trusted people. Room codes are bearer invitations, not accounts. Voice starts off. Choose Voice off and approve microphone access to talk to other voice participants. Mic live stops capture. Distance is a local playback effect only. This build uses STUN. Networks blocking direct connections may require a TURN relay configured under broker in online.js. Use temporary credentials provided by a server, never commit permanent secrets.

## Controls and activities

- W and S move, A and D steer, drag to look. Shift runs, Space jumps, F punches, E interacts, M opens the map and N changes the host clock. Touch controls are on screen.
- Map → Paintball range equips the paintball gun. Drag to aim and fire with F or tap the view. G equips or holsters, R reloads. Hit five targets for a timed round. An inner hit earns 30 points and an outer hit earns 10. Local rounds reset automatically. Players see each other's shot effects and scores. The paintball gun does not damage people.
- Visit the bazaar at Chai junction, school, bus stand and clock tower. These new fictional landmarks complement a stylized interpretation of the village based on rooftop photos and the two map screenshots. Only generated game geometry and textures are included.
- Land five punches at the akhara. Jump over the trainer's counter. Walk through eight mangoes north of the grove. At cricket, swing when the indicator turns green. Talk to villagers for seven memories. Each player has a local vehicle and individual minigame progress.

## Editing

Use Node 22 or newer. In Kiriharapur-Online run npm ci, npm test and npm run build. Copy the resulting index.html to the repository root for GitHub Pages. Both HTML files should match. GitHub Pages uses main and the root directory. Keep the included license files.

- profile.js handles the wardrobe, saved preferences and character preview. lane.webp is the original home background.
- game.js handles the scene, character, controls, activities, map and scoring. Negative Z is north. Coordinates use approximate metres.
- vehicles.js contains the original vehicle geometry and specs. drive.js handles movement, collisions, particles and vehicle sounds. touch.js handles independent joysticks.
- district.js contains district buildings and fast travel points. landmarks.js builds the showroom, bridge and river. campus.js builds DPS Kiriharapur and Sayed Baba Dargah. Keep floorAt and shrineFloor aligned with their stairs.
- atlas.js draws the village map from the game grid. Pin order follows mapEntries in game.js. leisure.js handles sitting, articulated eating and the food bag.
- market.js defines kiosks, shopkeepers, food models and effects. street.js defines parked vehicles, driving routes and synchronized NPC traffic.
- atmosphere.js contains procedural road and tree textures, sky, lighting details and birds.
- online.js manages main hosting, failover, custom invitations, avatar snapshots and opt-in voice. Change CAPACITY consistently across clients. Choose a new MAIN identifier for a separate public world.
- shell.html supplies the HUD and dialogs. build.cjs bundles the page. check.cjs exercises geometry and game logic with a stub display.
