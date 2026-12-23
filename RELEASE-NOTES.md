# Archipelago 0.327.0 - The Island of Memories

Merge this cumulative update into the existing 0.314.0 or later project. Preserve other assets. This is an update, not a standalone game.

- For practice, open Options from the title and tap the version inside Options five times.
- Grow strawberries, raspberries and blueberries in any garden bed. Harvest to add recipes to the cookbook.
- Watch the closing credits for Stuart Bothwell, music credits and a dedication to Hannah. Touching the list pauses automatic scrolling. Continue island life also works with reduced motion.
- In the journal, The complete collection counts 73 discoveries across six groups. Keep playing after the story. Read Euan’s mail after completing the records, then use the golden ticket on the home dock. The free return trip opens a separate illustrated scene. Revisit for the journal, sunset bench, outfit or letter. The golden rod can be selected again from the rod menu.
- Review the personal letter in game.js before gifting. Search for “Hannah, I wanted”. No personal photo is required.

## Phone checks

Check the version, test a berry bed across a reload and confirm the bottom of the credits, dock ticket and island buttons fit the screen. Automated checks use a simulated browser.

## Earlier builds

# Archipelago 0.326.0 - Life by the water

Cumulative from 0.314.0. Merge into the existing project root, preserving other files. Developer testing remains enabled.

## Changes and phone checks

- After Euan unlocks the camera, try the top bar on the island, between casts and while foraging. Tap a subject, switch to 2x, take a photo and compare the saved composition with the frame. Zoom magnifies the aiming view only. Tap the camera again to return.
- Watch for passing birds and the revised oystercatcher. Look for smaller visitors in close-up scenes.
- Clear the woodland path and visit the patch behind the shack. Try a different seed in each empty bed. Save and reopen, check crops and return to the island. The house shortcut still leads back indoors.
- At Reedhaven roll the log right, pull the three sticks up and saw across the notch, starting right. Check that each section stays clear and fish swim beneath the surface.

## Previous builds

# Archipelago 0.325.0 - Check your save

Cumulative from 0.314.0. Merge into the existing project root and keep other files.

Settings > Backups now previews a selected save before replacing the active slot. Check the character, island and coins. Download the current save first if needed. Practice mode cannot import. Test with node qa/run-310.cjs . qa/restore-325.js.

# Archipelago 0.324.0 - Safe crossing

Cumulative from 0.314.0. Merge into the project root and retain other files.

Settings exports the open game directly, even if the browser could not update storage. The other slot is read separately. A failed save leaves a warning in Settings until a successful write. Practice sessions remain isolated. Test with node qa/run-310.cjs . qa/backup-324.js.

# Archipelago 0.323.0 - Harbour journal

Cumulative from 0.314.0. Merge into your existing game root and keep all other files.

The illustrated My island story card opens an objective panel with a distinct destination strip. The harbour windows light up after the credits. The journal shows progress bars for tracked quantities and checks for ready supplies. Resume actions appear above optional hints and earlier memories. Try node qa/run-310.cjs . qa/harbour-323.js for a simulated browser check. Verify wrapping and scrolling on a phone.

# Archipelago 0.322.0 - My island story

Cumulative from 0.314.0. Copy into the project root, keeping other files.

- Open Journal > My island story for a current objective, progress and a collapsible history. Completed story moments only. The page updates from existing saves.
- Open landing notes at the home dock or continue an interrupted gathering from the home overworld. Revisit the guestbook before the credits.
- Dock markers distinguish local trading boats from ferry travel. Emberstone is named on travel directions. A partly sawn log counts towards the saw lesson.
- Simulated browser tests include qa/story-322.js and qa/bookmark-322.js.

# Archipelago 0.321.0 - Around the islands

Cumulative update from 0.314.0. Copy into the existing project, preserving all other files.

- Open Stay for a chat after repairs to hear local reactions from Jamie, Ben, Mini, Mona, Euan, Nat and Stuart. After the credits each has a different conversation. No new quest requirements.
- On arrival, a fresh main story thought takes priority over optional mail. Once heard, that thought leaves room for other reminders. New lines cover timber lessons, deliveries, doubloons in the bag and chest, the skiff, channel readings and ferry trial.
- Run node qa/run-310.cjs . qa/news-321.js for the simulated browser checks.

# Archipelago 0.320.0 - One more verse

Cumulative from 0.314.0. Copy over the existing project root and keep all other files.

- The family journal keeps the set list dedication even if you put the note away immediately. Both grandparents remain undescribed visually.
- After discovering the note, ask Stuart at his house about the song. Both responses add a written memory. Talk before the gathering begins for a callback in the hall and the keepsake. The chat also works after the credits without changing past events.
- No quest, reward, deadline or new illustration. Run node qa/run-310.cjs . qa/verse-320.js for the new simulated browser checks.

# Archipelago 0.319.0 - Still you

Cumulative update from 0.314.0. Copy over the existing project and retain other files. The optional family keepsake is now entirely written. Existing discoveries remain in Gran & Grandad in the journal. The old 0.318.0 illustration is no longer loaded or cached.

# Archipelago 0.317.0 - Our next Friday

Cumulative update for 0.314.0, 0.315.0 or 0.316.0. Copy over the existing project root and retain all other files. Reopen after deployment. Earlier notes follow for reference.

- After the credits open More in your house to invite Stuart and Nat. Existing completed games can do this too. No supplies, fare for your guests or deadline. The visit is a written scene with a time cut and does not advance the game clock.
- The kitchen scene recalls your guestbook entry, Gran’s letter if read and your promise in the woods. Choose sandwiches or a crossword. The optional checklist follows you back to Stuart’s clubhouse.
- Pin your invitation on the clubhouse noticeboard. Look for a new illustrated slip and talk to Nat or Jamie on their visits. The invitation is a permanent story keepsake, not a scheduled event.
- Corrected the shared crossword clue in Stuart’s kitchen.
- Run node qa/run-310.cjs . qa/visit-317.js for the new simulated browser checks. Phone layout and animations still need a device check.

# Archipelago 0.316.0 - Through the lens

Copy these files over the existing 0.314.0 or 0.315.0 project, keeping all other files. Refresh after deploying. The 0.315.0 changes below are included.

- Once you have the camera and have completed the introductory heron photograph, look for the camera at Stuart’s cove. Watch for an oystercatcher, a black guillemot and a porpoise.
- Open the overworld camera while a visitor is in sight. Eight land species and four coastal species can now be photographed. Try returning after 19:00.
- Browse photos in pages of six, filter by island and star favourites. Keep or discard a shot before choosing a photo for a frame.
- Developer tests include Island visitors and Cove photography. Next visitor cycles through local subjects in practice only.
- Automated tests use the simulated browser. Run node qa/run-310.cjs . qa/camera-316.js and node qa/run-310.cjs . qa/night-316.js. Check touch controls and animation timing on a phone.

# Archipelago 0.315.0 - Island wildlife and homecoming

Apply over the uploaded 0.314.0 checkpoint. Copy the included files into the existing project root and keep everything else. This is an incremental update. Close older tabs and reopen the game after deploying so the service worker can refresh.

## Island life

- Home waters have whiting, Pinewatch has corkwing wrasse, Reedhaven has three-spined stickleback and Emberstone has John Dory. Each has its own sprite, catch record and field note. John Dory uses the same rod and bait requirements as saithe.
- Euan's optional Four local fish survey pays 80 coins once. Find the fish and share the journal with Euan. Releasing a fish preserves its discovery. Prior surveys are unchanged.
- Seals now also visit Pinewatch and Emberstone. Dolphins sometimes visit the home coast. Wildlife ranges in the collection reflect these visits. Unvisited island names stay hidden in survey hints.
- On Stuart’s island tap the oystercatcher, black guillemot or surfacing harbour porpoise to record a sighting. These three have their own cove notes in the journal. They are observations, separate from the camera and fishing. The developer walking tour keeps its own temporary sightings.

## Story and keepsakes

- Revised boardwalk and timber guidance, partial spring visits and landing kit steps. The beach can be useful while Pinewatch regrows.
- Revisit the cottage basin after supper to hear the boat clue again before meeting the visitor. Revised the tea and sandwich conversations and added callbacks at the gathering.
- The guestbook choice changes the closing scene. After the credits choose More → Clubhouse photograph at home to hang a free copy. It has its own wall slot, independent of wildlife prints. A new gathering records your appearance for the photograph. Older saves without that record use your available appearance.
- Automated checks use the simulated browser in qa/run-310.cjs. Run node qa/run-310.cjs . qa/waters-315.js and node qa/run-310.cjs . qa/keepsake-315.js. Verify mobile touch targets, character placement and animation timing on a phone.

# Archipelago 0.314.0 - Timber and trade

Cumulative update for v0.296.0 through v0.313.0. Extract over the existing game and keep all other assets.

The timber project now checks supplies on hand, deliveries, shop and trader visits, tree regrowth, coins and pending dock sales. Jamie explains the morning collection when money is tight. The crate suggests eligible items for a shortfall, aiming for the closest sufficient total then the fewest items. Packing is manual and reversible before collection. Existing prices and fares are unchanged.

The Reedhaven clue now stops at the hide until Hannah meets Euan. Updated axe and saw instructions.

Run node qa/run-310.cjs . qa/trade-314.js to check the shortfall and morning payment route. Mobile layout and play feel still need a device check.

# Archipelago 0.313.0 - Photographs at home

Cumulative update for v0.296.0 through v0.312.0. Extract over the existing game, keeping its other assets.

Keep adds a new album entry even for a repeat species. Wildlife album shows the newest first. The journal species pages retain the best shots. Photos are reconstructed from saved scene data. Existing album entries and wall prints carry over. Earlier discarded shots cannot be recovered.

After the introductory heron outing, use At home → Wildlife album. Choose Frame, then Hang in the shack. Up to three frames can be positioned independently. New personal prints cost 8 coins and Euan’s cost 20. When all three are in use, choose which thumbnail to replace or cancel. Previously paid prints can be reused for free.

Automated checks include qa/album-313.js and qa/encounters-312.js via node qa/run-310.cjs . qa/album-313.js. Check frame placement and touch sizing on a phone.

# Archipelago 0.312.0 - Coastal golf and wildlife

Extract over v0.296.0 through v0.311.0. Keep existing assets. This is a cumulative update. Refresh the installed game to pick up the new cache.

## Playtest

- Coastal nine. Drag back from the ball. Iron, chip and putt have nominal limits of 200, 90 and 30 yards. Rough costs 10%, bunkers 35% and beach 40%. The club labels adjust. A boat strike returns the ball to land. Try the seventh for a bunker return. The five par fours need at least two strokes.
- Camera. Frame animals yourself in normal play. Developer shortcuts remain available. Review photos before committing. The album keeps your best shot. In the Reedhaven hide the first kept photo of each distinct pair earns five coins. Discarding the first heron leaves the request open.
- Waterway. Drop the wood directly on the highlighted bank and watch the minnows swim upstream. Back in the hide, tap Euan or the shutter.
- Kitchen garden. The walk eases between beds. Watering tracks finger height. Added soil texture and crop shading.

## Verification

Run node qa/golf-312.cjs for the nine-hole simulation. Run node qa/run-310.cjs . qa/encounters-312.js for photo and hide checks. Developer practice intentionally bypasses normal saves. Automated checks use a simulated DOM and do not measure phone rendering or touch comfort.

# Archipelago 0.311.0 - River discoveries

Extract over v0.296.0 through v0.310.0. Keep existing assets.

A completed pan briefly reveals the find before opening a close-up with its name, description and current pouch count. Keep or return it. Closing without deciding preserves the find. Use Take a closer look to reopen it. Marker progress is independent of the decision.

## Photography idea for later

Review the captured frame before choosing Keep or Discard. Consider a bonus from Euan for two clearly visible animals in one shot. Preserve the first heron story if the player discards a photograph.

# Archipelago 0.310.0 - Along the channel

Extract over 0.296.0 through 0.309.0. Keep existing artwork and audio. Upload the contents at the game root.

- Mini-game tests now starts with four fishing locations and nine camera locations. Retry restores the selected venue. Fishing observations use one species roll per sighting.
- Drag around the crab-pot reel clockwise to lower, anticlockwise to haul. Release to brake. For keyboard access, focus the reel and use right or left respectively.
- The woodland invitation matches the next-day visit. Stuart remembers partial inspections and Nat resumes soundings with the missing sites. The journal distinguishes a missing board from two missing boards. Reedhaven points to the channel after the first briefing.

## Notes for a later pass

- Check garden row switching on a phone for jumps, including after the final seed, watering and harvesting. Add stronger soil texture and more distinct crops. Position a more detailed watering can just above the fingertip so its spout remains visible.
- Consider the crab-pot reel design for a later fishing rod.

# Archipelago 0.309.0 - Following the story

Extract over v0.296.0 through v0.308.0. Keep existing assets. Include the unchanged golf-v304.js.

- The rod bench has been removed. Assemble the starter rod when the final piece is found or later in Backpack > Craft.
- Arrival thoughts follow the current objective and are remembered across saves. Ben introduces the timber lessons, Euan responds to landing supplies and the supper conversation recalls Ben’s story.

# Archipelago 0.308.0 - Island activities

Extract over v0.296.0 through v0.307.0. Keep existing assets. Include the unchanged golf-v304.js.

- Home island - the rod bench near the house appears while collecting parts. The coop site beside the garden opens for construction after the timber project.
- Reedhaven - tap the channel west of the hide after meeting Euan and completing his introduction.
- Stuart’s clubhouse - tap the golf bag by the door once the route opens. Both courses remain on the noticeboard.
- Existing venues include the kitchen at home, dock, beach, pools, crab pots, fishing pier, woodland garden, Pinewatch forage and timber yard, Reedhaven gravel bank and hide, and Emberstone mineral rocks.

# Archipelago 0.307.0 - Behind the house

Extract over v0.296.0 through v0.306.0. Keep existing assets. Include the unchanged golf-v304.js.

- Clear the woodland path and tap the overgrown rows behind the house, left of the coop site. Discover the tools and pull up the weeds. The home shortcut stays available after discovery or the timber project. Existing gardens and coop requirements are preserved.

# Archipelago 0.306.0 - Growing together

Extract over v0.296.0 through v0.305.0. Keep existing assets. Include the unchanged golf-v304.js.

- The character walks down a shared path. Row changes preserve walking progress. Added textured soil, distinct harvest crops and an animated watering can.

# Archipelago 0.305.0 - Out in the garden

Extract over v0.296.0 through v0.304.0. Keep existing assets. Include the unchanged golf-v304.js.

- Tend three rows in the outdoor garden. Touch a row to bring your character over and see the next gesture.
- Once you own the camera and complete Euan’s introduction, tap Camera on the map from 07:00 until 19:00. Switch viewpoints beside the shutter.
- Slower river washes with eased motion. Larger egg marker. Detailed animated shore and land visitors.

# Archipelago 0.304.0 - Hands in the soil

Extract over 0.296.0 through 0.303.0. Keep existing assets and saves. Upload golf-v304.js alongside game.js, index.html, style.css, version.json and sw.js.

- Pull weeds upwards, sweep the soil, tap the furrows, water and harvest. Tap an awake hen to pet her.
- Hold to raise the axe. Drag the pan sideways. Follow the ripples to clear channels. Tap rocks to swing the pickaxe.
- Camera prints preserve the framing. Try the four field photography shortcuts in developer mode.
- Golf adds yardages, bends, coastal scenery and spectator boats. A thrown-back ball costs only the original stroke.

# Archipelago 0.303.0 - One more go

Extract over any checkpoint from 0.296.0 through 0.302.0. Keep your other game files and assets. Existing save keys are unchanged.

Developer · Mini-game tests now groups the 22 activities by location and adds a single-hole picker for Coastal Nine. Retry reloads the current test with fresh supplies. Tests returns to the list near the last selection. Exit returns to the title. Returning directly to a test requires session storage. If the browser blocks it, the game reloads at the title.

The gardening test includes an empty carrot plot, thirsty potatoes and ripe beetroot. In all modes, harvesting beetroot now adds two to the pantry, or three with Mini’s wider rows. Putting one aside for supper still uses one from that harvest. Earlier missing harvests cannot be reconstructed.

# Archipelago 0.302.0 - Mini-game practice

Extract over 0.296.0 through 0.301.0. Keep your existing assets. This is a cumulative update.

On the title screen choose Developer · Mini-game tests. A new player can use it immediately. Choose an activity to start with a fresh practice character using the loaded appearance where available. The game blocks save writes in practice. Tests reloads the picker and Exit test reloads the title. Practice progress is discarded. If an island is still loading, try its button again in a moment.

There are 22 options, including both golf courses, a ready crab pot, both shore clean-ups, waterway restoration, gardening and chicken care. Dock walk is for checking the lighter vibration on wooden surfaces. Footstep feedback is limited to 6 ms every 480 ms. Other actions retain their previous vibration.

# Archipelago 0.301.0 - Before the tide turns

Extract over the existing 0.296.0 checkpoint or any update through 0.300.0. Keep existing assets and saves.

After Nat replies about the scallop shell, her letter and an optional checklist entry point towards the blue tin if you missed it. Earlier finds count. The tin remains a beachcombing discovery. Its memory now leads into Nat’s later letter about the marks underneath.

Open requests point to the fishing dock, rock pools or beach until you have the item. For a mackerel request, a short fish gets an explanation and a qualifying catch shows the reward. Saving it reserves the fish. Pack it in the mailbox Outbox to send it and claim payment from the thank-you letter.

Correction to 0.300 guidance - normal sleep keeps catches fresh. Passing out from exhaustion, hunger or thirst spoils carried catches. A single late reminder mentions fresh catches or a saved mackerel.

# Archipelago 0.300.0 - Breakfast on the quay

Extract over the 0.296.0 checkpoint or a 0.297.0 to 0.299.0 installation. Keep the existing assets. This cumulative update contains the woodland, Euan and Reedhaven work. Save keys are unchanged. Existing apples, dishes and letter choices keep their original IDs.

Katie sells apples for 3 coins, oranges and bananas for 4 each. A purchase teaches the matching recipe and a market fruit salad if still unknown. Look for the new recipes in the cookbook at home. One orange and water make an orange cooler. Bread and a banana make banana toast. One of each fruit makes the salad. Fill pan stages ingredients for an available dish when the pan is empty. You can still change them or follow another recipe. The cook action uses the actual contents.

The backpack explains bucket storage and shows perishable and spoiled counts by group. The six neighbour requests include outgoing notes. Evening wildlife sightings include the time for newly recorded observations. Arrivals give a gentle reminder about active wildlife requests and waiting mail, with the beach clue taking priority. The scallop shell, Nat’s later chat and the ending share the same memory of Gran’s loose change.

Phone playtest suggestions

- Buy an orange on Katie’s boat. Open the cookbook with water available, fill the pan, clear it and try a different dish.
- Check the backpack after catching fish. Compare the fresh count after moving a fish to the fridge.
- Accept Euan’s owl letter and reach Pinewatch before 10 pm. After the sighting, check the time in your note at the home mailbox.
- On an older save, check the island name in the checklist and revisit Nat after her scallop letter.

# Archipelago 0.299.0 - A return to Reedhaven

Extract over 0.296.0, 0.297.0 or 0.298.0 in the existing game root. Keep existing assets and saves. This cumulative update includes the woodland notebook and Euan's introduction.

After meeting Euan, unclaimed survey rewards move Field notes to the top of the journal and add one optional checklist reminder. Visit the Reedhaven hide or the completed field hut. Payment clears the reminder. Field notes group ready, ongoing and paid work. The paid section shows lifetime survey earnings. Near the end of a survey Euan can suggest an island without naming the missing animal. Home surveys use the chosen island name.

Verified with the return, introduction, woodland and full story tests. Live Android layouts still need playtesting.

# Archipelago 0.298.0 - Euan’s field notes

Extract over the existing 0.296.0 checkpoint or 0.297.0. Includes the woodland notebook update. Keep the existing save and assets.

Euan asks to see your journal at the hide and invites you to keep recording wildlife. Earlier discoveries count. Show my journal displays the available reward at the hide or completed field hut. The payment button now sits above the list and Euan acknowledges your contribution. The existing milestone amounts and single-payment records are preserved. Players who have met Euan can show him the journal on a return visit. Pinewatch shows survey fees after you meet him.

# Archipelago 0.297.0 - The woodland notebook

Apply over the confirmed 0.296.0 checkpoint. Extract the files into the existing game root, keeping the other files and your save. This update includes dock-v26.js for the new walkable pier edge.

