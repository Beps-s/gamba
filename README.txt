BONUS HUNT – SETUP (about 5 minutes)

Files
  index.html   -> the site your friends use: search slots, tap one, send
  overlay.html -> YOUR side panel: scoreboard + friends' picks, no tools, updates by itself
  host.html    -> the TOOLS: whoever fills in bonuses/payouts opens this (you or a helper)
  board.js     -> the scoreboard, shared by overlay.html and host.html
  config.js   -> settings (your private topic name is already filled in)
  slots.json  -> the slot list

1) Put it on GitHub Pages
   - github.com > New repository (e.g. "slots") > Public > Create repository
   - Click "uploading an existing file" > drag in all the files > Commit changes
   - Settings > Pages > Source: "Deploy from a branch" > branch: main, folder: / (root) > Save
   - Wait a minute. Your links:
       Friends:  https://YOURNAME.github.io/slots/
       You:      https://YOURNAME.github.io/slots/overlay.html
       Helper:   https://YOURNAME.github.io/slots/host.html
   - Send the first link to your friends, the host.html link only to your helper.

2) Brave side panel
   - Install a side-panel extension from the Chrome Web Store (e.g. "SidePanel Buddy")
   - Open your overlay.html link in it.
   - In Discord, share the Brave window: the side panel is part of it.

How it works
   Suggestions travel through ntfy.sh (free, no account). The topic name in config.js
   acts like a password: anyone who knows it can send suggestions. If you get spam,
   change the topic in config.js (any random letters) and re-upload it.
   ntfy keeps messages for several hours, so picks sent while your page was closed
   still show up when you open it.

   The helper's host.html sends every change to your overlay within a couple of seconds.
   Only one person should use host.html at a time. If the helper opens it in a new
   browser, it picks up the current hunt automatically.

Getting Stake's full list (with pictures)
   Open stake-export.js and follow the 3 steps at the top. It downloads a new slots.json;
   upload it to GitHub to replace the old one (Add file > Upload files).
   You don't need to upload stake-export.js itself.

Adding slots
   Edit slots.json on GitHub (pencil icon) and add a line like:
     {"name": "Slot name", "provider": "Provider"},
   Friends can also suggest anything not in the list from the search box.
