/* =====================================================
   TRACKS: music made with your packs.
   - The home page spotlights up to 3 tracks (the ones with featured:true).
   - The "View more" page (music.html) lists ALL tracks, newest first:
     put new tracks at the TOP of this list.

   id        unique code, used in the page link (track.html?id=t1). Letters/numbers only
   title     track name
   packs     pack(s) used, e.g. ['Verdigris'] or ['Verdigris','Obsidian'].
             Spell them exactly like the pack name in products.js to get a link
   img       cover image number from assets (e.g. '12' = assets/mal-12.webp)
   cover     (optional) your own cover instead, e.g. 'assets/my-cover.jpg'
   src       the audio file, e.g. 'audio/track-1.mp3'. Upload it to the audio folder
   featured  true = shown on the home page (keep it to 3)
   about     (optional) a few sentences about the track. \n\n starts a new paragraph
   links     (optional) buttons to elsewhere, e.g.
             [{label:'Listen on Spotify', url:'https://open.spotify.com/...'}]
   ===================================================== */
const TRACKS=[
  {id:'t1',title:'Track one',  packs:['Verdigris'],img:'12',src:'audio/track-1.mp3',featured:true},
  {id:'t2',title:'Track two',  packs:['Verdigris'],img:'14',src:'audio/track-2.mp3',featured:true},
  {id:'t3',title:'Track three',packs:['Verdigris'],img:'08',src:'audio/track-3.mp3',featured:true}
];