- Pinewatch woodland sightings count towards the existing 55-coin survey. Tap a creature for its field note and leave it in place. Take completed field notes to the Reedhaven hide. Old sightings, paid surveys and carried animals are preserved. Pine cones, feathers and mushrooms can still be dragged to the basket. New daily patches shuffle their positions.
- Seven neighbours have spoken questions, lunch follow-ups and more specific prompts during longer stories. Existing delayed replies and gifts keep their save keys. The bench plan and later exchanges no longer reference parents.
- Sixteen scenes share a top-left return control. Walking through a doorway still works. The pier ends with a timber beam and two mooring posts. The removed dock freezer no longer blocks movement.
- Checked a fresh journey through credits, the opening, timber and cooking interactions, delayed replies, post, the ferry bench and the woodland survey. The new qa/woodland-297.js runs with node qa/check.cjs . qa/woodland-297.js in the development tree. Isolated narrow-screen checks covered nine headers and the pier. Live Android interactions still need playtesting.

# Archipelago 0.296.0 - Back at the harbour

Extract the contents into the existing game root over 0.284.0 through 0.295.0. Keep the existing assets, save data and site address. This is a cumulative update, not a standalone game. Refresh after deployment and check version.json if the old interface persists.

## What changed

- The clock shows the coin balance. Timetable is restricted to the map and dock. The personal map mailbox stays home. The freezer opens from the home fridge, with existing contents preserved.
- Fish caught at home can go directly into the dock crate for a quoted 08:00 payment. Take them back at your home mailbox before collection. Eligible request fish keep their special action. Releasing keeps the discovery. No new catches are automatically released or marked for Bruce.
- Kit explains bait. The first two neighbour catches stay free. Crab pots use one coastal bait or one explicitly selected spare fish, showing the cheapest eligible fish and avoiding held items. Either option takes three hours. Existing pots still load.
- Backpack finds are grouped by category. Food actions stay in view. Fruit now reads Apple using the same save key. The pan can discover recipes independently of the selected card. Ingredient requirements share the available width.
- Katie has a longer introduction. Ben no longer gets a repeated introduction. Jamie's lunch, forestry and follow-up conversations fit together. The scallop shell holds loose change.
- A first timber lesson can be started in conversation. Hold the swing button and release in the green for two cuts, or tap for one. The tree falls at a fixed scale. The upright saw accepts drags across the saw panel and keeps the buttons. The workshop uses its doorway exit.
- Returning home during the wheel search gives a beach reminder. The checklist suggests the detector while waiting for Katie. Low needs can prompt a breakfast reminder on waking. Ferry journeys use night lighting, the dolphin surfaces periodically and fresh forage patches use staggered positions.

## Verification

The game logic tests include the opening, a fresh save through credits, timed and ordinary chopping, pot reload and retrieval, direct sale and single payout, requests, inventory stacks, kitchen mixing, board delivery and wildlife. New checks are in qa/harbour-296.js, qa/play-296.js and qa/timber-296.js. Run with node qa/check.cjs . qa/harbour-296.js from the game root, substituting the relevant test name.

Layout checks used isolated phone-sized renders. On a phone, check a long island name, the coin display, ingredient scrolling, the axe timing, live saw drag, ferry at night and returning from Pinewatch. Existing fruit is treated as apples. More fruit varieties, a full navigation and dialogue pass, the pier end and a wider audit of island-name references remain open.

# Archipelago 0.295.0 - Wildlife on the move

Extract over 0.284.0 through 0.294.0. Keep your existing save.

Shore and meadow animals remain visible while you choose a destination, walk and pass nearby. Taps go through to the map until you stop, when the animal can be observed again. Time windows and species rotations are unchanged.

Phone check - While a rabbit or seal is present, walk towards the shack and redirect midway. Stop and tap the animal to open its field note.

# Archipelago 0.294.0 - Gran’s good cups

Extract over 0.284.0 through 0.293.0. On the first visit to the shack, Hannah notices the familiar smell as she spots Gran’s cups. The four stops and unpacking choice are unchanged. Existing saves past the tour will not repeat it.

# Archipelago 0.293.0 - At the pier

Extract over 0.284.0 through 0.292.0. Replace matching files, including the assets folder contents. Existing saves continue.

The pier has a wooden rail, rope trim, paper meters, a float, and a sea-green reel control. Follow the yellow patch. It turns green when your held aim lines up. The kit, rod rack and ordinary catch buttons share the same palette. Request matches keep their gold highlight. Fishing mechanics are unchanged.

Checks - Rod switching, bait, reeling, catching, the Outbox and reload. The type and space check uses the game font at six portrait sizes. Browser and device appearance still need a visual check.

Phone check - Try the longest rod name, toggle watch mode, cast, reel, ease off during a run and check the keep button. Confirm that the watch button and the bucket remain accessible.

# Archipelago 0.292.0 - Salt and gold

Extract over 0.284.0 through 0.291.0. Replace matching files including appearance-v279.js and style.css. Keep your existing save.

Matching ordinary beach finds share one tile per type in the bag and chest. The lower-right badge shows quantities above one. Fish and animals retain individual records. Keys and protected finds remain separate. Moving one or all uses the original find records. Doubloons remain protected from sale and disposal and can be traded from both containers.

A compass-stamped doubloon and revised cleanup sprites appear on the coast. Updated hair outlines, skin shading, facial hair and eye highlights use the current character rig.

Phone checks - Find three doubloons, move one to the chest and buy the wheel with all three. Check the badge and the controls on a small screen. Try a dark skin tone with light and dark hair, then walk, speak and swing a tool.

# Archipelago 0.291.0 - A place saved

Extract over 0.284.0 through 0.290.0 and replace matching files. Keep your save.

Start the gathering in the clubhouse as before. If interrupted, open A light in every window in the journal while outside on your home island. Continue the gathering returns to the saved scene without another crossing. The clubhouse noticeboard still works. After signing, the guestbook leads into the existing ferry, morning and credits sequence.

Phone check - Leave after the photograph, reload at home, and use the journal to sign the guestbook. Close the game during the credits, resume and check the photograph and coin balance.

# Archipelago 0.290.0 - The other handle

Extract over 0.284.0 through 0.289.0. Keep your save.

Euan introduces Mini as a neighbour on Emberstone. At the basin only the people you haven't met introduce themselves. Following the dry channel records both meetings. Existing saves that have started this task receive the same credit. Mini points out the mineral flecks if you haven't recorded any. Supper recalls Ben's story about Euan and leads to the woodland bench.

On the repaired route the cottage cat days begin after supper, keeping Mini and Mona available through the spring story.

Phone check - Go directly to the basin on first arrival, follow the channel, then talk to both characters. Check their portraits and that neither repeats the introduction. At supper, check the hint about the bench.

# Archipelago 0.289.0 - Supper on a door

Extract over 0.284.0 through 0.288.0 and replace matching files. Existing saves continue.

Jamie and Ben explain the shelter and trolley during the saw lesson. They name both boats and recognise previous donations and stored doubloons. The project summary and checklist identify the suppliers. Ask Katie directly about Jamie’s order on a first visit after the briefing. The player still confirms the purchase.

Phone check - Take the saw lesson and check the speakers change as the brothers tell their story. Reopen Project. Check the prices match the boats and that the briefing does not repeat.

# Archipelago 0.288.0 - The usual place

Extract over 0.284.0 through 0.287.0 and replace matching files. Keep your existing save.

The guestbook entry changes the first kitchen visit and the conversation with Nat about the photograph. The woodland promise and your replies at the table carry into later visits and the journal. The breakfast invitation is open-ended. There is no deadline.

The game reads existing choices from the save. Previously completed conversations with Nat stay completed.

Phone check - After the credits, speak to Nat at the dock. Check that the portrait switches to your character for the reply. Visit Stuart at home on three different days and reread the kitchen journal.

# Archipelago 0.287.0 - The fare home

Extract over 0.284.0, 0.285.0 or 0.286.0. Replace matching files and keep your save.

Regular ferry destinations show fares. If short away from home, ask Nat for a free ride back through the usual confirmation. At home, Nat points you towards the mailbox crate. Its estimate updates as you pack or take things back. Money changes hands at collection. Late callers at home get morning pickup advice.

Phone check - With two coins after the timber recovery, try a crossing, then pack and remove a shell at the mailbox. Check the estimate and try an unaffordable onward route away from home. Confirm the free trip home.

# Archipelago 0.286.0 - After the storm

Extract over 0.284.0 or 0.285.0 and replace matching files. Includes the skipper reveal and woodland path from 0.285.0. No new save required.

The pier obstruction stops walking onto the fishing deck until cleared. Saves on the blocked deck return to the approach. The crab pots have a separate route. Beach and pool piles block their own footprints while leaving the cleanup activities accessible. Clearing each site restores its space.

The checklist shows separate beach and pool cleanup counts. Fishing guidance distinguishes clearing the pier, starting the neighbour gift and catching the last fish.

Phone check - Try reaching the pots before clearing the pier. Tidy part of the beach, leave and reload. Check the counts before finishing. Clear the pier and check the first fish updates the next step.
 
# Archipelago 0.285.0 - The woodland path

Install over the uploaded v0.284.0 checkpoint. Replace matching files and keep all others. Existing save keys, story flags, inventory, ferry rules and rewards are unchanged.

The skipper introduces the crossing without giving her name. At the dock she recognises the player from their grandparents' shack and the player remembers her yellow wellies. Her name appears after the player recognises her. Skipping the voyage still leads to the same conversation.

The northern lawn now has a sandy path running from the woodland fork. While the fallen branch is present, tapping the lawn or trying to visit an existing coop leads to the near side of the blockage. Lift it once to reopen both destinations. Loaded positions beyond the branch snap to a reachable spot. The hens still roam normally. The rest of the island retains free exploration.

Phone check - Use a separate fresh slot for the full crossing. Tap the hens before clearing the woodland, lift the branch, then tap the hens again. Save and reload and walk back to the dock. Built coops can also be selected directly by tapping the roof.

# Archipelago 0.284.0 - The bottom shelf

Extract over versions 0.277.0 through 0.283.0. Replace matching files and keep everything else. All updates since 0.277.0 are included. No new game is required.

The opening crossing frames this as a short visit with no return ticket. Packing for a week is a story detail. There is no departure deadline.

On a fresh save, look for two cups in the first shack conversation. Unpacking or keeping your clothes still moves or keeps the same items. Your first choice now changes a family journal entry, a conversation in the clearing and a moment at the clubhouse. Read The bottom shelf in Gran & Grandad again after the first ferry news. Existing saves beyond the tour keep their progress without guessing what they chose.

The checklist and beach reminder now follow the kit's actual location. Grandad's advice appears in Key items. The Pinewatch bulletin acknowledges fish already reserved or delivered.

Phone check - Try the shack on a fresh slot, keep the clothes in your backpack, then pick up the kit. Check the family journal before and after reading Nat's bulletin. Existing slots need no reset.
 
# Archipelago 0.283.0 - From shore to shore

Extract over 0.277.0 through 0.282.0. Replace matching files and keep everything else. This cumulative update preserves existing save keys, fares, route requirements and rewards.

After Pinewatch, open the journal and select From shore to shore. The page follows your current objective and keeps a short account of the crossings you have reopened. Older saves pick up from completed milestones.

At Reedhaven, Euan describes what the first ferry meant to him. The boardwalk tells you what to do with the timber you have. When you collect Euan’s carving at the field hut, you can let him make a copy of your heron photo for Mini. Nat carries it with the landing kit. The print keeps its original framing even if you improve your album shot. Look for it at Emberstone and at supper. Keeping the photo private gives the same reward and route. Existing saves past the field hut have no photo sent on their behalf.

Phone check - Try the hut after repairing the path, reload after accepting the carving, and open the journal before handing Nat the landing kit. Check that the route records the crossing only after delivery. Test the cottage and woodland cue after supper.

# Archipelago 0.282.0 - Friday at the hall

Extract over 0.277.0 through 0.281.0. Replace matching files and keep everything else. The package includes all previous updates from 0.277.0. Save keys and route requirements are unchanged.

During the third woodland visit, Stuart talks about the first Friday after the storm. Choose to help with tea or bring Grandad’s crossword. Finish the conversation to keep the promise. Leaving early lets you choose again. Both paths lead to the same ferry repair, with different moments at the landing and in the clubhouse. Players who have already finished the visit keep the original route without an invented promise.

The checklist gives separate cues for the overgrown path, tea, sandwiches and the skiff. No food or crossword item is required. At the home dock, after telling Nat about the ledge, use the cove notes to start or resume soundings. Mini and Nat respond to messages from earlier conversations.

Phone check - On the third visit, verify both choices fit below Stuart’s speech. Leave during a reply and return. Finish the visit, reload, and check the cove notes. At the home dock take a sounding, leave, then resume from the journal.

# Archipelago 0.281.0 - My sightings

Extract over version 0.277.0, 0.278.0, 0.279.0 or 0.280.0. Replace matching files and leave the rest of the game in place. This is a cumulative update. Save slots and travel rules are unchanged.

## A page to come back to

- Open a discovered fish or animal in Island collection and tap the star. Journal > My sightings has Recent and Favourites tabs. Recent shows one entry per species. Dates use the island clock. Older discoveries are available to star without guessing dates.
- New field notes remember the latest sighting and where and when you set a personal best. Island clues for undiscovered wildlife stay broad. Releasing a catch elsewhere no longer counts as spotting it there. Existing historical locations are preserved.
- Once you know Euan and have a favourite, choose Show a favourite from my journal in his chat. He has a story about his first roll of film. These conversations are optional and never transfer items or change quest rewards.
- Leaving the pier shows each species, number caught and largest size this visit. Tap a row to see the field note or star a catch. The recap includes released fish and lists your current bucket total separately.
- Larger flatfish, gurnard and haddock fit the catch card more comfortably. Prawn and crab portraits have extra space to move.

## Phone checks

Try a catch with motion on and off. Tap the catch to skip, then check its field note in the recap. Star it, return, stay on the pier and catch another fish. Close the game, reload and check the star, best and latest sighting. At Euan's next chat try a favourite and check the fish remains yours.

# Archipelago 0.280.0 - Look what I caught

Extract over 0.277.0 through 0.279.0. Replace matching files and preserve other files. Includes The return ticket and the skin and clothing corrections.

The catch panel plays a short lift onto the dock with your character and the species caught. Tap the picture to skip to the fish. The existing buttons work throughout. Turning off ambient motion or enabling reduced motion skips the replay. The catch is recorded before the animation starts.

The field guide uses 31 new close-up sprites alongside 15 existing detailed sprites. Open a discovered species to see its idle motion. Photos stay still and roaming visitors keep the smaller map artwork. No changes to save keys, fishing difficulty or inventory rules.

# Archipelago 0.279.0 - Skin and clothing

Extract over 0.277.0 or 0.278.0 and replace matching files. Keep other files. This includes The return ticket.

The player renderer now separates clothing and skin using native pose coordinates, including the knees, moving arms and hands. The original player atlases are unchanged. No save conversion is required.

# Archipelago 0.278.0 - The return ticket

Extract over checkpoint 0.277.0 and replace matching files. Keep all other files.

Nat remembers A penny crossing on the ferry home. Stuart remembers Under the tarpaulin at the clubhouse table. Finish either conversation before the gathering begins. Each has two possible outcomes. The clubhouse photograph preserves these moments under Things I want to remember. Existing gatherings and completed endings keep their original memories. No new requirements or changes to save slots.

# Archipelago 0.277.0 - A penny crossing

Extract over 0.253.0 through 0.276.0. Replace matching files and keep all other files.

After completing Pinewatch’s timber project, revisit the home beach, rock pools and crab pots. Three fragments can turn up in any order. Earlier shore stories take priority on the same pickup. Read A penny crossing in the journal, then stay for a chat with Nat. Two replies lead to different keepsakes in the journal. No inventory space, deadline or main quest requirement.

# Archipelago 0.276.0 - Enough for the fixings

Extract over 0.253.0 through 0.275.0. Replace matching files and keep all other files.

After the Pinewatch briefing, the dock crate shows how far your balance and packed sales go towards the 18 coins for Katie’s bundle. The fixings objective accounts for the morning payment. Fish worth more at the trader show the alternative offer before packing. Sale prices, collection time, protected items and story costs are unchanged.

# Archipelago 0.275.0 - Finding the rhythm

Extract over 0.253.0 through 0.274.0. Replace matching files and keep all other files.

Pinewatch keeps the first two boards at ten movements each. Further boards need six movements, or four with the bench brace. The saw cue counts down remaining movements while cutting. Existing saves use boards made, including sold and donated boards. Partly cut boards keep their percentage. Timber yields and prices are unchanged.

# Archipelago 0.274.0 - A bookmark for the morning

Extract over 0.253.0 through 0.273.0. Replace matching files and keep all other files.

Each of the four final morning passages and the credits saves a bookmark. Open A light in every window in the journal on your home island, or read the clubhouse guestbook. Resume at the furthest page reached or replay the ferry home. Replaying keeps the bookmark. Continue island life finishes the story and clears it. Earlier saves without a bookmark keep the original ferry option.

# Archipelago 0.273.0 - Spare boards

Extract over 0.253.0 through 0.272.0. Replace matching files and keep all other files.

Reedhaven and Stuart’s landing now account for the last board in a partly sawn log. If you need to chop and all marked pines are growing back, the objective gives the first available date. Emberstone uses the same date for unsawn timber. Euan’s first photo remains available before you bring spare boards. No changes to costs, inventories or saves.

# Archipelago 0.272.0 - The last piece

Extract over 0.253.0 through 0.271.0. Replace matching files and keep all other files.

The starter rod objective, route label and rod card track outstanding materials. The quest hint adapts to the tools still needed. With all three pieces collected the rod card points to Backpack > Craft. Existing saves use their recorded finds.

# Archipelago 0.271.0 - Between friends

Extract over 0.253.0 through 0.270.0. Replace matching files and keep all other files.

Six optional conversations in Pinewatch, Emberstone and at the dock. After the second visit with Stuart and the first ordinary overheard conversation for a pair, look for the dots when both neighbours are together on another day. Join in or smile and carry on. Return at least two game days later to hear how things turned out. The Overheard journal keeps your version of events. No quest, time limit or item cost.

# Archipelago 0.270.0 - Under the tarpaulin

Extract over 0.253.0 through 0.269.0. Replace matching files and keep all other files.

Stuart helps Nat with Friday deliveries. His second visit and the gathering reflect their friendship. After two visits, stay for a chat with Stuart and guess what Nat is carrying. Come back on a later game day for the answer. Both routes leave a memory under Friendships. Existing saves qualify. The game is optional and costs no items or coins.

# Archipelago 0.269.0 - After the post

Extract over 0.253.0 through 0.268.0. Replace matching files and preserve other files and saves.

Each of the six optional neighbour letters opens a conversation after you read the reply. Stay for a chat with the sender. Choose one of two replies or leave the question for another visit. From the following game day, talk to the same person or the neighbour involved to hear the outcome. Old letters indicate who to speak to. The Friendships journal remembers what you said and what happened.

Existing completed letters qualify. No additional story requirements, deadlines or changes to friendship stars.

# Archipelago 0.268.0 - The morning collection

Extract over 0.253.0 through 0.267.0. Replace matching files and preserve other files and saves.

Open the dock crate via your home mailbox. Pack carried fish, eligible rock pool catches and beach finds. Standard shop prices apply where available. Trader-only items use the trader price. Items can be taken back before 08:00. The latest collection appears under Dock sales in your journal. No new map object or travel requirements.

Ordinary beach pickups show the number in your bucket and flag first discoveries. Story discoveries may display their own message instead.

# Archipelago 0.267.0 - Put the kettle on

Extract over 0.253.0 through 0.266.0. Replace matching files and preserve other files and saves.

Optional discoveries at the kitchen cupboard and behind the chest. Stuart talks about his promise on the second visit. The ferry bench uses the brothers’ existing project and board cost. Completed bench and second visit memories are available to returning players in Gran & Grandad.

Nat can write again after her scallop reply and the blue tin. Mona writes after supper and the wooden spoon memory. Accept each letter before looking for glass or cooking at home. Return to the mailbox to read the discovery and send your notes. No deadlines or extra inventory cost.

Gran’s envelope is behind the clubhouse invitation and in the journal once the invitation has been opened. Read it before starting the gathering for an extra moment. A gathering already in progress keeps its original memories.

# Archipelago 0.266.0 - Letters across the water

Extract over 0.253.0 through 0.265.0. Replace matching files and preserve other files and saves.

Four optional letters arrive at home at least four days apart as you get to know Nat, Euan, Jamie and Mini. Leave requests for later or accept them to add a side request. New finds and observations count even for previously recorded species. Open the letter to send your notes. Nothing leaves your inventory. Replies arrive on a later day at home and stay with the original in Old letters.

The final gathering remembers Nat’s completed correspondence. No change to story requirements or existing postal deadlines.

# Archipelago 0.265.0 - Beyond the hide

Extract over 0.253.0 through 0.264.0. Replace matching files and preserve other files and saves.

The first heron photograph offers a conversation with Euan about the flooded boardwalk. The story marker leads back to Euan even with a borrowed camera open. The camera purchase remains optional.

Nat’s harbour conversation now reflects the second woodland meeting. The guide points out a blocked woodland path and the journal route back to the final guestbook entry.

