MUSIC: WHERE TO PUT YOUR FILES
==============================

1. Put each finished track (MP3) in THIS folder (audio/).
2. List the track in tracks.js (in the main folder) so the site knows about it.

The three starting tracks use these filenames:

    track-1.mp3
    track-2.mp3
    track-3.mp3

As soon as a file with the right name is in this folder, its player appears on
the website automatically. Until then it shows "Preview coming soon".

ADDING MORE TRACKS
------------------
Open tracks.js and copy one line. Change:
  id    (a new unique code, e.g. 't4')
  title, packs, img, src (e.g. 'audio/my-song.mp3')
Put new tracks at the TOP of the list: music.html shows them in list order.
Only tracks with featured:true appear on the home page (keep it to 3).

OPTIONAL: a preview of the Verdigris pack for the shop card:

    verdigris-demo.mp3

SAMPLE PREVIEWS ON PRODUCT PAGES
--------------------------------
Each pack's own page has 5 preview slots. Those files go in audio/samples/
(see audio/samples/README.txt for the filenames).

TIPS
----
* Use MP3 (about 192 kbps). WAV files are far too big for a website.
* Keep each file under 25 MB if you upload through the GitHub website.
* Check the exact spelling and lowercase of the filenames.
