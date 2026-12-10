BONUS HUNT – SETUP (about 5 minutes)

Files
  index.html  -> the site your friends use: search slots, tap one, send
  host.html   -> YOUR tracker + overlay (open it in the Brave side panel)
  config.js   -> settings (your private topic name is already filled in)
  slots.json  -> the slot list

1) Put it on GitHub Pages
   - github.com > New repository (e.g. "slots") > Public > Create repository
   - Click "uploading an existing file" > drag in all 4 files > Commit changes
   - Settings > Pages > Source: "Deploy from a branch" > branch: main, folder: / (root) > Save
   - Wait a minute. Your links:
       Friends:  https://YOURNAME.github.io/slots/
       You:      https://YOURNAME.github.io/slots/host.html
   - Send only the first link to your friends.

2) Brave side panel
   - Install a side-panel extension from the Chrome Web Store (e.g. "SidePanel Buddy")
   - Open your host.html link in it.
   - Use "Hide controls" when you're live so only the scoreboard shows.
   - In Discord, share the Brave window: the side panel is part of it.

How it works
   Suggestions travel through ntfy.sh (free, no account). The topic name in config.js
   acts like a password: anyone who knows it can send suggestions. If you get spam,
   change the topic in config.js (any random letters) and re-upload it.
   ntfy keeps messages for several hours, so picks sent while your page was closed
   still show up when you open it.

   Your hunt (bonuses, payouts) is saved in the browser where you edit it. Always use
   host.html in the same place (the side panel), or the list won't be there.

Adding slots
   Edit slots.json on GitHub (pencil icon) and add a line like:
     {"name": "Slot name", "provider": "Provider"},
   Friends can also suggest anything not in the list from the search box.