# Archipelago 0.264.0 - Washed ashore

Extract over 0.253.0 through 0.263.0. Replace matching files and preserve other files and saves.

Four distinct piles mark the beach, woodland, rock pools and fishing pier. Each has three smaller pieces nearby. Clearing the main obstruction or finishing the local shore cleanup clears its surrounding debris. Existing saves use the same cleanup progress. No new pickups or tasks.

# Archipelago 0.263.0 - After the storm

Extract over 0.253.0 through 0.262.0. Replace matching files and preserve other files and saves.

Larger storm piles mark the woodland and pier paths, beach and rock pools. The first cleanup at each shore now begins with a personal remark. Partial or completed cleanups keep their progress. Furniture preview outlines use solid green for valid placements and dashed red for blocked ones.

# Archipelago 0.262.0 - Watching the shallows

Extract over 0.253.0 through 0.261.0. Replace matching files and preserve other files and saves.

Fishing Kit restores individual fish cards with requirements and readiness for recorded species only. Observation mode explains how to watch and return to casting. Things I’ve learnt now includes changing rods and using the eye button.

# Archipelago 0.261.0 - Reading the water

Extract over 0.253.0 through 0.260.0. Replace matching files and preserve other files and saves.

Nat and Euan remember your replies about weather and wildlife photography. Return another day to hear the follow-up. Mini explains gathering and payment in conversation when the basket is her only topic. Other topic choices remain available.

# Archipelago 0.260.0 - Back on the dock

Extract over 0.253.0 through 0.259.0. Replace matching files and preserve other files and saves.

The question about the stranger is now part of the ordinary dock dialogue. Nat remembers her promise when her reply appears. Existing memories remain intact.

# Archipelago 0.259.0 - The low tide post

Extract over 0.253.0 through 0.258.0. Replace matching files and preserve other files and saves.

After the Pinewatch route opens, beachcombing at home may uncover a request for a riddle. Choose a question in the journal. Check pots at home on a later day for a reply. Regatta discoveries take priority. The beach find and normal pot contents are unaffected.

# Archipelago 0.258.0 - Word gets around

Extract over 0.253.0 through 0.257.0. Replace matching files and preserve all other files and saves.

Three optional conversations follow making a board, delivering herbs or rediscovering the named boat. Each pair needs an earlier encounter and a quiet moment together. Each follow-up becomes eligible at least two game days later and reflects whether you joined in. Existing dialogue can take priority. The missing sprig exchange now waits for the common name discovery.

Journal > Overheard shows the newest conversations first with dates and filters for places already heard. No new quest markers, rewards or travel requirements.

Phone review - check the speech bubbles in busy locations and the journal filters with longer player names.
 
# Archipelago 0.257.0 - A return crossing

Extract over 0.253.0 through 0.256.0. Keep other files and saves.

The foreground follows the rail edge, both raised post caps and the two straps without covering Nat's jacket with cabin paint. The ferry test checks the posts and the jacket edge separately.

After naming the Rock Pool Regatta boat, return to the home pools or haul a pot on a later day for a one-time journal update. Boats named on older saves qualify on the next visit. No change to catches, inventory or story gates.

Phone review - watch Nat cross both posts, pause at the rail and return to the door.

# Archipelago 0.256.0 - On deck

Extract over the 0.253.0 checkpoint or either later update. Replace matching files and keep all other files and existing saves.

The ferry lifebuoy hangs outside the rail on two straps. The cabin door retains its window as it opens. The cookbook filters known recipes by ingredients on hand, counts missing portions and lets you clear an uncooked pan for free. Try ingredients gives clues without naming new dishes. Decorating mode shows placement advice and supports undoing the last move before leaving the session. Putting a piece away clears the move history.

Phone review - watch Nat leave and re-enter the cabin, filter recipes with a partially filled pan, rotate a piece of furniture and undo a move. Check touch targets near the bottom of the room.

# Archipelago 0.255.0 - Clear skies

Checkpoint 0.253.0. Extract this update over the installed checkpoint and keep all other files and saves.

Ferry and landing sprites use the normal eye animation. The moustache leaves an extra pixel gap at ferry scale. The HUD now includes the whole apple and droplet. Includes the camera and herb updates from 0.254.0.

Phone review - check the ferry and arrival with a customised character, both HUD meters and the reduced motion setting.

# Archipelago 0.254.0 - Field companions

Checkpoint 0.253.0. Extract this update over the installed checkpoint and keep all other files and saves.

Euan explains when to lift your finger. Camera cues follow the viewfinder. Mona's basket gives island clues and Mini explains regrowth. Full herb pouches allow a one-for-one swap from spare stock. The current basket quantities are protected after the basket has been opened. No changes to camera rewards or plant locations.

Phone review - drag and release on Reedhaven, check the shutter cue and review the first sprig and a full pouch.

# Archipelago 0.253.0 - With the grain

Extract over 0.222.0 through 0.252.0. Keep other files and saves.

Jamie explains the pause between swings. Five swings store two logs. Ben demonstrates the grip and the Up and Down option in dialogue. The workbench shows the next direction, which board is being cut and when another log is needed. Journal reminders match the yield. No changes to timber costs or rewards.

Phone review - alternate the buttons, drag the handle, pause after the first board and reopen the bench. Check the controls with a short screen.

## Remaining work in suggested order

1. Check how the first camera and herb activities teach their controls.
2. Check story continuity, quest prompts and returning to a save mid-task. Play through without DEV shortcuts from arrival to the clubhouse gathering, credits and free play.
3. Review phone layouts, touch controls, sound and vibration. Test the Coastal Nine for shot distance, putting and pacing.
4. Check normal ferry access and remove development travel for the release build. Verify saves and offline updates.
5. Later ideas include optional shore discoveries, additional friendship conversations, island-specific HUD art with shared controls and multi-island golf.

# Archipelago 0.252.0 - A little patience

Extract over 0.222.0 through 0.251.0. Keep other files and saves.

Crab pots show the remaining in-game time, with the full three hours unchanged. A pot already in motion takes priority on return, then a ready pot. The bait menu names food, shows stock and explains the cost. The journal covers braking and hauling.

## Remaining work in suggested order

1. Check how the first timber, sawing, camera and herb activities teach their controls.
2. Check story continuity, quest prompts and returning to a save mid-task. Play through without DEV shortcuts from arrival to the clubhouse gathering, credits and free play.
3. Review phone layouts, touch controls, sound and vibration. Test the Coastal Nine for shot distance, putting and pacing.
4. Check normal ferry access and remove development travel for the release build. Verify saves and offline updates.
5. Later ideas include optional shore discoveries, additional friendship conversations, island-specific HUD art with shared controls and multi-island golf.

# Archipelago 0.251.0 - Under the stones

Extract over 0.222.0 through 0.250.0. Keep other files and saves.

Beach Help follows cleanup progress. A reminder appears in the journal during partial cleanup. Rock pool tips unlock when the last piece is bagged. On a first encounter the creature stays still for at least five seconds. Later encounters keep normal timing.

Phone checks - open Help during cleanup, drag the final piece into the bag, slide a stone and drag a creature to the bucket. Check the hints on a small screen.

# Archipelago 0.250.0 - At the pier

Extract over 0.222.0 through 0.249.0. Keep other files and saves.

The pier shows your rig, observation mode or reeling cue. Select Kit then Rods to compare your rods. Katie's upgrade hints follow project progress. Unrecorded fish keep their kit requirements secret. No change to fishing difficulty or prices.

Phone checks - compare rods, try observing and cast with the last bait portion. Check header width while reeling.

# Archipelago 0.249.0 - Market day

Extract over 0.222.0 through 0.248.0 and replace matching files. Keep all other files and existing saves.

Shared harbour colours and trim for shops, mailbox, kitchen and checklist. Standard shop rows explain coin shortfalls and inventory limits. Short screens use one scrollable ingredient row. Prices and recipes unchanged.

Phone review - swipe through ingredients, add and remove one, check Cook, open mail and review the checklist. Test a purchase with a full pack.

# Archipelago 0.248.0 - Packed for the crossing

Extract over 0.222.0 through 0.247.0 and replace matching files. Keep all other files and existing saves.

Warm storage trays, contrasting empty slots and a green active pocket. The backpack uses four columns below 375 CSS pixels and six otherwise. Selection ticks sit opposite category icons. The active selection control explains how to deselect stacks. Fish saved for a live request display the goal tag. No changes to storage capacities.

Phone review: long press and scroll a full container, move stacks, check delivery highlights and return to the Key items pocket.

# Archipelago 0.247.0 - Harbour conversations

Extract over 0.222.0 through 0.246.0 and replace matching files. Keep all other files. Existing saves supported.

Timber frames, warm paper, green speaker labels and sprigs on reply buttons bring conversations and journal menus closer to the harbour HUD. Compact layouts give dialogue the full card width. Longer conversations and replies share one scrolling area that returns to the top for each new line. Letters and newspapers retain their own stationery.

Phone review: drag through a long conversation and select the last reply. Check journal, inventory and specialist menu layouts.

# Archipelago 0.246.0 - Harbour lookout

Extract over 0.222.0 through 0.245.0 and replace matching files. Keep all other files, including existing saves.

One shared harbour header with timber, leaves and a rope rail, illustrated status icons and a perched gull. The gull blinks, turns and occasionally stretches its wing. Scene animation off or reduced motion makes it rest. Decorative canvases ignore touches. No change to island progression, button actions or saves.

Phone checks: title width, menu, checklist badge, collection and backpack taps, and return from a ferry crossing.

# Archipelago 0.245.0 - Watching the ripples

Extract over 0.222.0 through 0.244.0 and replace matching files. Keep other files and existing saves.

The first walk to the end of the fishing pier after updating triggers a passing thought about ripples. Casting controls remain in Things I’ve learnt. Kit now includes Rods before the bait unlock too. Select an owned rod between casts.

Phone check: check the thought against the water and the timing of the first ripple.

# Archipelago 0.244.0 - Things I’ve learnt

Extract over 0.222.0 through 0.243.0. Replace matching files and keep all others. Existing saves supported.

First-use guidance for fishing, crab pots, the notebook, cooking and photography. Help during rock pool cleanup repeats the current task. The journal now includes Things I’ve learnt, with reminders tied to progress. Saved catches point back to the dock mailbox.

Phone review: check the first cast, cooking message, journal scrolling and pot controls on a narrow screen.

# Archipelago 0.243.0 - Through your lens

Extract over 0.222.0 through 0.242.0. Replace matching files and keep all others. Existing saves supported.

Look for Photographed on a species in the field notebook. Open its card to see your saved pictures, island, in-game date and any special moment. Arrows appear when multiple saved photographs exist. Purchased prints remain separate. The album still keeps its usual selection of shots.

Phone review: check image cropping, arrow spacing and scrolling back to the collection.

# Archipelago 0.242.0 - Island notes

Extract over 0.222.0 through 0.241.0. Replace matching files and keep all others. Existing saves supported.

The field notebook lists visited islands on species and herb cards. Undiscovered species keep their identity hidden. Timing, gear and interaction hints are removed from the species cards. Recorded species retain field notes and available measurements. Little finds appears in the journal after collecting a coastal find or mineral.

Phone review: tap an unknown entry, check long island names and return to your previous page.

# Archipelago 0.241.0 - The Rock Pool Regatta

Extract over an existing 0.222.0 through 0.240.0 installation. Replace matching files and keep all others.

Once Pinewatch opens, catch a creature in the home rock pools and haul a home crab pot in either order. Even an empty pot counts. Read Shore finds in the journal and name the boat. This optional journal story uses no inventory space and does not affect ferry or quest progress. Test notification timing and journal layout on a phone.

# Archipelago 0.240.0 - For the post

Extract over an existing 0.222.0 through 0.239.0 installation, replacing matching files. Keep other files. No new save needed.

Choose Save for request on a qualifying mackerel (25 cm or longer). If the fish was going to the neighbours, choosing the request means another fish is needed for their gift. The chosen fish stays in your bucket until you pack it at the dock mailbox. Automatic packing prioritises it even after reloading. Cooking and sales skip the saved fish while its request is live. Fish marked for sale no longer count as available for post.

Phone review: check catch button spacing, the neighbour choice and the return to the dock mailbox.

# Archipelago 0.239.0 - Turning tide

Extract over 0.235 through 0.238 and replace matching files. Existing saves supported.
Beach-first guidance, separate optional cleanup list, daily sand and tin memory, new finds, request and sale wording, Nat reunion, paired fish closeups, fireflies, title hens, beard options, fringe shading, warmer HUD and audio cues.
Phone review: marker priority, tin detector, hair outlines, action sound balance and catch screen. Request catches still need packing in the mailbox. Existing beaches may need one new morning.

# Archipelago 0.238.0 - Island colours

Extract one cumulative update over the matching checkpoint (226–237 or 222–225). Replace matching files. No new save required.

Five alternative cuts gain strand shading. The wavy bob is unchanged. Home, workshop and cottage get pixel roof markers. Four harbour horizons and fishing shorelines now feature island details, with ambient motion outside the casting area.

Phone checks: compare hair in dialogue, building marker spacing, and coastal motion at the dock and while casting.

# Archipelago 0.237.0 - A fair price

Extract the smaller update over 0.226 through 0.236 or the larger one over 0.222 through 0.225. Replace matching files. No new save required.

Choose what to sell at Katie’s or Bruce’s boat. Select carried items leaves chilled stock alone. One qualifying item per active request and a piece of driftwood for the landing kit stay out of ordinary sales. Bruce can buy fish set aside for him even after refrigeration. Jamie’s fixings appear at the top of Katie’s shop until delivered. Starter balance, fares, fish prices and rod mechanics unchanged.
Phone checks: select individual items, scroll a full sale list and judge the starter rod after the two neighbour catches.

# Archipelago 0.236.0 - The return crossing

Extract the smaller update over 0.226 through 0.235 or the larger one over 0.222 through 0.225. Replace matching files. No new save required.

Regular ferry: Mon, Wed, Fri and Sun 08:00 to noon. Call Nat at the dock from 08:00 until just before 21:00. A call reserves an hour of boarding beginning one hour later. Wait at the phone or return later. Regular postal rounds stay separate. Use the guest bed on Stuart’s island or camp at other away docks after hours. The survey skiff is independent. No DEV button or prototype caption. Player speech uses anchored mouth shapes with pauses.
Phone checks: Nat’s approach after waiting, phone button reach, and player dialogue at normal speed.

# Archipelago 0.235.0 - Around the table

Extract the smaller update over 0.226 through 0.234 or the larger one over 0.222 through 0.225. Replace matching files. No new save required.

After the credits use Today on the clubhouse board. Six short conversations rotate daily with Jamie and Nat. Choose one response per day. Revisit to see the exchange and tomorrow’s event. Stuart has a reply at home for each of the last six visits, oldest first. No cost, required attendance or checklist entries.
Phone checks: noticeboard reach and readability of replies at Stuart’s house.

# Archipelago 0.234.0 - The clubhouse cookbook

Extract the smaller update over 0.226 through 0.233 or the larger one over 0.222 through 0.225. Replace matching files. No new save required.

After the credits use the clubhouse noticeboard to start an optional recipe collection. Choose one of two existing recipes at each of Pinewatch work yard (Orders), Reedhaven field hut and Emberstone cottage. Read the pages with Stuart at the board. The kitchen learns any missing recipes. No food or coins required.
Phone checks: check the dish icons on the paper and access to the cookbook on a full noticeboard.

# Archipelago 0.233.0 - Before the ferry comes in

Extract the smaller update over 0.226 through 0.232 or the larger one over 0.222 through 0.225. Replace matching files. No new save required.

At Stuart’s clubhouse accept Nat’s invitation, then choose Help decorate the hall. The neighbours supply the materials. Preview three patterns and change your mind until the gathering begins. Each has its own conversation, hall decoration and keepsake photograph. Joining directly still works. Gatherings already underway or completed are preserved.
Phone checks: check the size of the three previews and the flags above the clubhouse window and in the photograph.

# Archipelago 0.232.0 - Two mugs

Extract the smaller update over 0.226 through 0.231 or the larger one over 0.222 through 0.225. Replace matching files. No new save required.

Mini names your island at supper. At the woodland bench, the first story you share in a completed meeting comes back on Stuart’s third visit. You can ask about him instead. Earlier meetings are not reset.
Phone checks: check topic buttons at the bench, hood reveal timing and the pause over tea.

# Archipelago 0.231.0 - Birds of a feather

Extract the smaller update over 0.226 through 0.230 or the larger one over 0.222 through 0.225. Replace matching files only. No cleanup or new save required.

After the timber project and field hut, ask Euan about Mini’s knife. Visit Pinewatch work yard > Orders for a free offcut, then return to the hut. Once the spring runs again, take the carving to the cottage. Your choice changes the flower bed, journal and Euan’s next greeting. No boards, pack slots or deadlines.
Phone checks: check button reach in a busy field hut and cottage, and visibility of the bird beside the flowers.

# Archipelago 0.230.0 - A spare chair

Extract the smaller update over 0.226 through 0.229 or the larger one over 0.222 through 0.225. Replace matching files only. No cleanup or new save required.

The gathering remembers prior visits by Jamie, Mini and Stuart, Nat's childhood conversation, the leaf boat and Euan's photo project. No optional quest is required. Your chosen guestbook entry changes the woodland farewell. After credits open the clubhouse photograph and expand Things I want to remember. Older completed saves retain their original photograph and entry.
Phone checks: read the photograph scene and check access to the guestbook buttons. Check the pacing between the last line under the tree and the credits.

# Archipelago 0.229.0 - An ordinary afternoon

Extract the small update over 0.226 to 0.228, or the larger one over 0.222 to 0.225. Replace matching files. No cleanup required.
Your island name follows you through quests, letters, conversations, travel and the journal. Old Rayne Isle is the default.
Jamie, Mini and Stuart can call between 13:00 and 18:00 after Nat’s bench follow-up, restoring the spring and sharing supper, and finishing the leaf boat story respectively. These are optional, one per day, no deadline. Completed visits appear in Afternoon visitors in the journal.
On phone: check the guest tap position and portrait, long island names and journal wrapping.

# Archipelago 0.228.0 - The first ferry

Extract one overlay into the repository root. Use the small one over 0.226 or 0.227, or the full update over 0.222 to 0.225. Replace matching files only. No cleanup required.
The original Playful Summer Ukulele theme returns for the opening crossing and landing, respecting track preferences. Normal island music follows.
Optional chapter: once the timber yard and spring are restored and you have met Stuart, speak to him at his house. Visit the woodland bench at home, then tell him what happened. No deadline or required items.
Phone: check the opening cue, both music levels, leaf movement and the return conversation.

# Archipelago 0.227.0 - Travelling light

Use one overlay: the small one for 0.226, or the cumulative one for 0.222 to 0.225. Extract into the repository root and replace matching files. Leave all other files in place. The main script and stylesheet now use version query strings instead of duplicate filenames.

Optional cleanup after verifying 0.227 online: open Git Bash in the repository root.
Preview: bash qa/archive-old-builds.sh
Move: bash qa/archive-old-builds.sh --archive

The script moves unchanged, tracked game-v0.*.js and style-v0.*.css files older than 0.226 to a separate backup folder beside the repository. It keeps 0.226 for rollback. Review in GitHub Desktop before committing. Restore by copying the archived files back. Moving files does not shrink Git history or free local disk space until the backup is moved off the drive. Leave historical ZIPs alone while the ZIP publishing workflow is enabled.

# Archipelago 0.226.0 - A seat by the ferry

Extract over 0.222 through 0.225, keeping other files. Includes all music and story changes since 0.222.
After the timber project, Stay for a chat with Jamie or Ben at Pinewatch. Ask about a seat by the ferry, then give either brother one spare board. Check the home dock the following day and chat to Nat. Three new optional overheard conversations appear as neighbours respond to progress.
Keep screen awake defaults on during play where supported. Hidden pages and the title menu release the lock. Rowie surf attempts to start automatically; browser autoplay policy, system power settings and sound preferences still apply.
Phone checks: test a cold launch, idle on the island past your screen timeout, switch away and return, and check bench placement.

# Archipelago 0.225.0 - Across the water

Extract over 0.222 through 0.224. Keep all other files. Includes Yellow wellies and Return visits.
In Stay for a chat, try Jamie's younger pines, Ben's pencil marks, Mini's dotted lines, Mona's doorstep or Stuart's coat. Reply, sleep, and ask the other member of the pair (or Stuart himself) for a chat. No deadlines. Read follow-ups appear in Friendships.
Music: 10 additions to the original three. Old Rayne, Pinewatch, Reedhaven, Emberstone, Stuart's island, woodland, nights and golf use different pools. The numbered MP3 names retain the Pixabay IDs. Credits and audio settings list artists. Keep source licences separately.
Phone checks: launch online first, check music changes between islands, background and resume during a fade, then test offline after the installation finishes.

