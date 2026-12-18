/* =====================================================
   PRODUCTS: edit this list to change the shop AND the product pages.

   id       unique code, used in the page link (product.html?id=p1)
   cat      serum | samples | loops | wavetables
   name     pack name
   desc     short line shown on the shop card
   about    (optional) longer text for the product page (blank line = new paragraph, use \n\n)
   inside   (optional) bullet list under "What's inside" on the product page
   compat   (optional) compatibility line on the product page
   meta     (optional) short line, e.g. '101 presets · Serum 2'
   has      (optional) list of tags, e.g. ['Bass','Leads']
   price    shown once the product is buyable
   img      cover image number from assets (e.g. '03' = assets/mal-03.webp)
   payhip   Payhip product code (end of the Payhip link). No code = 'Coming soon'
   demo     (optional) one preview file shown on the shop card
   previews (optional) names for the 5 sample previews on the product page

   SAMPLE PREVIEWS: each product page has 5 preview slots. Put the files in
   audio/samples/ named after the pack in lowercase:  verdigris-1.mp3 ... verdigris-5.mp3
   They appear automatically. See audio/samples/README.txt
   ===================================================== */
const PRODUCTS=[
  {id:'p1',cat:'serum',name:'Verdigris',desc:'A full bank of 101 Serum 2 presets, from bass and leads to pads, textures and drum hits.',meta:'101 presets · Serum 2',has:['Bass','Leads','Pads','Textures','Drum hits'],price:'£14',img:'03',isNew:true,payhip:'w3Z8L',demo:'audio/verdigris-demo.mp3',
    about:'Verdigris is a full bank of 101 presets for Serum 2, covering a mixture of bass, leads, pads, textures and drum hits.\n\nUse it as a complete toolkit for a track, or pick out single sounds to build on. Load a preset, adjust the macros and make it your own.',
    inside:['101 Serum 2 presets','Bass, leads, pads, textures and drum hits','Instant download after purchase','Each pack can be downloaded 3 times'],
    compat:'Requires Serum 2.'},
  {id:'p2',cat:'serum',name:'Shard',desc:'Aggressive bass and lead presets for Serum 2.',price:'£12',img:'04'},
  {id:'p3',cat:'samples',name:'Cut Glass',desc:'One-shot drums, hits and textures.',price:'£15',img:'01'},
  {id:'p4',cat:'samples',name:'Oxide',desc:'Processed percussion and foley.',price:'£10',img:'09'},
  {id:'p5',cat:'loops',name:'Streak',desc:'Drum loops.',price:'£12',img:'07'},
  {id:'p6',cat:'loops',name:'Vein',desc:'Bass and synth loops in key.',price:'£12',img:'11'},
  {id:'p7',cat:'wavetables',name:'Obsidian',desc:'A random selection of 50 evolving wavetables, built to move.',meta:'50 wavetables · Serum 2',price:'£5',img:'05',isNew:true,payhip:'AdsVF',
    about:'Obsidian is a collection of 50 evolving wavetables, a random selection of sounds that shift, warp and change as you move through them.\n\nSweep the wavetable position for slow, shifting pads, sharp evolving basses, and textures that keep changing. Each one is a starting point, so load it into your synth, automate the position, and see where it goes.',
    inside:['50 evolving wavetables','Instant download after purchase','Each pack can be downloaded 3 times'],
    compat:'WAV wavetables for Serum 2'},
  {id:'p8',cat:'wavetables',name:'Basalt',desc:'A random selection of 50 evolving wavetables, built to move.',meta:'50 wavetables · Serum 2',price:'£5',img:'06',payhip:'jreXw',
    about:'Basalt is a collection of 50 evolving wavetables, a random selection of sounds that shift, warp and change as you move through them.\n\nSweep the wavetable position for slow, shifting pads, sharp evolving basses, and textures that keep changing. Each one is a starting point, so load it into your synth, automate the position, and see where it goes.',
    inside:['50 evolving wavetables','Instant download after purchase','Each pack can be downloaded 3 times'],
    compat:'WAV wavetables for Serum 2'}
];
