MUSIC SECTION: WHERE TO PUT YOUR FILES
=======================================

Put your finished tracks in THIS folder (audio/).

The site already has three slots. Name your files exactly:

    track-1.mp3
    track-2.mp3
    track-3.mp3

As soon as a file with that name is in this folder, its player appears on the
website automatically. Until then it shows "Preview coming soon".
No code changes needed.

OPTIONAL: a preview of the Verdigris pack for the shop card:

    verdigris-demo.mp3

(Same idea: if the file exists, a player appears on the Verdigris card.
If not, nothing is shown.)

TITLES, PACK NAMES AND COVER ART
--------------------------------
Open index.html and find the list called TRACKS (search for "TRACKS").
Change title (track name), pack (which pack it was made with) and img
(a cover image from the assets folder, e.g. '12' means assets/mal-12.webp).

TO ADD A FOURTH TRACK
---------------------
Copy one line in TRACKS, change the number in src to 'audio/track-4.mp3',
and put track-4.mp3 in this folder.

TIPS
----
* Use MP3 (about 192 kbps). WAV files are far too big for a website.
* Keep each file under 25 MB if you upload through the GitHub website.
* Check the exact spelling and lowercase of the filenames.


SAMPLE PREVIEWS ON PRODUCT PAGES
--------------------------------
Each pack's own page has 5 preview slots. Those files go in audio/samples/
(see audio/samples/README.txt for the filenames).