# Archipelago 0.224.0 - Yellow wellies

Extract over 0.222 or 0.223. Keep other files. Includes Return visits.
Fresh arrival: Nat recognises the player through a childhood memory. A reply changes the ferry bulletin, a friendship note and an optional conversation. Existing saves: ask Nat about yellow wellies through Stay for a chat. No mandatory restart or change to the two-fish gate.
Phone check: try the arrival in Story test with your own name. Check expression, choice sizing and return to the dock.

# Archipelago 0.223.0 - Return visits

Extract over 0.197.0 through 0.222.0. Keep other files.
Nat mentions Euan’s photograph once per save after the credits. Installed game assets use this build’s cache; failed home page loads fall back to the installed page. Update checks stay live.
Tests use simulated game state and a simulated service worker. Check offline launch and audio on a phone after one full online launch.

# Archipelago 0.222.0 - An ordinary morning

Extract over 0.197.0 through 0.221.0. Keep other files.
After the credits, look behind the clubhouse photograph or in the journal under Stuart’s kitchen table. Talk to Stuart at his house on three different days for breakfast or tea. No deadline, ingredients or particular guestbook choice required. Replies stay in the journal. You can still drop by afterwards.

# Archipelago 0.221.0 - Back on the course

Extract over 0.197.0 through 0.220.0. Keep other files.
Golf retains a round during the current session, including the first hole, a ball in flight and putter selection. Reloading the page still ends the session. Five alternative haircuts have revised detailing and face shading.

# Archipelago 0.220.0 - From pan to pine

Extract over 0.197.0 through 0.219.0. Keep other files.
Tap known recipe ingredients to add portions. Counts show the amount in the pan. Regrowing trees show a return date. Saw strokes scale with handle size, and reopening resets the direction without losing progress. Fast swipes count in the river bowl.

# Archipelago 0.219.0 - Along the shore

Extract over 0.197.0 through 0.218.0. Keep other files.
Fishing selects the nearest live ripple on press. Beach and rock pool debris lift above your finger, snap to the bag and show a green tick when ready to release. Tapping still works. A cancelled drag or missed drop leaves the item in place.

# Archipelago 0.218.0 - One Euan wide

Extract over 0.197.0 through 0.217.0. Keep other files.
In dry daylight, watch the restored shores, fence, boardwalk flowers and spring garden for four ambient visitors. Euan alternates his observation spots on eligible return visits. Each pair has a third optional conversation after repairs and the previous two exchanges, on separate days. No new checklist requirements.

# Archipelago 0.217.0 - Two spare boards

Extract over 0.197.0 through 0.216.0. Keep other files.
Pinewatch tracks missing boards even after both deliveries. The checklist recognises Bruce when his trade is ready and Katie is away. It shows the shortfall for Katie’s 18-coin bundle and stops counting spent doubloons after a trade. Ben mentions the two spare boards before Reedhaven.

Automated route coverage: fresh profile with DEV off, two simulated catches, ferry gates, both timber lessons, three pines, six logs, twelve boards, cancelled and confirmed donation, generating doubloons, trading, budget boundary, both parts, celebration, onward travel and the later story through credits. The harness advances time, supplies pickups, positions, coins and some chapter states. Separate checks exercise the boardwalk, field hut, kit, supper and woodland. This is not a continuous phone playthrough.

# Archipelago 0.216.0 - Two mugs

Extract over 0.197.0 through 0.215.0. Keep other files.
Stuart and the player share a quieter exchange over tea. Short narration appears without speaker names or portraits. The gathering thank-you uses the chosen name. Fixed default-name references in the sunset, medicine notebook, loading text and guest room.

# Archipelago 0.215.0 - Somebody was expecting me

Extract over 0.197.0 through 0.214.0. Keep other files.
Stuart’s second woodland visit, a conversation at his cottage and the gathering share a story about being expected. Completing the new tea conversation adds an optional Two mugs guestbook entry. Older saves past that visit keep the original fridge question and gathering dialogue.

# Archipelago 0.214.0 - The little boat

Extract over 0.197.0 through 0.213.0. Keep other files.
Mini and her gran explain the empty basin. Return to the basin for directions reflecting the stones still in place. After supper, find the woodland conversation under Supper at the cottage in the journal, even after a reload.

# Archipelago 0.213.0 - All ten fingers

Extract over 0.197.0 through 0.212.0. Keep other files.
Euan explains what Nat needs to reopen Emberstone. The checklist directs you to unsawn timber, driftwood, home crafting or the ferry based on your supplies, including stored materials. Handing over the kit does not buy a crossing.

# Archipelago 0.212.0 - A seat saved

Extract over 0.197.0 through 0.211.0. Keep other files.
Return to the clubhouse noticeboard to resume the gathering after leaving or reloading. Follow the checklist from Nat’s invitation through choosing a memory. Once written, read the entry at the clubhouse table or in the journal on your home island.

# Archipelago 0.211.0 - The long end

Extract over 0.197.0 through 0.210.0. Keep other files.
On return visits beneath the old tree, tell Gran and Grandad about Pinewatch timber, Reedhaven, supper with Mini and Mona or Euan’s photo study. Read them again in the journal. The last story shared colours the gathering, but none is required.

# Archipelago 0.210.0 - Two views of the water

Extract over 0.197.0 through 0.209.0. Keep other files.
The wetland study now appears in the checklist. After noting the dragonfly at the restored bank, take heron and dragonfly photos to Euan at the field hut. Borrow his camera or use existing pictures. Mini and her gran disagree on the best way to deliver the sedge.

# Archipelago 0.209.0 - Mini’s missing markers

Extract over 0.197.0 through 0.208.0. Keep other files.
Optional: ask about the empty pots at the Emberstone basin or herb basket. Pan twice at Reedhaven, gather marsh leaf and return to the cottage. The spring supper stays independent.

# Archipelago 0.208.0 - Spare boards

Extract over 0.197.0 through 0.207.0. Keep other files.
Sell surplus boards while retaining two for repairs, or choose to sell all. The checklist follows the loaded log and outstanding board count. Euan gives directions after the channel clears. Returning to Reedhaven or Emberstone no longer waits for Pinewatch artwork.

# Archipelago 0.207.0 - Under the hood

Extract over 0.197.0 through 0.206.0. Keep other files.
Stuart’s hood frames his eyes. A full moustache joins his beard. Mona’s directions to the woodland bench set up a shared memory over tea.

# Archipelago 0.206.0 - The stone cottage

Extract over 0.197.0 through 0.205.0. Keep all other files.
Stuart uses the player sprite system with his own hood, mantle, boots and clasp. His cottage now has stone walls and a timber floor. Ask Jamie about Ben or offer Nat tea in the clubhouse during regular visits.
Review on phone: hood reveal, cottage scale and the visitor exchanges.

# Archipelago 0.205.0 - Two rooms on the hill

Extract over 0.197.0 through 0.204.0. Keep other files.
DEV > Stuart’s island · Walking tour. Stone cottage: reading corner, kitchenette, guest nook and lamp. Clubhouse: tea counter, shared table and noticeboard. Both use normal room navigation. Story interactions require a regular visit.
Phone checks: tap targets around the beds and the hall table, and lamp visibility at night.

# Archipelago 0.204.0 - Stuart’s island

Extract over 0.197.0 through 0.203.0. Keep other files.
From the overworld choose DEV > Stuart’s island · Walking tour. Visit the cottage, bench, hall and landing. Use End tour outside to return. Story actions and overnight stays require a normal visit.

# Archipelago 0.203.0 - Two chairs

Extract over 0.197.0 through 0.202.0. Keep other files.
After Pinewatch and the spring supper, the stream marker identifies the visitor. Choose Later and use the bench to come back. Three meetings on separate days lead to the skiff. Ask Stuart at his cottage about breakfast or the hall. The two chairs return when Nat brings the cake.
Phone check: bench label, dialogue scrolling in the cottage and the handoff to the dock.

# Archipelago 0.202.0 - Reading light

Extract over 0.197.0 through 0.201.0. Keep all other files.
Stuart’s cove: follow the landing marker while surveying and repairing, then the skiff to return. The checklist tracks channel readings and the remaining timber.
Katie sells a sea-glass armchair and honey lamp table. Tap either chair to read or the bookcase to see the field notebook. Lamps glow after sunset.
Phone checks: furniture taps, night lighting and the change from landing marker to return skiff.

# Archipelago 0.201.0 - Making room

Extract over 0.197.0 through 0.200.0. Keep other files. This replaces the separate clothing pocket.
New arrivals carry an outfit in a normal slot and can unpack it during the shack tour. Older full bags use the chest instead. Tap clothing to change or move it between the chest and pack. Katie sells a pine wardrobe after the first home visit, a fern and a woven runner. Use More > Decorate and the stored furniture menu to place them. Putting away the wardrobe returns hanging clothes to the chest.
Phone checks: dragging clothing vs tapping, door and bed access after decorating, wardrobe approach from both sides.

# Archipelago 0.200.0 - A change of clothes

Extract over 0.197.0, 0.198.0 or 0.199.0. Keep all other files. Includes Shore notes and Island suppers.
Open Backpack > Clothes to swap into your spare outfit. At the home shack, use More > Wardrobe > Spare clothes to put them away or pack them again. The separate pocket does not consume a stack. Existing players get a spare too.
Inventory category badges and labels distinguish food, ingredients, wildlife, treasures, materials, waste, requests and supplies. Old coins and spiral shells can now be placed on the three-space keepsake shelf.
Phone checks: tab width, preview size and badge legibility on a full inventory.

# Archipelago 0.199.0 - Island suppers

Extract over 0.197.0 or 0.198.0. Keep existing files. Includes Shore notes.
Ten extra recipe discoveries, twenty illustrated dishes and ingredient-ready recipes first in the cookbook. Use Try ingredients to experiment. On a phone check the small dish icons, scroll position and ingredient removal.

# Archipelago 0.198.0 - Shore notes

Requires uploaded checkpoint 0.197.0. Extract over the repository root and keep all other files.

The rod has its own checklist card even when paths need clearing. Walk to the mailbox; read mail goes under Old letters, unclaimed enclosures stay in view. Island pages follow visits. Prior saves may need to revisit islands that did not store a visit.
Simpler face selector, revised Nat crossing, smaller map animals, new beach gear artwork, pier gull and fishing feedback, surf dynamics, night window and bedtime prompt. Golf uses Next hole with short skippable crossings.
Phone checks: first rod find on beach with paths outstanding, late window alignment, opening glance, sound levels, catch vibration and map mail approach.

# Archipelago 0.197.0 - In focus

Extract over 0.169.0 through 0.196.0. Keep all other files.

New copper skillet and ingredient layering. Camera focus meter with ready tick. Crab pot warning for a fast approach to the seabed and movement bubbles. Check touch positioning and timing on a phone.

# Archipelago 0.196.0 - River days

Extract over 0.169.0 through 0.195.0. Keep all other files.

Reedhaven river panning: shallows, reeds and a copper rim; scattered gravel clears with each swish. No changes to costs, saves, routes or reward odds. On a phone, try short alternating strokes and check the stone reveal with ambient motion off and on.

# Archipelago 0.195.0 - Among the blossoms

Extract over 0.169.0 through 0.194.0. Keep all other files.

- An old bench replaces the stone podium. Visit the bench for quiet moments and Stuart. The two stones stay at the roots of the old tree.
- Beach and pool cleanup brings flowers; the timber project repairs the bench; Reedhaven brings a bird; the cottage spring restores water; the outer ferry brings fireflies at night.
- From the clubhouse guestbook, return home and follow the petals through a morning vignette. Continue after credits for lasting blossoms. Existing completed saves also see them.
- QA uses staged progress. On phone check dialogue, woodland navigation, ending pacing and loading the same save after credits.

# Archipelago 0.194.0 - The long way home

Extract over 0.169.0 through 0.193.0. Keep all other files.

- Euan explains the Emberstone crossing. The first supper gives a reason to return to the woodland. New first meetings with Stuart wait for the timber project and supper; older completed meetings remain valid.
- Nat's invitation addresses the chosen player. The clubhouse conversation recalls the kitchen light if discovered, with an alternative for players who never watched the sunset.
- QA: opening-170, route-177, meet-178, flows, story-194 and journey-164. Simulated controls and staged milestones, not a continuous device playthrough.

# Archipelago 0.193.0 - The kitchen light

Extract over 0.169.0 through 0.192.0. Keep all other files.

- Journal > Gran & Grandad appears after a successful meal at home, returning from fishing at home with a catch recorded, or finishing the beach sunset.
- Each memory is saved once. A final reflection waits for all three and a shrine visit. No new task, item cost or shrine progress.
- Check sunset caption timing and journal discoverability on mobile.

# Archipelago 0.192.0 - Life returns

Extract over 0.169.0 through 0.191.0. Keep all other files.

- Home: clearing the beach and pools brings flowers. After visiting the shack and reopening Pinewatch, washing appears on dry days from 8am until 6pm.
- Pinewatch: repaired fencing after the timber project; bunting at three stars with both brothers.
- Reedhaven: flowers after boardwalk repair; a nesting box at three stars with Euan.
- Emberstone: blooms after spring restoration; a drying rack at three stars with both Mini and Mona.
- Visual only. No new save fields or interaction markers. Check readability with full map labels and on small screens.

# Archipelago 0.191.0 - Before the storm

Extract over 0.169.0 through 0.190.0. Keep all other files.

- Four little objects on the island maps. The first appears after visiting the shack and clearing the beach. Other memories depend on meeting the locals on their respective islands.
- Tap an object while stopped. Read to the end to save it under Journal > Before the storm. Leaving early keeps it available. No inventory, checklist or shrine changes.
- Phone checks: can you spot the objects without prompts? Are full labels getting in the way?

# Archipelago 0.190.0 - Island moments

Extract over 0.169.0 through 0.189.0. Keep all other files.

- Stay for a chat at three friendship stars with Jamie on Pinewatch (after meeting Ben) or Mini on Emberstone (after meeting Mona). Accept to see the illustrated outing. Choices change the scene. No travel, inventory cost or quest.
- Optional motion follows the ambient setting and reduced motion. Journal > Days out keeps the conversation.
- Phone checks: visibility above reply buttons, exit and resumption, animation pacing.

# Archipelago 0.189.0 - Days out

Extract over 0.169.0 through 0.188.0. Keep all other files.

- At three friendship stars, choose Stay for a chat with Jamie on Pinewatch after meeting Ben, or Mini on Emberstone after meeting Mona. Each has a short interactive story with two endings.
- Decline freely. Accepted invitations resume from the last decision through the same chat menu. Completed stories appear in Journal > Days out. No travel, inventory cost or quest requirements added.
- QA: days-189 stages friendships, decisions and save reloads.

# Archipelago 0.188.0 - Little kindnesses

Extract over 0.169.0 through 0.187.0. Keep all other files.

- Seven one-off friendship notes arrive with the normal ferry post after the first day. Requires a meeting and at least two friendship stars. At least three days between notes.
- Food or water goes directly to the fridge. If there is no room the gift waits for another eligible delivery. Read again in the inbox. No task or repayment.
- QA: kindness-188 stages the ferry and friendship states. Check handwritten notes and inbox scrolling on a phone.

# Archipelago 0.187.0 - Overheard

Extract over 0.169.0 through 0.186.0. Retain all other files.

- Six optional exchanges. Look for dot bubbles when both people are nearby and idle. Tap either bubble, then join in or smile and move on. Closing early leaves the conversation available. Read completed scenes in Journal > Overheard.
- Jamie and Ben on Pinewatch, Mini and Mona on Emberstone, Katie and Bruce at the home dock. After both merchants have been introduced, Katie also calls on Sunday mornings. Follow-ups wait for a later day and story progress.
- QA: listen-187 uses staged meetings, clock and boat states. Also social-186, opening-170, flows, first-day-173. Check bubble placement, dialogue zoom and natural encounter frequency on mobile.

# Archipelago 0.186.0 - Out and about

Extract over 0.169.0 through 0.185.0. Retain all other files.

- Stay for a chat > How’s your day going? Short exchanges for Jamie, Ben, Mini, Mona, Nat, Stuart and Euan. Weather and time affect the replies. The brothers and cottage residents linger indoors during showers.
- After Euan's heron introduction look for him at home (09:00-13:00), Pinewatch (13:00-17:00), Emberstone (10:00-14:00) and then away on a four-day rotation. Visits depend on existing route and neighbour introductions. Tap him for a chat. Lessons and research stay at their usual locations.
- Simulated browser checks: social-186, opening-170, flows, land-181 and first-day-173. Phone checks: guest sprite placement, touch size, conversation length.

# Archipelago 0.185.0 - Sounds of the islands

Extract over an existing 0.169.0 through 0.184.0 game. Retain all other files.

- Sound & Music > Island ambience controls the sea, rainfall, foliage and bird calls independently of music and effects. Existing ambience preferences carry forward.
- Quieter indoors and in conversation. Listen at the dock in the first shower around 14:00 on day one, then head inside. No new media downloads.
- QA: sound-185 uses simulated Web Audio nodes and generated sample checks. Also sky-184, flows and opening-170. On a phone check relative volume with music, transitions indoors, and background/resume.

# Archipelago 0.184.0 - Passing showers

Extract over an existing 0.169.0 through 0.183.0 game. Keep all other files.

- Saved time sets the local sky. Watch for soft morning and evening light, cloud shadows, rain, puddles and windblown leaves. Reedhaven has patches of mist and Emberstone has rising steam. Day one at home: a breeze after noon and showers from 14:00.
- Land animals stay closer to cover in showers; the frog becomes livelier. Wildlife availability and story gates stay the same. Turning off ambient animation or enabling reduced motion keeps new effects still.
- Automated checks: sky-184, land-181, opening-170, woods-172 and flows. Simulated drawing calls, not a live phone preview. Check visibility of fishing targets, puddle placement and performance on a phone.

# Archipelago 0.183.0 - Prints and postcards

Extract over an existing 0.169.0 through 0.182.0 game. Retain other files.

- Your album now includes all four island sightings, four field birds and hide photos. Your prints cost 8 coins, Euan's 20. Switch or update purchased prints for free. The single movable shack frame keeps its own copy. At home use More > Wildlife album to hang it.
- With your own camera after the heron introduction, look in the album for four optional requests, one per field bird. A fresh photo after acceptance counts even when your previous album shot was better. Share a copy for 30 coins. No deadline. Two game days between commissions, subject to island unlocks.
- Simulated browser checks: prints-183, wild-179, flows and book-182. Check touch navigation, frame placement and photo crops on a phone.

# Archipelago 0.182.0 - Island fieldbook

Extract over an existing 0.169.0 through 0.181.0 game. Keep other files.

- Journal > Collection opens on the current main island. Tap arrows or choose from the island list. Each page shows wildlife found anywhere that occurs on that island. Shared species count only once in the overall total. Browsing never changes ferry unlocks.
- Silhouettes show activity clues. Tap to see the details and return to the same page. Fish, Animals and unlocked Herbs remain available.
- Simulated browser checks: book-182, land-181, shore-180 and flows. Check phone scroll position, illustration crops and legibility with long island names.

# Archipelago 0.181.0 - Daylight and dusk

Extract over an existing 0.169.0 through 0.180.0 game. Keep other files.

- Pause on the map and tap a visitor to record it without using the camera or inventory. At 19:00 the evening visitors replace daytime animals. Check the Animals collection for hints and field notes.
- At home look west of the shack, at Pinewatch west of the yard, at Reedhaven in the northern reeds, at Emberstone above the cottage to the east.
- Daylight wanderers: 65 coins. After sunset: 90 coins. Claim through Euan.
- Simulated browser checks: land-181, shore-180, flows and opening-170. Time boundaries tested with controlled clock and island states; check actual phone touch spacing, dark backgrounds and movement.

# Archipelago 0.180.0 - Shoreline visitors

Extract over an existing 0.169.0 through 0.179.0 game. Keep other files. Includes Wings and shallows.

- Four coastal visitors appear intermittently in daylight when you stand still. Tap the animal to observe it without a camera. Look north-east at home and Reedhaven, north-west on Pinewatch and Emberstone.
- Journal: select an animal or fish for a field note once discovered. Unseen coastal entries offer a clue. Completing Watching the shoreline earns 75 coins through Euan's research.
- Checks: shore-180, wild-179, flows, opening-170 and first-day-173 in the simulated browser. New sightings tested with controlled island and clock states. Verify touch targets, water placement and card readability on a phone.

# Archipelago 0.179.0 - Wings and shallows

Extract over an existing 0.169.0 through 0.178.0 game. Retain all other files.

- Look for the sea lemon and squat lobster under spare stones at the home pools. Under the stones: 35 coins.
- With the field camera at a wildlife sighting, look beyond the first subject. Atlantic puffin at home, European robin at Pinewatch, mallard at Reedhaven and grey wagtail at Emberstone. Birds of four islands: 100 coins.
- Best shots saved by species in the album. Original featured sightings remain separate for story and clubhouse use. The new shots are album-only, not offered as prints.
- qa/wild-179.js uses a prepared camera and island sessions to test both subjects, separate records, bucket drops, reward transactions and persistence. Check contrast against actual scenery and touch targets on a phone.

