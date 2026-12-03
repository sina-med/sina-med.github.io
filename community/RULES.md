# Realtime Database rules

`database.rules.json` is the complete rule set for the Firebase Realtime Database, the same as the console
on 3 December 2026 plus the link checks (chat messages, thread titles and thread posts refuse web addresses,
except from the moderator).

To publish: Firebase console → Realtime Database → Rules → select everything → paste the whole file → Publish.

`chat-rules.json` and `friends-rules.json` are the same rules split by feature; keep all three in step when a rule changes.
The link pattern in the rules must match LINKY in `js/community.js`.
