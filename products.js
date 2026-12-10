// ===== Scentora Aura product data. Edit names, prices and text here. =====
const COLLECTIONS = {
  her:    {name:'For Her',  hero:'hero-her.jpeg',    pos:'center 38%', title:'Fragrances for Every Side of You', text:'From soft and romantic to bold and confident, find the scent that matches your mood.', acc:'#e0488a'},
  him:    {name:'For Him',  hero:'hero-him.jpeg',    pos:'center 50%', title:'Strength in Every Spray', text:'Confident, timeless fragrances with depth and character.', acc:'#1f3a5f'},
  kids:   {name:'Kids',     hero:'hero-kids.jpeg',   plain:1, title:'Gentle Gift Sets for Little Ones', text:'Playful sets for boys and girls, each with a perfume, body mist and body spray.', acc:'#6f8fd0', group:1},
  unisex: {name:'Unisex',   hero:'hero-unisex.jpeg', pos:'center 45%', title:'One Scent, Made for Everyone', text:'Inclusive fragrances to share or keep for yourself.', acc:'#6b8f71'},
  home:   {name:'Home',     hero:'hero-home.jpeg',   pos:'center',     title:'Turn Your Space Into a Feeling', text:'Reed diffuser and candle sets to scent every room.', acc:'#b9773a'}
};
// id, collection, name, price (30ml), scent/group, sizes, badge, description, notes (top|heart|base)
const ROWS = [
['veloura','her','Veloura',85,'Gourmand','30,50,100','BESTSELLER','Soft, creamy and warm, an orchid and vanilla scent.','Orchid|Vanilla bean|Amber'],
['lavelle','her','Lavelle',90,'Floral','30,50,100','','A calming lavender bouquet on a base of soft musk.','Lavender|Violet|Soft musk'],
['rose-majeste','her','Rosé Majesté',89,'Floral','30,50,100','BESTSELLER','A deep velvet rose with saffron and warm woods.','Saffron|Rose|Oud wood'],
['santal-velours','her','Santal Velours',98,'Woody','30,50','NEW','Creamy sandalwood wrapped in a golden shimmer.','Cardamom|Sandalwood|Amber'],
['nocturne-royale','her','Nocturne Royale',105,'Fruity','30,50,100','LIMITED','Dark plum and blackcurrant for special evenings.','Blackcurrant|Plum|Patchouli'],
['cashmere-kiss','her','Cashmere Kiss',92,'Fresh','30,50,100','NEW','Jasmine and pearly musks, light and clean.','Mandarin|Jasmine|Cashmere musk'],
['azur-majestic','him','Azur Majestic',95,'Fresh','30,50,100','NEW','Crisp citrus and sea air for everyday confidence.','Bergamot|Sea salt|Cedar'],
['oud-sovereign','him','Oud Sovereign',110,'Oriental','50,100','BESTSELLER','Rich, smoky oud for a commanding presence.','Saffron|Oud|Amber'],
['ambre-sultan','him','Ambre Sultan',95,'Oriental','30,50,100','BESTSELLER','Glowing amber and cardamom with a leathery warmth.','Cardamom|Amber|Leather'],
['vert-noble','him','Vert Noble',98,'Fresh','30,50,100','','Green citrus peel over earthy vetiver.','Lime peel|Vetiver|Moss'],
['cuir-obsidian','him','Cuir Obsidian',105,'Woody','30,50,100','LIMITED','Black pepper and smooth leather, bold and dark.','Black pepper|Leather|Patchouli'],
['sillage-argent','him','Sillage Argent',100,'Woody','30,50','','Lavender and driftwood with a lasting trail.','Lavender|Driftwood|Musk'],
['ocean-explorer','kids','Ocean Explorer Set',65,'Boys','','NEW','A fresh sea-breeze set for little explorers.','Sea breeze|Water lily|Pearl musk'],
['dino-roar','kids','Dino Roar Set',69,'Boys','','BESTSELLER','A fun green set for little dinosaur fans.','Green apple|Fern|Soft musk'],
['little-champion','kids','Little Champion Set',62,'Boys','','','A clean, sporty set for little winners.','Citrus|Mint|Cotton musk'],
['little-princess','kids','Little Princess Set',69,'Girls','','BESTSELLER','A sweet floral set in lilac and gold.','Pear|Peony|Vanilla'],
['sunshine-buddies','kids','Sunshine Buddies Set',65,'Girls','','','A sunny, gentle set with a juicy citrus scent.','Orange|Daisy|Soft musk'],
['strawberry-dreams','kids','Strawberry Dreams Set',69,'Girls','','NEW','Sweet strawberry and cream for a dreamy day.','Strawberry|Cream|Vanilla'],
['pure-aura','unisex','Pure Aura',90,'Fresh','30,50,100','','Clean, airy musk with a hint of white tea.','White tea|Iris|Musk'],
['saffron-veil','unisex','Saffron Veil',98,'Oriental','30,50,100','NEW','Warm saffron and rose petals in a velvet blend.','Saffron|Rose|Amber'],
['ambre-mystique','unisex','Ambre Mystique',92,'Gourmand','30,50,100','BESTSELLER','Golden amber and vanilla pods, soft and glowing.','Amber|Vanilla pod|Tonka'],
['santal-prive','unisex','Santal Privé',96,'Woody','30,50,100','','Creamy sandalwood on a bed of soft cashmere.','Cardamom|Sandalwood|Cashmere'],
['velvet-dusk','unisex','Velvet Dusk',94,'Fruity','30,50','NEW','Ripe fig and dark tea at the end of the day.','Fig|Black tea|Cedar'],
['amber-residence','home','Amber Residence Set',72,'Oriental','','BESTSELLER','A warm amber candle and diffuser for a cosy home.','Amber|Resin|Warm woods'],
['cashmere-glow','home','Cashmere Glow Set',68,'Gourmand','','','Vanilla and tonka bean with soft cashmere woods.','Vanilla|Tonka bean|Cashmere woods'],
['jardin-vert','home','Jardin Vert Set',66,'Fresh','','NEW','Green leaves, bergamot and vetiver, like a garden.','Green leaves|Bergamot|Vetiver'],
['oud-nocturne','home','Oud Nocturne Set',65,'Woody','','BESTSELLER','Oud, cedarwood and amber for a dramatic evening.','Oud|Cedarwood|Amber'],
['ivory-serenity','home','Ivory Serenity Set',70,'Fresh','','','White tea, bergamot and soft musk for calm rooms.','White tea|Bergamot|Soft musk'],
['rose-eternelle','home','Rose Eternelle Set',74,'Floral','','NEW','A romantic rose diffuser and candle in blush glass.','Rose|Peony|Soft musk']
];