# Archipelago 0.178.0 - First impressions

Extract into an existing 0.169.0 through 0.177.0 installation. Keep other files. Includes Across the sound.

Nat, Katie, Bruce, Jamie, Ben, Euan, Mini and Mona get a gold nameplate glint and a short musical greeting on their first exchanges. Stuart's cue waits until he gives his name. Effects respect FX settings. Bruce has a new introduction with an optional story, stock and a contextual wheel trade. Stuart's reveal no longer quotes a line Nat didn't say. No new story gates.

Phone review: pace on arrival, FX volume, readability of Bruce's four responses with the timber quest active. QA scripts run in a simulated browser without audio playback.

# Archipelago 0.177.0 - Across the sound

Merge over 0.169.0 through 0.176.0. Retain all other files. Earlier updates in that range are included.

- Nat introduces herself; Jamie explains who Ben is and why boards matter. Ben points towards Reedhaven. Euan introduces the loan camera and heron. Mini and Mona let the player introduce themselves.
- After the Reedhaven field hut, use Home > More > Make something. Make one kit from three timber and one driftwood. At your home dock choose Ferry > Emberstone landing. Handing it over does not buy a crossing. Existing kits count. Old Pinewatch deliveries no longer cap this recipe.
- Review on phone: dialogue wrapping, visibility of the landing action with other destinations, story markers at home. Ferry timing unchanged. Stuart's earliest meeting after the timber project and Bruce's trade introduction merit a separate review.
- Logic checks in qa: opening-170 covers a fresh opening and a detour. route-177 starts from a constructed late checkpoint, checks locked route, crafting, saving, cancelling, stale/double input and reopening the ferry menu. No complete campaign or phone playthrough.

# Archipelago 0.176.0 - Shore to table

Merge the extracted contents over an existing 0.169.0 through 0.175.0 game. Keep other files in place. Includes Island faces and Along the tideline.

- Four island waters: haddock (home), sea trout (Pinewatch), European smelt (Reedhaven) and red mullet (Emberstone). Observe or catch all four for a new one-off 95-coin field notes reward via Euan. Existing milestone requirements are unchanged.
- Open Cookbook in the kitchen for known recipes, quantities and missing ingredients. Try ingredients to discover 29 additional combinations, including 12 new pan-fried fish. At home the shelf includes carried ingredients, pantry and fridge. Guest cooking uses what you bring. Spoiled fish and catches set aside for Bruce are excluded.
- Unmatched experiments with two or three ingredients and a food base can make Soggy surprise or Crispy mishap. Risk it spends ingredients; neither is recorded as a successful recipe. Finished meals go to the backpack.
- Shared artwork for groceries, bait, prepared meals and the four new fish. Check journal contrast, cooking controls and recipe names on a phone.
- Automated checks: table-176 (ingredient matching, commits, persistence, collection and payouts), creator-175, coast-174, opening-170, woods-172, first-day-173, polish-169 and flows. Run node qa/check.cjs . qa/table-176.js from the game folder. Canvas atlas inspected separately. No live phone playtest.

# Archipelago 0.175.0 - Island faces

Extract over an existing 0.169.0 to 0.174.0 installation. Merge the folders and replace files. No save reset. The coastal and first-day updates are included.

Features: six haircuts, four hair colours, three face shapes, three builds, five skin tones and five facial hair choices including a connected full beard. Clothes: choose a top colour, bottoms, their colour and whether to wear the gold necklace. Tap the character to preview movement. The shack wardrobe also uses these controls. Names and dialogue do not require a gender selection.

Tests: node qa/check.cjs . qa/creator-175.js checks edits, saved appearance, legacy defaults and cache keys. qa/look-175.cjs uses @napi-rs/canvas from the game root to render comparison frames. Device review still needed for short screens, animation transitions and the smallest overworld size.

# 0.174.0 - Along the tideline

Six beach objects and four pool objects now use the same small pixel-art salvage set, with different layouts and sizes. Both sites use the rubbish bag during cleanup. The catch card distinguishes kitchen use, research, gifts and fish set aside for Bruce; payment happens at his boat. Fishing can show two ripples, quiet water between visits and an occasional passing gull.

# Archipelago 0.173.0 - A first day ashore

Extract over 0.169.0 through 0.172.0, keeping the rest of the game. No save reset.
First visits introduce available map names for five seconds; tap a marker to name it and tap again to travel. Settings can keep the names visible. The loading island now has shoreline surf and continuous water. Story goals use a pixel exclamation mark.

At Woodland, walk up to the fallen branch and tap it or Lift branch; walking away leaves the path untouched. The first clearing no longer offers Stuart after a single cleanup. Ben mentions the visitor after the timber project; returning visitors retain their history. Stuart has separate hooded and revealed sprites and the conversation uses the clearing as its backdrop.

Katie introduces herself, hears your character's name and offers a social or shop conversation. Dialogue replies have larger targets and the advance arrow disappears at a choice. Docking plays the existing FX-controlled horn without the extra bell; it is quieter in the shack. No new activity, changed ferry schedules or changes to the item catalogue.

# Archipelago 0.172.0 - The woodland path

Extract over an existing 0.169.0, 0.170.0 or 0.171.0 game folder and keep all other files. The woodland entrance consumes its arrival once. The first woodland driftwood receipt offers Enter the clearing or Stay on the island. If the clearing encounters a frame error, navigation returns to the island instead of stopping the animation loop. No changes to save keys, inventory rules or progression.

# Archipelago 0.171.0 - After the storm

Extract the update over an existing 0.170.0 source folder and replace matching files.

Old Rayne's beach has a one-time introduction, an open rubbish bag and four pieces of storm litter: a battered drum, plastic netting, tangled rope and a broken buoy. Tap a piece or drag it to the bag. Each pickup saves separately, takes no inventory space, and preserves any cleanup done in an older save. On the last piece the bag ties shut, the bucket returns and beachcombing opens. Pools are unchanged.

Landing a mackerel of at least 25 cm for an outstanding fish request shows a catch-card notice, pixel ticker tape and a soft chime. The request is still yours to pack and post. A separate cue marks catching both neighbour fish. Each milestone is announced once per save. Reduced motion keeps the notice without the tape; effects use the existing FX controls.

# Archipelago 0.170.0 - First crossings

Extract this update into an existing v0.169.0 game folder. Keep the assets, older scripts and other files already there. This is a source overlay, not a standalone deployment ZIP.

- Fixed an exception when the first driftwood was gathered on the Woodland or fishing path.
- Four pieces on the beach and three larger pieces at the rock pools. Tap or drag them to clear each shore separately. Useful wood stays in beach finds. Clearing a shore in an older save is still honoured.
- The mailbox stays quiet when the only thing inside is a sealed parcel awaiting collection. Unread post, claimable gifts and matching, sendable items still call for attention.
- The first two fish are usually carried for the Pinewatch neighbours. If a new catch also fits a posted request, its catch card lets you keep it for the Outbox instead. Later catches no longer take fish from your fridge or reclaim the fish you set aside for post.
- Nat, Jamie and Ben have short exchanges with the player. Nat offers two responses, the visitor who stocked the fridge remains unnamed, and dialogue uses your chosen name. No development shortcuts or changed fares are needed.

Run from the game directory: node qa/check.cjs . qa/opening-170.js. The test runs actual game rules and pathfinding with simulated controls, storage, frames and renderer. The optional mail branch uses a predictable catch species and size. This is not a physical phone or rendered browser test.
# Archipelago 0.169.0 - Small island signals

The opening three golf holes use the Coastal Nine physics and shorter carries. Each now has room for a setup shot before the green. A missed putt keeps the putter selected, even if the ball rolls off the green.

The title camera backs out to show the ferry pulling alongside the landing. The island A has refreshed home screen icon assets and a dedicated Apple touch icon. The app identity and saves are unchanged.

Checklist tracking has a longer scribble. A partial find flashes the checklist; a completed objective adds star sparkles. The small kit chest uses the existing exclamation marker instead of a tool graphic. Crafting the starter rod plays the key-item celebration immediately, over the open Craft screen. The fishing target now speeds up, slows down and sometimes changes direction between its extremes.

Beach and rock-pool storm wood are larger and marked. The bucket highlights on pickup. Useful finds are kept; newly collected bottle caps are discarded without taking up inventory space. The first cleanup explains the sorting. Matching outgoing parcels pulse the mailbox and its Outbox tab.

Apply to the existing source tree. Phone testing remains for the installed icon, title framing, touch and sound.

---

# Archipelago 0.168.0 - A softer landing

The Rowie Games splash starts without a tap, holds the logo longer and fades directly into the title. The shack exit is a small blue arrow anchored to its doorway.

---

# Archipelago 0.167.0 - Out on the skerries

Once Nat’s regular crossing to Stuart’s island opens, Coastal golf appears on the clubhouse noticeboard. Choose the free three-hole outing or the full Coastal Nine with the varied greens from 0.166. Leave a round to return to the clubhouse. Completed holes can be resumed during the current session; an unfinished hole restarts at its tee.

The clubhouse keeps a personal best for each format per save slot when a full round is completed. Developer practice has its own session progress and cannot affect those scores. Golf remains optional and does not change ferry rules, story progression, inventory or fares.

This cumulative development recovery overlay applies over verified 0.140.0 source or an existing recovery build through 0.166.0. No deployment was performed.

---

# Archipelago 0.166.0 - Greens of all sizes

The six newer Coastal Nine holes have individually sized and shaped greens. The Kelp Steps has the tightest target, Pine Hook has a narrow green with more depth, and Split Headland and Homeward Turn have broad landing surfaces. Gorse Pocket and Two Tidal Pools sit between them. The green boundaries used for drawing, shot selection and roll are the same.

Gorse Pocket still offers a tee shot to the green. The five longer holes still require at least one setup shot. The original three-hole outing stays intact.

This cumulative development recovery overlay applies over the verified 0.140.0 source or an existing recovery build through 0.165.0. It is not a standalone deployment ZIP.

---

# Archipelago 0.165.0 - Coastal nine

The three-hole Coastal outing is now the opening stretch of the separate nine-hole practice course. Developer shortcuts offers the full Coastal nine, the original short outing and single-hole practice. The two rounds can resume independently until the game reloads. Leaving an unfinished hole restarts it at the tee.

The Kelp Steps, Gorse Pocket, Split Headland, Pine Hook, Two Tidal Pools and Homeward Turn all use the hand-shaped coast renderer. Collision follows drawn water, sand and rock hazards. The six new holes have shorter carries and gentler putts. Gorse Pocket is reachable from the tee; the five longer greens need an approach shot. The first three holes retain their original controls and distances.

No ferry, story or save progression changed. This is a cumulative development recovery overlay over verified 0.140.0 source or an existing recovery build through 0.164.0. It is not a standalone deployment ZIP.

---

# Archipelago 0.164.0 - The way across

The main checklist carries on from cottage supper: it points to the next woodland visit, cove survey, soundings, spare boards, ferry trial and clubhouse noticeboard. The clues follow the progress already recorded in your save. After the credits, the checklist returns to island life.

Returning from Stuart’s island by skiff or ferry restores the Old Rayne dock’s movement and tap controls. Reloading before a crossing arrives leaves you on the saved shore with no fare charged. The first trial and its return remain free; paid crossings settle on arrival.

After the credits the group photo hangs below the clubhouse window, separate from the wildlife wall. Tap it or use Group photo to have a closer look. Nat and Stuart have new lines about it.

This is a cumulative development recovery overlay, not a deployment ZIP. Apply it over the verified 0.140.0 source tree or an existing recovery build through 0.163.0. No deployment was performed.

---

# Archipelago 0.163.0 - A light in every window

After choosing a guestbook entry at the clubhouse, take Nat’s ferry home. Watch it leave from the Old Rayne dock and continue through the credits into ordinary island life. If you close the scene or credits before continuing, open the gathering entry again at the clubhouse or in the journal on Old Rayne. Continue takes you to the dock and adds the group photograph to your journal and the clubhouse guestbook. The first guestbook choice, belongings and other story progress carry over.

Two in-game days after reporting the finished reed bank to Euan, look for mature sedge and a returning dragonfly at the Reedhaven bank. You can note the sighting once and tell Euan about it. It is optional and does not gate any island or quest.

This is a cumulative development recovery overlay over the verified 0.140.0 source tree. It also applies over a source tree that already includes the 0.162.0 overlay. No deployment was performed.

---

# Archipelago 0.162.0 - A place at the table

Launch opens on a pixel-art shoreline with the approved Rowie Games logo. Tap to begin when surf audio is enabled. The shoreline and logo fade in, the fully visible logo holds for three seconds, then the whole scene fades to the Archipelago title. Skip intro goes straight to the title. Muted ambience stays muted, and reduced motion uses a still shoreline and a three-second card. The app icon and initial loading art still use the island A.

After replying to Nat, choose **Join the gathering** from her invitation on the clubhouse noticeboard. Listen to Nat and Stuart, gather for Euan's photograph and choose an entry for the guestbook. The completed evening can be replayed from the invitation. The first guestbook choice is kept in the journal and clubhouse guestbook for that save. The Old Rayne epilogue and credits come next.

# Archipelago 0.161.0 - Where the reeds meet

New journal entries and meaningful discoveries give a short pencil-on-paper sound and a Journal Updated banner. Opening or rereading the journal and loading existing records stay quiet. The sound follows the sound effects settings.

Euan now gives out field notes and handles wildlife research rewards. Existing discoveries and thank-you payments carry over. At the Reedhaven field hut, help him connect changes in animal behaviour to a blocked culvert and a bare stretch of bank. After the survey, clear the discarded net and help Mini and Mona prepare native sedge for the bare bank.

The ending plan keeps credits to Stuart Bothwell and the soundtrack artists. The studio name is still open.

---

# Archipelago 0.160.0 - A light in every window

After Stuart's ferry route opens, look for Nat's invitation on the clubhouse noticeboard. Read it and tell Nat you'll come to a gathering. The journal keeps the invitation and your reply per save slot. There is no deadline or item cost. This build introduces the invitation. The gathering and epilogue are planned in FUTURE-BUILDS.md.

---

# Archipelago 0.159.0 - A round to return to

A three-hole Coastal outing can be left and resumed from Developer shortcuts after a completed hole. The round keeps completed scores and the next action, including the boat crossing. Leave after reaching a new tee and the round returns there, with an unfinished hole replayed from that tee. Progress lives in the current game session. Reloading clears it. The regular island save is independent of the outing.

---

# Archipelago 0.158.0 - Shaped by the sea

The three-hole Coastal outing has hand-shaped headlands, beaches and island silhouettes, with fairways that curve and change width. The Sandspit has a hooked bunker. At Across the Sound the inlet opens directly to sea, with the same animated shallows, foam and ripples as the rest of the coast. Each hole has its own groves and groups of scrub. Shot penalties use the new shoreline and bunker outlines. Both tee routes on Across the Sound remain playable. The round is still in Developer shortcuts.

---

# Archipelago 0.157.0 - A breeze off the sea

Coastal outing and Coastal Nine now have moving surf, sea ripples and swaying grass in the rough. Trees use the existing Archipelago timber art, with flying gulls and a crab along the shore. The boat crossing shares the animated water. Reduced motion and the ambient animation setting keep the scenery still. The wildlife and vegetation are decorative. Golf physics, scores and save slots are unchanged.

---

# Archipelago 0.156.0 - Coastal outing

Developer shortcuts now includes a three-hole coastal outing alongside the original Coastal nine. Play the sheltered Landing Green, pick a line around the Sandspit bunker, then take a short boat crossing to Across the Sound. On the final hole you can chip across the inlet or play around its tip. The crossing can be skipped and offers a static transition when reduced motion is on. The outing ends with its own par and shot totals.

The outing is a session-only DEV activity and uses the existing chip, putt and fading aim guide. Phone testing is pending for touch controls, hazard readability and how long the round feels.

---

# Archipelago 0.155.0 - Follow the arc

In DEV coastal golf, the dotted aiming guide now fades along the first half of a shot. The bright chip dots rise into an arc above a faint ground line so you can judge loft and direction. The putt guide stays flat. There is no landing marker. Shot physics and scoring are carried forward from 0.154.

---

# Archipelago 0.154.0 - First chip

In DEV coastal golf, switch between Chip and Putt below the course. Both use the same drag-back-and-release control. The dotted guide previews the shot and its square marks a chip's first contact. The ball lifts above its shadow. A chip clears water while airborne and clears rocks when it is high enough. Landing in water still adds one penalty stroke. The game suggests Putt near the green and Chip from farther away.

This pass uses the existing DEV holes. The first place to try chipping over water in the round is hole four, Across the brook. Test the controls and the ball shadow on a phone.

---

# Archipelago 0.153.0 - The island A on launch

The loading screen uses the same island A image as the home-screen icon, with a larger tile and the existing loading message. The image is cached with the app shell. Check the transition from an installed shortcut on a phone.

---

# Archipelago 0.152.0 - The island A

The phone home-screen icon uses the opening title's first island letter, set against stepped blue water. The Android maskable icon has extra space around the trees and shoreline. The same artwork is used for the browser icon and Apple touch icon.

The start-screen wordmark sits closer to the edges and is slightly taller. The curved single row and its existing motion preference are retained.

This cumulative source recovery overlay applies to the verified 0.140.0 source and includes the 0.151 recovery. The deployment baseline still needs confirmation. The title and icons were compared at phone scale and for a circular mask. Check the live start screen on a short phone and whether an already-installed shortcut refreshes its icon.

---

# Archipelago 0.151.0 - Neighbour projects

This recovery checkpoint rebuilds 0.141 through 0.151 from the verified 0.140.0 source snapshot. The standalone source checkpoint contains the playable game, its assets and the original 0.140 source. Historical release ZIPs are omitted. The small recovery overlay reconstructs the same game when applied over the verified 0.140.0 source tree. A deployment baseline still needs confirmation.

## 0.141 to 0.143 - Friendships and conversations

The journal tracks Stuart, Nat, Euan, Jamie, Ben, Mini and Mona after Hannah meets them. Choose **Stay for a chat** to hear about a neighbour’s likes and outlook. A subdued highlight picks out a phrase. At three stars, each neighbour has a personal story. Finish listening to add its memory to the journal. Open a favourite topic to hear what they like, then give one from the backpack for a friendship star. Saved 0.140 favourites and gifts still count.

## 0.144 to 0.147 - Projects with the neighbours

The projects open through conversations after hearing the relevant three-star story and reaching the location’s story milestone.

- **Stuart.** Once the landing is repaired, bring one piece of sea glass to his cottage. A lantern goes beside the landing steps.
- **Mona.** Once the spring runs, set aside a shelf at the cottage. Take one bottle a day from Mona’s shelf or the Garden basin panel if there’s room in the backpack.
- **Mini.** After sharing a home-grown beetroot at cottage supper, learn wider spacing. It adds one beetroot per harvest to Hannah’s existing plot.
- **Ben.** Once Hannah knows how to saw, fit a brace at the Pinewatch timber yard using one spare board. It takes fewer strokes per board. Each log still yields two boards.

## 0.148 to 0.150 - Notes and kindling

- **Nat.** Once Euan’s field hut reopens, ask Nat about a shared logbook. Read it at the hut as the crossings, clubhouse and field work progress.
- **Jamie.** After bringing in the community timber, learn to make two firewood bundles from one piece of driftwood with the existing home crafting and chest controls.
- **Euan.** With the field hut reopened and a camera of your own, start a sightings notebook. Read it at the hut or in the journal. It uses the island photos already in your album and updates as you take more.

## 0.151 - Main and Story test backups

Options offers **Download Main save** and **Download Story test save**. Each uses its own filename and the existing JSON format. Import restores a selected backup into the active slot, named on the Import button.

## Verification and phone checks

Run `node qa/check.cjs` from the recovered source folder. The automated harness loads the game scripts and exercises normal menu handlers using a simulated DOM, canvas and storage. It covers 0.140 save compatibility, conversation and story gates, project costs and outputs, photo capture, DEV travel, same-day water claims, both download payloads and Story test import without changing Main.

A phone pass still needs to check short-screen dialogue, text contrast, journal and Options scrolling, room and map taps, the lantern and shelf at play scale, timber and camera gestures, plus downloading and importing in the installed app. Browser layout, live service-worker update and a continuous device playthrough remain unverified. Multi-island golf is deferred.

---

# Archipelago 0.140.0 — Familiar faces

Open **Friendships** in the journal after meeting a tracked neighbour. Stuart, Nat and Euan each have five stars and a list of the moments that earned them. Existing milestones count, including meeting again, practical help, sharing the first clubhouse supper, and completing Euan’s kingfisher request.

