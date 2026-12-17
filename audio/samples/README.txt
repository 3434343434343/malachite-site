SAMPLE PREVIEWS FOR EACH PACK
=============================

Every pack has its own page with 5 preview slots. Put the preview files
in THIS folder (audio/samples/).

Name them after the pack, in lowercase, with a number from 1 to 5:

    verdigris-1.mp3  verdigris-2.mp3  verdigris-3.mp3  verdigris-4.mp3  verdigris-5.mp3
    shard-1.mp3      shard-2.mp3      ...
    cut-glass-1.mp3  (spaces become hyphens)

When a file is in the folder its player appears automatically.
Slots without a file say "Preview coming soon". No code changes needed.

OTHER PACKS: obsidian, basalt, shard, cut-glass, oxide, streak, vein
(these are the current names in products.js. If you rename a pack, the
filenames change to match the new name.)

LABELS: to give a slot a name instead of "Preview 1", open products.js and add
a line to that pack, for example:
    previews:['Reese bass','Lead','Pad','Texture','Drum hit']

TIPS
* Use MP3 (about 192 kbps). Keep each file under 25 MB.
* Check the spelling and lowercase of each filename.
