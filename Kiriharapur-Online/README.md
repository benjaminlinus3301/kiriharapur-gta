# Kiriharapur • Warsu’s Summer

Open index.html in a WebGL 2 browser. Everything including Three.js and the original music is bundled for offline play.

W/S forward and back, A/D steer, Shift sprint, drag to look. E interacts or enters/exits the car. Move closer to Dadi or use Map → Home to talk instead of driving. M opens travel, N switches light. On touch screens use the arrow pad and action button. The first movement starts music. Click the music control to mute.

Visit seven stops and collect their memories. At the ground start batting and hit when the indicator turns green. Progress resets on reload.

## Editing
Use Node 22 or newer, run npm ci then npm run build after changes. Edit game.js for the stops array (x, z, name, resident, dialogue), roads (start and end x,z), separate house placements, trees, character and car models. Negative z is north. Coordinates are approximate game metres. The two map screenshots guided the layout. All 28 rooftop photographs informed the architectural palette and scenery. The playground, grove, dialogue and residents are fictionalized. No personal photographs are distributed.

Edit shell.html for HUD and touch controls, replace summer.mp3 for music. build.cjs produces index.html. The bundled engine is Three.js (see THREE-LICENSE). 

## GitHub Pages
Upload index.html at the root of your repository. Keep the included license files with it. For an editable repo, extract the entire source archive at the root. Under Settings → Pages → Build and deployment select Deploy from a branch, main and / (root), then Save. Open the published HTTPS URL, not GitHub's source viewer. No API key, Firebase account or build workflow is needed. Commit index.html again after rebuilding. Only publish files you want to share. This build contains stylized locations and names, no original photos.

## Friends
Choose a name and shirt under Friends. One player selects Create room and copies the code privately. Others select Friends and enter it under Join room. Close the panel to play. Up to eight players including the host. The host controls time. Keep their tab active. Rooms are temporary. Leaving as host ends the session. The code is a bearer invitation without account verification. Use trusted friends only. Peer-to-peer audio and data can expose network addresses. 

Select Voice off to opt in and approve the microphone prompt. Both people must enable voice to talk. Mic live turns it off and stops capture. Headphones recommended. Proximity is a local volume effect, not a privacy boundary. Audio is sent to other voice participants even at distance. Click the game if autoplay is paused. Microphone access needs HTTPS or localhost.

The free public PeerJS broker handles introductions. There is no availability guarantee. Player state travels through the host; voice uses a direct mesh. STUN alone may fail on restrictive networks. If necessary, configure TURN in online.js under iceServers using credentials issued at runtime by your own backend. Do not commit permanent secrets. Smaller rooms work best on mobile.

## Activities
Space jumps, F punches. Use Map → Akhara and face the trainer. Land five hits before losing three hearts. Jump when warned. At Mango Grove follow the fruit north through the trees. Cricket is a timed batting challenge with runs shown in Friends. Each player has their own car, memories, fruit, trainer and batting attempts. Other players see movement, punches, jumps, driving and scores. There is no PvP damage or shared ball simulation.