Talk to Stuart at his cottage, or Nat and Euan at the clubhouse, to learn a favourite. The journal records what they tell you. Bring that item in the backpack and use **Give** during the conversation. A favourite gift earns one star per person, and each save keeps its own progress.

The cumulative update overlays installed 0.127. The checkpoint’s dist overlays complete 0.83. Phone review remains for conversation scrolling, the gift buttons and the journal star layout.

---

# Archipelago 0.139.0 — A kingfisher moment

Hang at least one photo on the clubhouse wildlife wall after the first supper. With Euan’s camera outing complete, choose **Talk to Euan** at the wall. He asks for a special-moment photo of the Pinewatch kingfisher. The journal tracks where to go and when to return.

Look on Pinewatch’s eastern shore in daylight and hold the frame until the bird shifts on its perch. Bring the resulting photograph back to the clubhouse and choose **Add the field note**. Euan’s note stays with the wildlife wall, and the photo stays in your collection. A special-moment photograph taken during the outing counts even if you already have an equally good shot.

The update overlays installed 0.127. The source checkpoint’s dist overlays complete 0.83. Phone checks remain for spotting the bird, holding the camera still and the clubhouse dialog on narrow screens.

---

# Archipelago 0.138.0 — Wildlife on the wall

After the first clubhouse supper, choose **Wildlife wall** in the clubhouse. Select up to three photos from Hannah’s island wildlife album. The prints appear above the noticeboard for everyone to see. Take a print down to make space for another.

The wall uses your best saved island shot for each selection and updates if you take a better one. Hanging or removing a print keeps the original in the album. The selected prints save separately in Main and Story test. Finish Euan’s camera outing and photograph wildlife around the islands to get started.

The update overlays installed 0.127. The checkpoint dist overlays complete 0.83. Phone checks remain for the wall controls, photo layout and the clubhouse footer on short screens.

---

# Archipelago 0.137.0 — The first clubhouse supper

After fitting the welcome bench, bring a cooked soup or stew to the clubhouse. Choose **Guestbook** at the shared table, then share a dish from your backpack. Vegetable soup, fish stew and both borschts count, including their seasoned versions.

Stuart, Jamie and Nat gather around the table. The gathering stays in the room for the rest of that in-game day, and the guestbook keeps the date and dish. The first supper happens once per save.

The update overlays installed 0.127. The checkpoint dist overlays complete 0.83. The kitchen, guest bed, clubhouse projects and ferry rules keep their existing behaviour. Phone checks remain for the supper buttons, crowded-room walking and app resume after sharing.

---

# Archipelago 0.136.0 — A bench by the door

After Nat opens the ferry route to Stuart’s island, visit the clubhouse. Jamie and Nat alternate visits by in-game day. Speak to the visitor and check the noticeboard for Stuart’s first community project.

Bring one spare Pinewatch board and choose **Fit one spare board** at the noticeboard. The new bench stays by the clubhouse door, ready for anyone who’s walked up from the cove. Tap the bench or choose **Take a seat** at the noticeboard. Guests have new things to say once it’s fitted.

Tapping the clubhouse floor works again alongside the activity buttons. The update overlays installed 0.127. The checkpoint dist overlays complete 0.83. Phone checks remain for free walking, the neighbour button and the noticeboard on short screens.

---

# Archipelago 0.135.0 — A bed for the night

Choose **Visit Stuart** on his island to enter his furnished cottage. There’s a kitchen, a shared table, books and plants. The guest nook has Hannah’s own bed and bedside lamp. Use the kitchen with ingredients you brought. Cooked meals go in Hannah’s backpack.

Choose **Guest bed** and **Sleep until 8am** to stay over. Hannah wakes beside the guest bed and can use the path, ferry or skiff as usual. Reloading a save during the sleep completes the night at 8am and resumes at Old Rayne. The Old Rayne bed and home furniture keep their saved positions.

The update overlays installed 0.127. The source checkpoint’s dist overlays complete 0.83. Phone checks remain for small-screen cooking controls, bed taps and app resume during sleep.

---

# Archipelago 0.134.0 — The clubhouse door

Follow the hilltop path on Stuart’s island or choose **Clubhouse** to go inside. The furnished hall has a shared table, guestbook, noticeboard and plants. Walk to the noticeboard for the current landing job. After Nat’s trial, it confirms the Old Rayne service is open and Nat leaves a note in the guestbook.

Sign the guestbook at the shared table. It saves once per story. **Head outside** returns Hannah to the clubhouse doorstep, and the skiff and ferry return options work as before. Reloading a visit returns Hannah to Old Rayne and keeps the signed entry.

The update overlays installed 0.127. The checkpoint’s dist overlays complete 0.83. Phone checks remain for the room taps and buttons on narrow screens, and for resuming during a visit.

---

# Archipelago 0.133.0 — The trails above the cove

Stuart’s island uses the lush map with winding trails, a vine-covered outcrop behind his cottage, a woodland lookout and a clubhouse on the hill. The paths, walking boundaries and tap targets follow the new artwork. The skiff and Nat’s ferry arrive at the same sheltered cove.

Follow the upper path or choose **Clubhouse** to read the community noticeboard outside. Its notice follows your landing work, from the first survey to the regular ferry service. The clubhouse interior and Hannah’s guest room are future work.

The update overlays installed 0.127. The source checkpoint’s dist overlays complete 0.83. Phone checks remain for path taps, door targets and the four activity buttons on narrow screens.

---

# Archipelago 0.132.0 — Alongside at last

Once Hannah and Stuart have repaired the cove steps, open the Old Rayne dock phone and choose **Try the crossing with Nat**. Nat uses the soundings to bring the ferry alongside. Arrive successfully and she opens an on-demand crossing between Old Rayne and Stuart’s island.

The trial and its return are free. Later sailings use the usual five-coin fare, with a free lift home if Hannah is short. Choose **Ferry home** on the island. The private skiff outing is still available. As with the skiff trip, reloading while visiting puts Hannah back at Old Rayne with completed progress saved.

The update overlays installed 0.127. The checkpoint dist overlays complete 0.83. Phone review remains for the dock panel, the trial scene and return controls, and app resume during a crossing.

---

# Archipelago 0.131.0 — Soundings at low water

After giving Nat the cove notes, choose **Check the channel with Nat** on the Old Rayne dock phone. Nat borrows Stuart’s skiff at low water. Take three soundings to find which approach has enough depth. Each reading saves as you go, and the safe line appears on Nat’s chart after the third sounding.

Bring two spare boards from the Pinewatch timber yard. Take Stuart’s boat back to his island and choose **Survey landing**, then **Fit two spare boards**. The rebuilt steps appear on the island and in the cove. Nat’s ferry trial is the next chapter. The public ferry keeps its existing destinations and fares, and Stuart’s wee boat still takes Hannah across privately.

The update overlays installed 0.127. The checkpoint’s dist overlays complete 0.83. Main and Story test have separate progress. Phone checks remain for sounding markers, reaching the repair action on shorter screens, and resuming the survey.

---

# Archipelago 0.130.0 — Up from the cove

Stuart’s wee boat now lands on a walkable island. After his third woodland visit, use the Old Rayne dock phone and choose **Go with Stuart**. Walk up from the cove to have tea at his cottage doorstep, or take the side path to the bench overlooking the channel. Tap the scenery or use the activity buttons. The public ferry is still waiting on Nat’s landing work.

The landing survey, mooring and report to Nat still work and keep any previous progress. **Row home** returns Hannah to the Old Rayne dock. Saving and reloading during this private outing brings Hannah back to Old Rayne with any survey discoveries intact.

The update overlays installed 0.127. The source checkpoint’s dist overlays complete 0.83. Phone testing is still due for walking taps, the three activity buttons, small-screen map sizing and returning from a survey.

---

# Archipelago 0.129.0 — Stuart’s cove

After Stuart’s third woodland visit, go to the Old Rayne landing and open the dock phone. Choose **Go with Stuart** under **Stuart’s wee boat**. He takes Hannah out to his cove, where you can inspect the stone steps, mooring ring and submerged ledge in any order. Tap the markers on the cove view or use the labelled buttons. Each finding saves as you go.

Once you’ve looked at all three, help Stuart rig his boat’s line. He can tie up clear of the ledge from then on. Row back to Old Rayne and tell Nat what you found. Her plan for the channel and steps goes into the journal. Stuart’s private trip is available for return visits, and Nat’s public ferry routes continue as before.

The update overlays installed 0.127. The source checkpoint’s dist overlays complete 0.83. Main and Story test keep separate survey records. DEV travel is retained. Phone review remains open for the dock button, the point targets, scrolling, and app resume.

---

# Archipelago 0.128.0 — Some old dude

Nat tells Hannah that someone who knew her grandparents stopped by in a wee boat. She never caught his name. At the woodland clearing, Hannah meets the hooded visitor and relays Nat’s description. He drops his hood and introduces himself as Stuart. He came to help Hannah find her feet because her grandparents had told him what she was like.

Stuart visits again after the Pinewatch timber project is complete, and a third time after supper at the Emberstone cottage. Leave at least one in-game day between completed visits. Return to the Old Rayne woodland clearing, or choose The islands, returning to health in the journal while there. If you put off a visit, you can pick it up from the shrine or journal later. His own island and the damaged landing come up in conversation.

The update overlays installed 0.114. The source checkpoint’s dist overlays complete 0.83. Existing Main and Story test saves and DEV travel stay compatible. Older saves with a completed cloaked-visitor scene can play the new introduction. Phone testing remains for Nat’s arrival line, the hood reveal, text wrapping and taps in the clearing.

---

# Archipelago 0.127.0 — Water for the cottage

On Emberstone, visit the cottage and choose Garden basin. Mini explains why she’s been carrying buckets and points Hannah uphill to the diversion. Follow the channel, lift the three loose stones from the spring and fit the flat stone into the notch. Water runs back to the cottage and stays there on return visits. Join Mini and Mona for supper to complete the chapter and unlock a journal memory.

You can join supper without bringing anything. Once the water is flowing, the beetroot plot offers an extra harvest option. It puts one beetroot in the pantry and reserves one for the cottage. Bring it along before or after your first supper and roast it together. The shared meal adds to the journal memory and leaves a small beetroot bed beside the cottage basin.

The update ZIP starts from installed 0.114. The source checkpoint’s dist overlays complete 0.83. Previously opened crossings, wildlife photos, garden plots and herb stock remain available. Automated checks cover Main and Story test, the new local routes, partial progress, the repair, both supper options, the optional harvest and older saves. Phone checks remain for the cottage button, route labels, map readability and touch.

---

# Archipelago 0.126.0 — A glimpse in the wild

After Hannah finishes Euan’s first photography outing and gets her own camera, wildlife can appear on the island maps during daylight. Look for an otter on Old Rayne, a kingfisher on Pinewatch, a dragonfly in Reedhaven and a heron on Emberstone’s shore. The sightings recur, so you can try again if you miss one.

Tap the animal to open the camera. Frame the shot and hold still before using the shutter. The island photos appear alongside the hide photos in the Wildlife album, accessible from the journal. Each island keeps its best photograph. Close the camera to return to the same spot. The original hide lesson, photo prints and collection credit still work.

The update ZIP is cumulative from installed 0.114. The checkpoint dist overlays complete 0.83. Automated checks cover both save slots, the camera requirement, all four recurring sightings, the photo and album controls, a return to the same position and save reload. Browser and physical-phone testing remain open, including whether the smaller animals are easy to spot and tap. Pushing and deployment are user-managed.

---

# Archipelago 0.125.0 — The reed path

Euan’s first wildlife outing leads to a flooded boardwalk. Help him move three pieces of loose storm wood onto the bank, leaving the rooted reeds alone. The water drops, exposing the broken section. Fit two spare Pinewatch boards, then walk the repaired route to Euan’s field hut. He gives Hannah his carved kingfisher, and the field hut stays open when she returns. Nat can then take a landing repair kit to Emberstone.

The two boards come from spare stock. They do not change the completed Pinewatch donation. Older saves keep their cleared wood and previously claimed kingfisher, wherever it is stored. Saves that already opened Emberstone keep the crossing and can use the repaired boardwalk. Neither case spends more boards or issues another reward.

The update ZIP is cumulative from installed 0.114. The source checkpoint’s dist overlays complete 0.83. Automated checks cover native map walking, the photo and waterway controls, the repair and return, the one-time reward and handoff, old saves, kitchen and ferry regressions, and both save slots. Physical-phone checks remain for the map labels, the waterway’s drag and tap targets, and the return to the repaired map. Deployment is user-managed.

---

# Archipelago 0.124.0 - Straight from the backpack

Cabbage from Katie and smoked paprika from Bruce now appear on the kitchen’s ingredient shelf while they are in your backpack. Look for the Backpack label on the ingredient card. You can also use any you have already put away in the pantry or fridge.

Cooking checks the backpack space the meal will actually need. Using the last item in a grocery stack can make room for the meal. A cook that cannot fit the finished meal leaves all ingredients and sprigs in place.

The vegetable plots show the borscht clue until the recipe is discovered. The trader’s closed-shop message now reflects Bruce’s existing visits on Monday, Wednesday, Friday and Sunday from 08:00 to 18:00.

Automated checks cover buying and cooking straight from the backpack in both save slots, a seasoned smoky borscht, full backpacks and freed slots, old saves, garden progress and ferry travel. Phone layout, touch and installed-app update and resume still need checking. The cumulative update starts at installed 0.114. Pushing and deployment are user-managed.

---

# Archipelago 0.123.0 - A place for every sprig

After learning a cooking tip from the cottage, tap Herbs beside the recipe to show the sprigs you are carrying. The herb cards show their food or water perks. Tap Herbs again to return to the regular ingredients where you left them. The cottage notes point to the new button.

The kitchen keeps the pixel-art pan and shows up to six ingredients beside it in two rows of tappable tiles. Tap a tile to take that ingredient out. The kitchen body can scroll on especially short screens so the Cook button can still be reached. Cook something else keeps the last shelf open, and a fresh visit starts on the regular shelf.

The update ZIP is cumulative from installed 0.114. The historical source checkpoint dist overlays complete 0.83. Both save slots, the existing ferry rules and DEV travel stay available. Pushing and deployment are user-managed.

Automated checks exercise shelf switching, independent scroll restoration, an empty herb shelf, stale controls, six ingredient taps and a seasoned smoky borscht cook in both save slots. Save fixtures from 0.114 and 0.122 cover compatibility, including a 0.122 save with seasoned meals stored in the backpack and fridge. A local browser launch was blocked, so layout, touch and installed-app update and resume still need a phone pass.

---

# Archipelago 0.122.0 - A sprig for the pot

Through Kyra’s field notes and the existing cottage herb deliveries, Mini and Mona share ways to use one sprig in a pot of soup, stew or borscht. The first basket delivery opens the wild mint tip. Delivering marsh leaf for the cottage opens Mini’s second tip. Look for both in Notes from the cottage. Learned sprigs you already carry appear on the kitchen ingredient shelf. Wild mint adds 12 water when you eat the meal. Marsh leaf adds 12 food.

One sprig is used when cooking succeeds. Seasoned portions have their own backpack stacks and reuse the base dish art with a sprig badge. They can be stored and eaten through the normal inventory. Discovering a seasoned dish teaches its underlying recipe in the cookbook. Standard recipes, cottage request credits and the protected herb-pouch capacity still apply.

The update ZIP is cumulative from installed 0.114. The historical source checkpoint dist overlays complete 0.83. Both save slots, DEV travel and the existing ferry rules remain available. Pushing and deployment are user-managed.

Native tests cover both save slots, actual cottage deliveries and notebook unlocks, two perks, exact stock use, failed and repeated cooks, distinct meal stacks, transfers and reload. Legacy save tests cover 0.114 and 0.121. Phone testing should cover cottage notes, swiping to the sprigs, the six-ingredient smoky borscht layout and the app update and resume. Browser layout testing is pending.

---

# Archipelago 0.121.0 - From plot to pot

After Jamie and Ben’s community timber project, the shack’s More menu opens all three vegetable plots. Plant and water beetroot once, then harvest two for the pantry after three game days. Seed is retained so it can be planted again. Ready crops stay in the plot until you pick them.

Katie sells cabbage for 3 coins and Bruce sells smoked paprika for 9 coins on their existing visits after the timber project. Purchases go to your backpack. Move them to the pantry at home to cook with them. The harvest and vendor descriptions give clues for Try ingredients. Borscht is discovered by successfully cooking beetroot, cabbage, potato and water together. Add smoked paprika to discover Smoky borscht. Discoveries enter the cookbook for repeat cooking, and prepared meals go to the backpack.

Use the cumulative update ZIP over installed 0.114. Extract into the game root, replacing matching files and keeping the other game files. The source checkpoint's dist uses the historical 0.83 recovery baseline.

Native tests cover both save slots, upgrades from saves generated by 0.114 and 0.120, timed harvests, native shop and trader purchases, storage transfers, ingredient and backpack limits, discovery, reload, meal consumption and DEV travel. The new artwork was rasterised and compared with the existing kitchen tiles at 48 and 35 pixels. The current environment blocked Chromium, so browser layout and a live service-worker update still need checking. On a phone, check the three-plot layout, vendor scrolling and buying, tap or drag to the pantry, the ingredient strip, and update/app resume in both slots.

---

# Archipelago 0.120 - Something growing

Finish Jamie and Ben’s community timber project to unlock Vegetable plots in the shack’s More menu. Two dedicated plots use existing carrot and potato artwork. Plant, water once and return after two game days for carrots or three for potatoes. Ready crops wait indefinitely. Each harvest adds two ingredients directly to the pantry for existing recipes, and seed is retained for repeat planting. Plot state is saved separately in Main and Story test.

Automated checks covered unlock, both save slots, reload, different growth durations, delayed harvest, pantry limits and duplicate input. Browser review covered both plant and water actions at 360x560. Physical-phone touch review remains.

Upload cumulative from 0.114. Next are beetroot and borscht, followed by Katie and Bruce ingredient sources and Mini and Mona’s meal perks.

# Archipelago 0.119 - Back to the kitchen

Try ingredients participates in the recipe strip before scroll restoration. Experiment mode has its own selected state. Cook something else keeps experiment mode, and the ingredient strip retains its position. Discovery results identify the cookbook addition instead of showing the previous recipe's ingredients. A supported experiment blocked by inventory space or stock shows the actual reason.

Browser review covered cooking and discovering Garden hash at 360x560, with the kitchen layout also checked at 390x700 and 430x800. Automated opening, fishing and cooking checks cover both save slots. Physical-phone touch, sound and fishing balance remain to review.

Cumulative upload from 0.114. Next planned feature is the simple vegetable plot.

---

# Archipelago 0.118 - A little kitchen curiosity

Try ingredients appears in the existing horizontal recipe strip. Experiment mode matches existing recipes without requiring prior knowledge and adds two same-vegetable variants to vegetable soup. Known-recipe mode keeps canonical ingredients. The result is learned after the original successful cook commit, and up to 64 successful combinations are remembered per slot. Failed combinations, missing ingredients and full backpack do not spend supplies. The native result, animation, sparkle and backpack message remain.

No new crops, ingredients, herb buffs, prices, stock grants, fishing or art changes. New-page callbacks validate owner, slot, modal and cooking-state identity. Main and Story-test tests verify exact soup output/ingredient use, no repeated commits, successful discovery, saved history and failed/no-space/stale controls. New UI browser/phone visual, touch and sound review remains pending; no such review claimed.

Next authorised design direction: simple vegetable plots, followed by progression-gated herb food perks. Katie-only everyday ingredients and Bruce-only rare ingredients should have explicit sources; do not silently change existing stock or remove gathered items. Beetroot/borscht belong with that growing/ingredient expansion. No automatic push/deployment. Upload baseline remains 0.114.

---

# Archipelago 0.117 - A little give and take

## Moving reel patch

The existing reel button contains a broad moving patch and a white finger marker. Hold and slide horizontally to follow it; release for strong pulls. Missed alignment loses retrieval progress and adds strain. The existing calm/warning/surge signals, slack warning and line-break outcomes remain. Movement is required gameplay, so the target continues when ambient decoration/reduced motion is off; no cosmetic flashing or new creature art is added.

Targets differ by the existing species profiles. Relaxed fish use a wider, slower patch than stronger fish; upgraded rods widen/slow it further. Patch width stays at least 44 CSS pixels across the tested control sizes. Existing island/bait/minimum-rod eligibility, prices, upgrades, casting and landing sounds and gull ambience are unchanged. First two neighbour gifts retain no-bait/guaranteed-bite/unbreakable-line protections with a wider/slower patch, while unattended hooks can still slip free.

A single captured pointer owns the hold. Extra pointers, wrong-pointer releases, outside drags, pointer cancellation/lost capture and keyboard release are handled explicitly. Space/Enter holds; Left/Right changes position. Overlays, checklist, blur/hidden state and scene/load changes clear held input. Fight stepping validates the current save slot, routine, rig and fight reference. Paused contexts do not advance model time or award a catch. Aim state is not stored in saves.

The existing catch pipeline remains authoritative: protected gifts, stock consumption, measurements, journal recording, reservations and catch storage are reused. Equipment is snapshotted by the native cast and cannot be changed mid-fight. No refund or invented reward on escape; no save migration is required.

## Validation

Deterministic rule tests cover every species at its minimum and better rods, with/without the existing line upgrade. Following the target and pull signals lands all tested combinations (8.6-22.15 seconds under that ideal scripted policy). Constant holding or inactivity fails normal fights, a short mistake is recoverable, and gifted catches retain their protection. These simulations do not establish final human difficulty balance.

Native tests use actual casts, one-time bait spend, pointer/keyboard controls, pause/cancel/stale-context guards, actual landings and saved reservation of both gifts in Main and Story test. Retained 0.116 opening and rod-material migration, story/checklist/timber and actual late-night passenger crossings pass. Source assembly, versions/cache references, unchanged artwork and complete cumulative archive reconstruction are checked.

Actual browser review used phone frames 360x560, 390x700 and 430x800. All have matching viewport/scroll dimensions with the reel button, track and advice inside the screen. Drag input changes the finger marker; held keyboard input retrieves. Standard and wider first-catch patches were inspected. Internal QA controls/fixtures and browser screenshots are excluded from the game ZIP and source checkpoint. Physical-phone touch, subjective balance, audio listening and PWA/app-switch review remain pending.

## Next

Phone feedback on the new fishing control, then experimental cooking with alternate ingredient combinations and beetroot/borscht. Continue visible checklist cues for other activities and shared-art review. Golf remains after Stuart. No automatic push or deployment and no final-release readiness inferred.

---

# Archipelago 0.116 - Found on the shore

## Opening, discoveries and save compatibility

- Main story order: first shack visit, table-top beach kit, two outdoor path clearances, beachcombing, three-material rod crafting, then existing neighbour-fish progression. These are guiding goals; optional beach/pool activities do not gain an extra hard lock.
- Kit uses the actual movable coffee table, normal approach route and shared furniture depth. Legacy layouts without a coffee table have a counter fallback. Fresh games do not own beach tools. Existing saves retain access. Ownership and recipe migration are per save slot.
- Removed the independent damaged-rod surface object and its overworld pickup. Twig and plain line are separate shallow finds. Hook is separate metal. No free parts for driftwood. Protected materials do not consume supply slots and crafting awards one rod.
- Existing usable rods, inventory, beach records and found-parts credit stay. Legacy line included a hook, so that earned hook is credited on migration. Previously recovered damaged-rod credit is retained as one component rather than taking progress away. Migration is idempotent. No saved patch contents or reveal depths are evicted; use Search new sand if a full retained patch lacks a material.
- Shared native twig and furniture artwork reused. New hook and plain line extend the existing code-native 48x40 material cells. Find sizes differ by object and larger finds receive corresponding pickup tolerance. No new painted backgrounds or changes to native player poses.
- New tracking gives one scribble/toast. Tracked rod materials and active lost-request keys chime/glint only when fully uncovered and present in the current beach scene. No buried radar or repeated per-frame sounds. Reduced-motion/ambient-off settings suppress repeat glints; master effects controls still apply.
- Journal overview excludes unencountered river, grove/recovery, memories, people and field-notes chapters. No early medicine notebook or witch names. Earned chapters stay available.

## Verification

Automatic native checks: both named save slots, the ordered goals/markers, routed table pickup and single receipt, slot/owner/scene invalidation, distinct wood/twig/line/hook accounting, buried-tool gates, actual tap awards and protected craft, full-patch and old-save migration, journal/track/cue gates, audio source/master/mute controls, retained pointer cancellation and story/travel safeguards. See source review116 logs.

Visual review: actual browser home kit, key-item receipt, separate beach finds, updated crafting and fresh journal. Native canvas frames also retained in the working review. These are desktop/browser checks, not phone approval. Phone touch targets, effects listening/balance, full opening playthrough, PWA updates and app-return appearance still need testing.

## Still queued

Moving-target fishing control; experimental food combinations and alternative recipes, including beetroot/borscht; broader checklist cue coverage beyond beach discoveries; remaining shared-art review. Golf is deferred until after meeting Stuart. No final-release readiness inferred.

---

# Archipelago 0.115 - Across whenever

## On-demand passenger travel

Unlocked docks have an available standby passenger ferry at any hour. Normal scene travel, sea journey and disembarking remain. Native route progression is authoritative; no early Pinewatch/Reedhaven/Emberstone unlock and no change to DEV travel.

Crossings are free before community timber completion. Afterwards each crossing costs five coins. A quote names the destination and fare, with Travel and Stay here. It validates current save, owner, scene, modal, route, quoted fare and available money. A used or stale callback cannot start a second journey. The fare is attached only to the transient native trip and charged once after the destination is reached. Sea cancellation/reload does not spend coins; a completed arrival persists its charge. Insufficient funds cannot go negative, and a lift home is free if the player has fewer than five coins. No saved ticket schema, retroactive fare, debt or pass purchase. Remote camping remains available as an optional choice.

## Trader and scheduled services

Bruce's Old Rayne visits are Monday/Wednesday/Friday/Sunday, 08:00-18:00. Katie's shop days/hours and existing prices/stock remain. Timetable text and main-story hints distinguish passenger access, trader visits and scheduled mail. Nat's scheduled mail runs remain Monday/Wednesday/Friday/Sunday mornings. The postal tick sees the original scheduled ferry state rather than permanent passenger availability. Kyra still arrives only on her selected scheduled morning visits and returns as the visit ends. No additional letters, request rewards or visitor introduction is granted for using the on-demand ferry.

The route picker reuses native paper UI and Nat artwork, with a compact two-column destination grid. The news bulletin changes paragraph text without replacing its action buttons, preserving Inbox navigation. No new sprites, boat orientations, sounds, fishing or golf changes.

## Validation and limits

Automated checks cover seven days and boundary hours, passenger availability, Bruce's four longer visits, mail/visitor separation, locked routes, free/paid/safe-home fares, stale/cancelled quotes, actual late-night sea/landing/skip flow, exactly-once charging and both real save slots. Retained quest/checklist, board delivery, native gift reactions and chopping/saw lessons are checked. Local archive integrity, cumulative 0.114 reconstruction, cache/version aliases, syntax, repeat assembly and unchanged assets/modules are verified. Saved ZIP copies are byte/hash/CRC-checked after saving.

Browser layout and physical-phone touch/audio/resume remain unverified because the shared preview was occupied. No browser playthrough or new visual-art review is claimed. Phone-test fare clarity, no-funds return, night crossing, route picker, trader timing, mail and Kyra's departure. 0.114 marker/tree browser review remains pending too. No final-build readiness implied. No push/deployment.

# Archipelago 0.114 - The next place

## Main-story guidance

A single gold pin follows mainQuest97 rather than creating new quest flags. It decorates the existing activity, talk or work button and keeps its normal route/action. Cross-island tasks point to the dock. Rod crafting uses Backpack; sleep follows the actual placed bed; home repair-kit work uses the fixed kitchen worktop. Beach/fishing help and the photography shutter keep guidance within the activity. Reedhaven's photographer is correctly located at the wildlife hide. Unavailable shop/trader stages point to Boats for their next visit. There is no invented target after the authored checklist reaches open exploration.

Show next place closes the checklist and highlights/names the next local step without teleporting, spending or granting anything. It validates the current owner, slot and objective. Main-map pins remain when optional location labels are disabled, while other optional map buttons remain hidden. Pins disappear during dialogue, overlays, sleep, decorating and scene transitions. Reduced motion disables the glow; unknown neighbours are not named prematurely.

## Chopping presentation

The approved complete tree sprite rotates at its base after the existing final hit. A short whole-actor camera pullback keeps the tree and Hannah inside the close scene; the attached axe uses its existing complete renderer. Native five-hit/two-log accounting and three-day regrowth remain unchanged. A cosmetic fall lasts 1.8 seconds, blocks additional swings and cancels safely on context loss. Earned logs remain saved, with no replay or duplicate reward after loading. Pending swings now validate their owner, slot, tree reference, modal, scene and interruption state before impact.

Only axe/landing wood cues raise the existing tone peak from 0.16 to 0.25 and the noise peak from 0.11 to 0.18. The existing effects master volume/mute and audio-unlock/hidden guards remain authoritative. No new sound asset or sound redesign is claimed. Reduced-motion or ambient-off uses the existing immediate stump presentation.

## Validation limits

Tests cover story destinations/handoffs, spoiler-safe labels, read-only checklist guidance, five-hit credit in both real save slots, duplicate/cancelled/stale impacts, native standing/pullback/falling/landed frames and full tree bounds sampled through the turn. Retained help, beach pickup/repair/cleanup, quest/checklist/board delivery, brother dialogue and saw checks remain. Native tree frames are visually inspected. Browser and phone layout, real touch, audio listening and PWA/app return remain unverified for this release because another project held the shared preview. Do not treat native rendering as a browser playthrough.

No save-schema migration, new chapter, ferry/trader schedule, fare/pass or fishing-control changes. No push/deployment. Update remains cumulative over complete 0.83. Both archives are checked before and after saving for exact size/hash/bytes and ZIP CRC.

# Archipelago 0.113 - By the water

## Beachcombing guidance

The existing Beach help button opens a paper guide with native tool artwork and short instructions. Rake shallow sand; sweep the detector until it marks metal; select the spade and drag inside a marked circle. Fully uncovered finds support tapping or dragging into the bucket.

On Old Rayne, after the dock rod prompt or an earned repair-piece discovery, Rod pieces shows the saved found/missing status of the damaged rod, sturdy twig and hooked fishing line. The surface rod, shallow twig and detected/dug line are described separately; driftwood grants none of them. No coordinates or hidden-item positions are exposed. All three found directs the player to Backpack > Craft. Once repaired, or on other islands, only general tools are shown. Returning to sand gives a brief next-step hint derived from existing credit. Old drag-only announcement/cancel wording now mentions tapping too.

Opening or paging help does not grant rewards, alter stocks or write progression. Existing modal cancellation safely releases a held find. Page callbacks validate owner, slot, scene, current modal and interruption state. No new save fields or migration. Existing approved artwork and gameplay modules are unchanged.

## Verification and remaining review

Automatic checks cover both real save keys, all four repair stages, no early rod page, non-home/repaired exclusions, read-only open/page/return behaviour, stale callbacks, cancellation with a trailing pointer release and updated tap/drag copy. Retained pickup, actual native beach/repair/cleanup flow, quest/checklist/board donation, brother dialogue/chop/saw and surface/held rendering checks pass. Packaging checks reconstruct the full game from complete 0.83 plus the update, check aliases/cache/syntax, repeat assembly and compare unchanged assets. Both archives are CRC-checked locally and after saving, with exact size/SHA256 byte checks.

Browser review uses a disposable fixture and desktop mouse at phone dimensions. Physical-phone touch, effects/audio, PWA/app resume and the full Story-test route still need device testing. No release-candidate readiness is implied.

# Archipelago 0.112 - A lighter touch

## Exposed beach finds

Tap an exposed find to use the existing bucket-drop transaction, or drag it into the bucket as before. The visible rod, surface driftwood and fully uncovered ordinary finds use one controller. Buried finds retain their raking/detection/digging requirements. Hit areas grow with the displayed canvas scale and choose the nearest eligible find when overlapping. The tap threshold is 12 CSS pixels of maximum movement, so moving away then returning is not a tap.

The controller is installed before legacy capture handlers. A picked find belongs to its initial pointer, routine, save slot, island, modal context and item reference. Wrong-pointer events are consumed; cancelled, hidden, modal, checklist, key-item-overlay, tool, load, scene, new-patch and stale-item changes cannot award the find. Trailing releases after cancellation cannot write a previous sand patch. Existing native transactions still own stock, protected repair credit, discovery feedback, sounds, persistence and cleanup. No new persistent fields or migrations.

## Validation

A 0.111 reproduction demonstrates the ordinary-find second-pointer award bug. The 0.112 harness corrects legacy test-only capture-listener ordering to match browser registration order. New tests cover tap and drag awards; hidden finds; separate rod/twig/line/wood/shell accounting; wrong pointers; duplicate, cancelled and stale events; no trailing save/patch writes; both real save keys and rod preservation. Retained native integration checks cover beach entry/repair/cleanup, quest/checklist gates, timber donations, gift reactions, Jamie's departure and chopping/sawing lesson commits. Native surface/held rendering checks pass. CSS, rasters, character, fishing and golf modules are unchanged.

Browser checks use a disposable fixture and mouse input at mobile dimensions, not physical phone touch. Phone drag comfort, sound levels, PWA/app return and the full Story-test route still require device testing. No final-release readiness is implied.

# Archipelago 0.111 - Washed ashore

## Surface finds inside beachcombing

The user reported that the damaged fishing rod was hidden behind the overworld Beach button. All remaining repair-piece map spots and their pickup path are removed. Old Rayne's beachcombing scene now draws the damaged rod openly on top of the sand using its existing shared 48x40 native artwork at 2x. It has a generous hit area including its short drag instruction. No digging, raking or free buried-find slot is needed for the rod. It is independent of beachItems, so all twelve saved finds and their sand depths remain available. Candidate positions stay on the sand and prefer space away from uncollected finds.

The first storm driftwood is also fully exposed and drawn larger in the beach scene, with a broader hit region. It still uses the existing native wood item, bucket stock and beach cleanup credit. Wood grants no repair pieces. The damaged rod awards repair index 0 only, through the existing protected repair transaction; the twig and hooked line remain distinct raking/detecting/digging discoveries. The rod disappears after collection, and ordinary Key items/recipe/first-find/acquisition feedback remains. No extra cleanup credit, stock type or reward is introduced.

Cancelled or outside drops return the rod to its anchor. A second pointer cannot steal it. Hidden/modal/checklist/key-scene/owner/slot/scene changes, new patches and loading cannot award an old held rod. Native rendering temporarily separates the held surface object from ordinary find rendering and restores the exact hold; the bucket keeps its native held-object cue. Moving indoors/another island clears the transient surface session. Nothing is removed from existing found-piece records or repaired-rod ownership.

Unfinished older saves enable the existing buried-parts mode for remaining twig/line finds, preserving storm-gate values, clearances, inventories and collected parts. No repaired rod or previously found piece respawns. A full twelve-find patch, including its lost key and existing doubloons, is retained without making space for the rod. Main and Story-test part states are tested separately. Existing native doubloon seeding remains authoritative.

## Layout review

The browser review found the sofa book's page count squeezed into multiple lines. Scoped CSS gives the count a fixed non-wrapping width and equal Back/Next buttons. All three pages and the leave action fit at 360x560 without whole-page scrolling. Ben's longer introductory page also fits in its existing frame at that size. Rod surface visibility and successful drag-to-bucket discovery were checked at 390x700 and 360x560; the compact discovery card fits at 360x560. The map was visually checked without a repair-piece sprite. Actual map walking/entry is covered by the native integration test; no complete browser playthrough is claimed.

## Verification and limits

Automatic checks cover rod/wood visibility at untouched sand depth, broad native pointer pickup, protected rod-only credit, no ordinary sand-find or cleanup mutation from rod collection, extra-pointer and interrupted/stale drops, a full old patch and both save-slot part/ready states. A real activity-route flow collects surface wood and rod separately, rakes the twig, detects/digs the line, crafts the rod and clears pool wood; original generic crafting stays gated. Retained conversation/gift/lesson, main/side quest, donation/save and partial-saw-credit checks pass. Native surface/held render checks preserve the hold and cancel without granting anything.

Browser tests are desktop phone-size simulations. Physical-phone drag comfort, sounds, app switching/reload and the full opening-to-Pinewatch Story-test remain pending. No new raster artwork, character poses, scene maps, ferry rules or golf work. The complete sofa sitting animation remains queued.

Packaging verifies source assembly, syntax, versioned aliases, cache/local references, unchanged rasters/character/fishing/golf files, exact cumulative reconstruction over 0.83 and ZIP CRC/unique paths. Both saved ZIPs are read back and verified by exact bytes, size, SHA256 and CRC. Nothing pushed or deployed.

# Archipelago 0.110 - A proper conversation

Nat's sea crossing, shack welcome and daily-mail reminder have shorter, warmer wording. Jamie and Ben's introductions and timber conversations distinguish their voices while retaining both brothers' planning and strength. Jamie refers to Ben for the saw lesson; Ben offers his own guidance. Both point to the same Timber yard and the existing Chop logs/Saw boards controls. No automatic lesson, teleport, new story fact or early name reveal is introduced.

The saw lesson is four shorter pages rather than three dense ones. It still explains five complete up-and-down strokes per board, two boards per log, ten donated boards, the shop boat's 18-coin fixings-and-rope bundle and the trader's brass wheel for three pirate doubloons. Mechanics, prices, checklist states, gift accounting and progression remain native. Source copy changes are scoped, count-checked replacements in copy110.json; historical duplicate code is not globally rewritten.

A reproduced 0.109 bug allowed a saved choice callback to run after its dialogue closed: it executed the action and dismissed a newer conversation. Controls now belong to a specific conversation, rendered page, owner, save slot and scene. Each render can execute its action once. Repainted, replaced, closed, hidden, wrong-context and overlay-covered controls do nothing. Normal completion runs once; ordinary Close cancels the lesson but retains the native gift-departure behaviour. A forced scene/load/owner/slot dismissal cancels unfinished completion actions and avoids sending an old gift actor through a new context. No persisted fields or migrations are added.

Automatic checks cover actual Next/Close/choice handlers; stale and duplicate calls; repaint, modal, hidden, checklist and key-item overlays; context changes; one completion; real fish offering, reaction and Jamie walking into the hut; Ben introduction without work; cancelled/restarted chopping; the four-page saw lesson committing only at the final Next; unfinished-dialogue save/load; and the existing sofa reading handoff. Retained main/side quest, board donation, saves, Kyra/field notes/visitor gates, beach/rod repair and partial-saw-credit flows pass. The older quest regression's fixture is updated for 0.104's open beach and optional cleanup request.

No new artwork or layout changes, and no visual browser pass is claimed. Another project occupied the preview. Physical-phone dialogue tone/fit, rapid taps, overlays, app-return, reading layout and the complete opening-to-Pinewatch playthrough remain pending. Dedicated complete directional sofa sitting/reading body poses remain unimplemented. Existing character/furniture rasters, boats, fishing, ferry rules and DEV travel are retained; golf stays deferred.

Packaging verifies scoped assembly, syntax, aliases/version/cache references, unchanged existing art/fishing/golf, cumulative reconstruction over 0.83 and unique ZIP entries/CRC. Saved ZIP bytes, size, SHA256 and CRC are verified after saving. Nothing pushed or deployed.

# Archipelago 0.109 - A few quiet pages

Tap the real sofa in Hannah's house. The existing facing-aware room route brings Hannah to it before opening a three-page book of island sketches. It works with all four facings and custom placements; reading cannot start remotely, during sleep, dialogue, decorating or another modal. Paper pages reuse the collection-book treatment and the portrait uses Hannah's shared native appearance renderer.

Back/Next retain focus and change the page in place. Page limits, page count and a session-only bookmark keep it simple. Put the book down, the standard close button or Escape ends reading at the same reachable room position. Game time, needs and world simulation pause; no stocks, key-item ownership, collection records, story progress or save fields are added. No reading rewards or time jump. Hidden controls do nothing; returning to the app retains the page. Close, modal replacement, scene/load/owner/slot changes invalidate callbacks. The standard close button is rebound to the current close chain so it clears transient reading state immediately.

The seated-body animation is deferred. Inspection found no approved complete sitting pose, and the sofa has four independent facings. This build does not distort the standing sprite or claim new sitting artwork. It supplies a small reading interaction with the existing portrait. No source PNGs, character renderers, furniture or audio are changed.

Automatic: real house pointer entry and walking for four sofa facings, reachable custom placement, bounded pages, session bookmark, pause/no state changes, native appearance portrait comparisons, closed/hidden/stale callbacks, modal/scene/load/owner/slot invalidation, busy/edit gates and Main/Story-test save round trips. Retained early cleanup/rod flow, item/cooking paths and partial saw credit checks pass. Native room/approach and three hairstyles were visually checked. Browser preview was occupied by another project; no actual panel-layout or phone usability claim. Phone reading fit, text size, inner scroll, touch, close/Escape and background/resume remain to test, alongside the opening-to-Pinewatch playthrough.

Packaging checks syntax, versioned aliases, cache/local references, repeatable assembly, unchanged existing sprites/fishing/golf, exact cumulative reconstruction over 0.83 and ZIP CRC/unique paths. Final saved files are read back and verified by size, exact bytes, SHA256 and CRC. Nothing pushed or deployed.

# Archipelago 0.108 - A better grip

## Blade-up sawing control

The existing standalone saw-control-v44.png is drawn as one complete image turned 180 degrees, so its blade points upward and the wooden handle sits lower-left. No tool fragment or character limb is rotated separately. Hannah's actual attached saw/work animation remains unchanged. There is no raster replacement or new character artwork.

The 180 x 320 control retains its original 180 x 216 tool scale. Travel is bounded to y=8..80, with the complete image bottom no lower than 296; direction guides and the five progress marks remain visible. The grip centre follows y=161..233. Pointer contact now checks the relocated wooden handle region rather than the former top-right location. Native pointer-to-stroke detection, five back-and-forth pairs per board, keyboard alternation and two boards per log remain.

The current canvas, load-log and up/down controls check matching owner/save slot/modal serial/scene, visible active saw modal, hidden tabs, checklist and acquisition overlays. Old callbacks cannot advance work or cancel a new canvas gesture. A second pointer cannot steal the current grip; wrong-pointer moves are ignored. Close/load, hidden/focus loss and invalidated work cancel the held gesture while keeping earned progress and loaded-log credit. No new persisted fields or migration. Other workshop routes, lessons, board donation/sales and story gates remain native.

## Verification and limits

Automatic checks pass for the blade-up control, relocated grip versus old hit area, full-frame travel/slider values, actual pointer strokes producing one board, extra/wrong pointer handling, pointer cancellation and keyboard direction alternation. Two boards exhaust one loaded log and do not donate automatically. Controls are rejected after close/replacement, owner/slot/scene changes, hidden tabs and checklist access. Old move/up/button callbacks cannot affect a new work session. A guarded Load log consumes exactly one actual timber; the first board plus remaining loaded-log credit survive close/save/load, and the second board completes without an extra spend or donation.

Retained shared item-art dispatch/data checks and the early beach/rod-repair/pool pointer flow pass. Actual native control canvases at the upper, centre and lower stroke were rendered and visually inspected. The managed preview started, but the browser route did not serve the QA page. That environment failure was not worked around; no successful browser layout/drag or physical-phone review is claimed. Review phone grip comfort, pointer capture, complete saw-modal layout, sound and app-return behaviour on device.

Packaging validates syntax, aliases/version, references/cache, repeatable assembly, unchanged rasters/fishing/golf/character renderer, exact cumulative reconstruction from 0.83 and unique ZIP entries/CRC. Saved copies are checked by exact bytes, SHA256 and CRC before delivery. Nothing pushed or deployed.

## Historical release notes

# Archipelago 0.107 - Small things, clearer

## Shared item rendering

The item-art audit confirmed that food already uses kitchen-props-v83.png and common beach finds use coastal-props-v62.png. Their inline SVGs specified crisp vector contours but did not explicitly set nearest-pixel rendering on embedded raster images. Both shared icon functions now mark the SVG root and embedded image with image-rendering:pixelated, backed by a scoped CSS rule. Native scene canvases already disable smoothing and remain unchanged.

This reaches food/ingredient/recipe icons and coastal find/prop/project icons through the existing dispatch functions. Original atlas crops, source alpha, colours, outlines, proportions, clipping and unique IDs remain. Unknown species/discovery silhouettes and disabled controls keep their intended states. No contrast filter, averaging grid, downsample, palette rewrite or new raster is introduced. This does not claim to redesign the coins/pebbles or to resolve every report of faded artwork; the new browser/phone comparison remains to do.

Legacy foodShape45 callers now resolve the current kitchen sprite for known kitchen IDs, preserving fallback art for unrelated items. The home cooking shortcut, originally populated before that renderer existed, gets the current fried-egg sprite without replacing its button handler. Nutrition text, recipes, stock, item ownership and progression remain native.

## Verification and limits

Automatic checks pass for coin/doubloon/pebble/wood/shell/glass dispatch through artIcon, foodIcon, objectIcon11 and propIcon34, eighteen kitchen foods through foodIcon and legacy shape callers, root/image rendering flags, correct atlases/crops and unique clip IDs. The current cooking shortcut, species/unknown fallbacks and unchanged save/stock/preferences are covered. Retained first/repeat-find, dismissal/stale controls, rod recipe/checklist/save tests pass. Retained equipment ownership/stale guards and cooking strip selection, actual ingredient consumption, one-time meal output, cook-again and save stocks pass. The retained equipment check was updated only for the current build and the already-established 0.104 open beach access.

Native unchanged source crops were rendered with smoothing disabled at 64px and visually reviewed for coin, doubloon, pebble and nine kitchen examples. Browser QA could not start because the shared preview was occupied by another active build; that preview was left running. No browser comparison, fridge/cooking layout or phone review is claimed here. Device pixel density, browser scaling, perceived contrast, touch and performance remain to review. Existing 0.106 browser results remain historical, not new 0.107 evidence.

Packaging checks syntax, aliases/version, local/cache references, repeatable assembly, unchanged rasters/fishing/golf/character renderer, exact cumulative 0.83 reconstruction and unique ZIP entries/CRC. Saved ZIP copies are checked by exact bytes, SHA256 and CRC before delivery. Nothing pushed or deployed.

## Historical release notes

# Archipelago 0.106 - Islands in a line

## Single-line island title

The two-row 0.93 title is replaced with one curved row spelling ARCHIPELAGO. Eleven contiguous sections of the existing logo-v15.png are cropped through SVG viewports. Each viewport retains its native width/height and source aspect ratio; no new raster, stretching, recolouring or letter font is introduced. A static outer translation places each section on a shallow arc; a separate inner group supplies a small four-step vertical bob. Native crop bounds include the tree tops and shore edges, with motion room inside the outer viewBox.

The title keeps one accessible name and the existing menu controls. Scene animation off stops all eleven groups. Reduced-motion CSS disables the bob, hidden tabs and leaving the menu stop it through transient class state, and return to the menu follows the current preference. No persistent fields, save migration, item changes or audio changes. The tagline remains absent. Original PNG/cache references, current loading shack and shared character renderer remain.

## Verification

Automatic checks pass for the ordered eleven-letter sequence, complete contiguous source width, unchanged crop proportions, curve/float bounds, scoped nested SVG sizing, reduced-motion stylesheet rule, ambient/hidden/menu lifecycle and no save/preference mutation from title synchronisation. Retained actual first/repeat pickup, compact dismissal/stale controls, checklist/craft/save and normal-modal reset tests pass. Packaging validates syntax, aliases/version, local/cache references, repeatable assembly, unchanged rasters/fishing/golf/character renderer, cumulative 0.83 reconstruction and unique ZIP entries/CRC. Saved copies are compared by bytes, SHA256 and ZIP CRC before delivery.

A fresh managed browser preview succeeded. The actual menu was visually checked at 360 x 560 and 430 x 700; menu scrollHeight equalled clientHeight and all five controls stayed in frame. Live CSS inspection found independent float phases for all eleven letters, then no animation on all eleven after switching Scene animation off. Restoring the option resumes normal behaviour. A native crop-layout contact sheet was also reviewed at 360/390/430px widths.

The 0.105 ordinary driftwood and partial repair cards were visually reviewed at 360 x 560, including Keep exploring dismissal back to the beach. The complete repair card measured about 293px high, inside the 560px frame, without inner overflow. Its acquisition overlay still takes precedence normally. This closes the earlier blocked-browser gap for those checked cases; no claim of every discovery panel or phone review. Native first-find/recipe transactions remain unchanged.

Physical Android/PWA performance, pull-to-refresh/Check updates scaling, real touch, sound levels, app return and device reduced-motion behaviour still need review. No push or deployment.

## Historical release notes

# Archipelago 0.105 - Little discoveries

## Smaller first-find cards

FIRST FIND, FOUND AFTER THE STORM and FOUND ON THE ISLAND panels get a scoped content-sized layout using the existing paper/wood frame. Shared native item art sits beside the description, storage text is shorter and action buttons keep 44px minimum heights. Normal modals are untouched by the class. Long content retains inner scrolling rather than page scrolling. The three rod-piece descriptions are shorter and explain why each part is useful.

Ordinary first finds gain a Keep exploring button. It only dismisses the matching current card and checks owner, save slot, scene, modal serial, visibility and one-use state. It does not grant/consume items or change discoveries. Repair cards retain the existing foundTrack88/foundCraft88 controls and guarded native handlers, displaying Track rod repair or View checklist according to existing tracking state. Kept in Key items tells the player where protected repair pieces live. Complete sets still lead to the existing repair recipe. General crafting remains gated by the brothers.

Repeat beach finds retain their native single sound and non-modal quantity banner. Only exact native beach-item name +1 messages are normalised to name × 1. Route/news and unrelated notifications are unchanged. First discovery continues to follow the original saved beachRecords counters; there is no new seen flag or migration. The 0.104 four cleanup credits, stock, rod-piece separation and other-island rules remain.

## Verification and limits

Automatic tests pass for actual first and repeat driftwood collection, original bucket quantities/cleanup/rod separation, compact class/content, valid and duplicate dismissals, closed/replaced/hidden/wrong-owner/slot/scene controls, and normal-modal class reset. Native repair finds retain Track/View checklist, all-parts crafting, protected ownership and save-load; general crafting does not unlock. Repeat formatting uses actual native item names and leaves unrelated messages intact. Retained 0.104 cleanup, legacy-save and early beach/rod/pool pointer-flow checks pass.

The managed preview server started, but the existing browser tab was on a browser error URL and inspection was blocked by browser policy. Browser QA was stopped. No browser screenshot, visual card-layout review or phone testing is claimed. The CSS is scoped to discovery cards and retains viewport bounds and inner overflow, but actual text fit, frame spacing, scrolling and touch comfort still need visual/physical-phone review. Existing shared images and character art are unchanged.

Packaging checks syntax, aliases/version, local/cache references, repeatable assembly, unchanged rasters/fishing/golf/character renderer, exact cumulative reconstruction over 0.83 and unique ZIP entries/CRC. Saved ZIPs are read back and checked by bytes, SHA256 and CRC before delivery. Nothing pushed or deployed.

## Historical release notes

# Archipelago 0.104 - A clearer shore

## Cleanup through activities

Old Rayne's four existing storm credits are retained. Woodland (index 1) and fishing-pier (index 3) keep their larger reachable map piles and existing approach-clearance gates. Beach (index 0) and rock pools (index 2) no longer have separate clickable map piles or pre-entry gates. Their broad activity buttons now explain Tidy inside. Small noninteractive shared wood props mark the remaining shore work and disappear when that credit is earned.

Collecting exposed ordinary driftwood through native beach raking and bucket drop clears the beach credit once. It grants only the existing one wood pickup, never a damaged rod, twig or line. If an unfinished home patch has no available wood, a native wood find is seeded into a free or already-collected slot without replacing any uncollected find, exposure or detector marker. Full patches with no reusable slot remain intact; gathering a find and returning, or a fresh patch, makes room.

Home pools contain one readable shared wood sprite near the lower stones, with a generous hit region. Dragging it into the usual bucket adds one driftwood to Backpack > Beach finds, then credits the pools. It does not count as an animal or alter creature records. Cancelled/outside drops restore it. Other decorative pool wood is removed on Old Rayne so the movable piece is distinct; stones and shells remain. After clearing, the wood stays absent on later visits. The existing night tint applies to it. App hiding or focus loss cancels its held gesture.

An optional After the storm side-checklist entry appears after the first shack visit. It reads the four existing saved credits, gives the next place/action, and disappears when all four are complete. It introduces no extra cleanup quota or new reward. Main rod/timber progression continues independently. Previous clearance, old-save access, stock and repair progress are retained. Other-island beach finds work normally and do not credit Old Rayne. No new persisted cleanup state, raster art, renderer/arm, ferry rules or golf changes.

## Checks and limits

Automatic checks pass for two remaining map piles, beach/pool entry, actual native wood transactions, four one-use credits, saved recovery/checklist, separate buried repair pieces, legacy access and retained rod/egg/creature stock. Cancellation, covered finds, hidden tabs, modals, wrong owner/slot/scene, removed/replaced objects, refreshed pool identities and other-island drops are covered. An integration check walks into the native beach activity, collects driftwood, obtains the visible damaged rod, rakes the twig, detects/digs line, completes the real repair recipe, keeps general crafting gated, drags pool wood through native pointer down/move/up and reloads the saved result.

Retained 0.103 receipt/27-appearance pose, collection, notebook/research gate and save tests pass. Actual map and pool canvases were rendered at 390px width and visually inspected before/after collecting wood. Shared native props are reused. Browser preview failed to connect and its subsequent reload was blocked; no successful browser or HTML-layout review is claimed for this release. Physical-phone drag targets, label layout, scrolling, sound levels and app return remain to test. Native render checks do not verify touch comfort.

Packaging checks syntax, version/aliases, local/cache references, repeatable assembly, unchanged rasters/fishing/golf/character renderer, cumulative 0.83 reconstruction, unique ZIP entries and CRC. Both saved ZIPs are read back and compared by bytes, SHA256 and CRC before delivery. Nothing pushed or deployed.

## Historical release notes

# Archipelago 0.103 - The original arm

## Focused pose correction

The user rejected 0.102's separately drawn elbow and requested a vertical flip of the resting arm at the shoulder. characters-v103.js now isolates the dressed resting left arm's native pixels and reflects them vertically at the sleeve join. It uses the original hand, thickness, length, colours and shading with no scaling or replacement arm polygons. The source footprint is cleared while the torso, skirt/trousers, hair and lower body remain. Lift and hold use this same reflected pose; the original idle frame remains the start/end. There is no interpolated arm stretch. The item stays overhead.

Only the renderer selection, release references and documentation change. Game logic differs from 0.102 only in its version string. No item/stock/save migration, acquisition timing, queue, collection, audio, ferry, raster or golf change.

## Verification

Automatic pixel checks pass for 27 hair/colour/bottom combinations: both item poses reproduce the reflected resting arm, and all pixels outside the source/destination masks stay unchanged. Receipt tests pass for actual starter-rod repair/purchase, camera/notebook queues, automatic/one-use completion, time pause, retained craft view/coins/supply slots, hidden pause, pending reload, legacy no-replay and owner/slot/scene guards. Fish/Animals/Herbs sections, released records, best/location details, Back, botanical/research gates and unchanged stocks/rewards pass. Retained door sound tests pass.

Browser visual review checked rest/reflected hold and complete return to the craft view at 360 x 560, plus the final hold at 390 x 700. Three native appearances were compared side by side. Tests used synthetic Story-test fixtures; physical-phone appearance, animation pacing, audio and app-return review remain. Packaging checks cumulative 0.83 reconstruction, syntax, version/aliases/cache/references, repeatable assembly, unchanged rasters/fishing/golf and ZIP integrity. Saved ZIP copies are read back and checked against byte counts, SHA256 and CRC before delivery. No push or deployment.

## Historical release notes

# Archipelago 0.102 - A gentler lift

## Corrected acquisition pose

The 0.101 raised arm was too long and thin. Independently drawn native-grid lift and hold poses replace the coordinate-band stretch. Hannah bends her elbow beside her head while the item floats overhead. The hand no longer reaches above the skull. Sleeve, shoulder, elbow, forearm and palm stay connected, with the same skin and clothing palette. Resting face, garments, lower body and feet are unchanged across tested appearances. No raster artwork is replaced.

The 0.101 cosmetic seen/pending queue, actual ownership checks, legacy no-replay behaviour, interruption handling and one-use completion remain. The scene continues to pause time, needs and underlying activities and then restores the craft/store view. No new persistent fields or item grants.

## Nat's cabin door

A soft synthesised hinge/latch cue accompanies the intro door opening and Nat returning inside. It fires once per transition, with the close cue after the authored return threshold. It follows existing FX/master volume and audio-unlock settings, and observes hidden-tab, save-owner/slot, skipped-scene and reduced-motion guards. Native movement, dialogue, ferry schedules and door artwork are unchanged.

## Verification

Automatic checks pass for three hair/clothing combinations, unchanged face/lower-body pixels, complete in-frame sprites, connected pose coordinates and an arm joint-chain length within 20 percent of rest. Actual rod repair/purchase, camera/notebook receipts, one-use completion, hidden pause, pending reload, legacy ownership, owner/slot/scene controls, collection sections/detail Back, botanical and research gates, and unchanged stock/rewards pass. Door tests cover one-time opening/closing, return threshold, hidden/reduced-motion/skip behaviour and FX/unlock/volume routing. Packaging validates JavaScript syntax, aliases/version, references/cache, repeatable assembly, unchanged rasters/fishing/golf, cumulative reconstruction from 0.83 and ZIP CRC.

Browser visual review used a synthetic Story-test fixture and the actual renderer at 360 x 560 and 430 x 700. Rest/lift/hold were inspected, the celebration completed back into the retained craft view, and a corrected hold screenshot was captured. A native contact sheet compared three appearances. These are development checks, not physical-phone testing. Android/PWA audio loudness, real-time animation pacing, app return and the full opening still need phone review. No push or deployment.

## Retained 0.101 details

# 0.101.0 - Something to keep

Cumulative over complete installed 0.83 or later. Replace matching files, merge assets and retain everything else. Nothing pushed or deployed. Ongoing development, not a release candidate. No raster replacements, new quests, fishing/golf/ferry-rule changes or inventory quantity migrations. Main/Story-test save keys remain.

## New key-item moments

A common acquisition watcher reads the existing Key items ownership view at save time. New starter/upgraded rods, repair pieces, beach tools, the owned wildlife camera and Kyra's field notes enter a cosmetic receipt queue. Ordinary food, catches and repeat quantities keep their existing small notifications. A receipt never awards an item, spends coins or uses a supply slot.

Hannah raises her hand above her head, the item icon sparkles overhead and the chosen player/item names appear as “[Name] got the [Item]!” An existing gentle gift cue follows sound preferences. The shared player renderer adds native-grid lift/hold poses with connected shoulder, elbow, forearm and hand, intact face/clothing and grounded feet. Small disconnected remnants of the old lowered-arm outline are removed only inside its footprint. Normal player/brother art remains. A small pixel camera UI icon fills the previously empty camera artwork. No PNG is replaced.

The receipt lasts about 2.65 active seconds. Continue/Escape is available after the initial gesture. Reduced motion or ambient-animation-off displays the raised pose without sparkle movement. Time, needs, controller updates, cooking, boat motion and post pause beneath it; the underlying craft/store/activity view stays intact. Hidden tabs pause its age. Dialogue, crossings, sleep, story scenes, held finds and active fishing take precedence. Owner/slot/scene and one-use guards reject stale completion.

The new keyMoments101 save record stores cosmetic seen/pending IDs only. Legacy saves snapshot existing ownership without replaying past acquisitions. Valid interrupted receipts remain pending across reload and finish once. Loading a different save cancels the transient scene without consuming another save's pending receipt. Existing ownership, discoveries, coins and stocks remain in their original records.

## The collection book

A book button sits beside the request checklist and Backpack in the top bar. It opens the same view as Journal -> Island collection. The paper page has a bound edge, faint ruled lines, section tabs and fixed footer. Only the inner page scrolls. Fish and Animals use existing approved species artwork, silhouettes, discovery flags, measurements and native detail/location views. Animals includes rock pools, woodland and photographed wetland wildlife. Recorded entries have clear ticks; released wildlife still counts.

Herbs appears only after Kyra's field-note handover. It uses botanical names, existing plant discoveries and protected backpack gathering quantities. Unknown plants do not reveal their names. No early medicine or unknown Mini/Mona notebook pages are added. Research sharing keeps its native dock/Kyra and reward conditions. Book viewing does not mutate collections or grant rewards. Detail Back returns to the selected section, with per-section inner scroll retained until close/load. Other journal notes, equipment and memories stay available.

Date/time, needs, request checklist and Backpack remain in the top bar; utility targets are 44px wide. The collection control refuses travel/dialogue, sleep, active casts and held finds.

## Checks and phone limits

Automatic checks cover actual starter-rod repair and purchased coastal rod, custom-name escaping, one-use receipts, camera/notebook queues, automatic completion, clock/time pause, retained craft view/coins/supply slots, hidden pause, pending reload, legacy no-replay and owner/slot/scene guards. Native pose checks compare face and lower-body pixels across three hair/top/clothing combinations and verify the raised hand stays in frame. Collection checks cover sections, released catches/best/location details and Back, botanical/herb/research gates, unchanged discovery/stock/reward records and stale controls. Retained 0.100 visitor/notebook/save and 0.98 equipment/cooking regressions are run. Packaging checks syntax, aliases/version, references/cache list, repeatable assembly, unchanged rasters/fishing/golf, cumulative 0.83 reconstruction and ZIP CRC.

Browser review uses excluded native-game fixtures for the book, top bar and acquisition moment at phone-sized layouts. A held pose preview is QA-only. Physical-phone touch/scroll comfort, celebration timing/sound, successive tools, full opening-to-Pinewatch progression and Android/PWA suspend/resume still need review. No physical-phone playtest or full naturally timed ferry journey is claimed.
