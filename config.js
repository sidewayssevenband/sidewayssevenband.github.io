// Everything you are likely to change lives in this file.
const SITE = {
  // Booking inquiries and the contact links use this address.
  email: 'booksidewaysseven@gmail.com',
  // This address is copied on every inquiry and listed on the Contact page. Leave it empty to remove it.
  emailAlso: 'beisenhard@hotmail.com',

  // Add a number, such as '(303) 555-0100', and it appears on the Contact page.
  phone: '',

  // 'email'   = the form writes the inquiry and the visitor sends it from their own email.
  // 'netlify' = the form sends by itself. Turn this on only after Netlify form
  //             detection is enabled and a test inquiry has arrived (see README.md).
  formMode: 'email',

  // Makes every form send by itself. Create a free form at formspree.io with the booking email,
  // then paste its address here, such as 'https://formspree.io/f/abcdwxyz'. Send a test before running ads.
  formEndpoint: 'https://formspree.io/f/mvkrnpwd',

  // Measurement. Both stay off while empty. ga4 looks like 'G-XXXXXXXXXX', metaPixel is a long number.
  ga4: '',
  metaPixel: '',

  showsTitle: 'Two shows in one weekend',

  // ics is the file for iPhone and Outlook calendars. Leave it out and only the Google button shows.
  // start and end carry Denver's winter offset (-07:00); use -06:00 in summer.
  shows: [
    {
      id: 'broken-bow', ics: 'cal/broken-bow.ics', day: '9', dayClass: 'n9',
      date: 'Saturday, January 9', time: '4–8pm',
      venue: 'Broken Bow', address: '2201 Lawrence St, Denver, CO',
      start: '2027-01-09T16:00:00-07:00', end: '2027-01-09T20:00:00-07:00',
      logo: 'img/logo-broken-bow.webp', logoAlt: 'Broken Bow', logoW: 888, logoH: 255,
      poster: 'img/poster-broken-bow.webp', posterAlt: 'Sideways Seven at Broken Bow, Saturday, January 9, 4 to 8pm'
    },
    {
      id: 'stockyard-saloon', ics: 'cal/stockyard-saloon.ics', day: '10', dayClass: 'n10',
      date: 'Sunday, January 10', time: '3–7pm',
      venue: 'Wide Open Saloon at the Stockyards', address: '4701 N Marion St, Bldg C, Denver, CO',
      note: 'Our Stock Show date',
      tickets: 'Free live music',
      start: '2027-01-10T15:00:00-07:00', end: '2027-01-10T19:00:00-07:00',
      logo: 'img/logo-stock-show.webp', logoAlt: 'National Western Stock Show', logoW: 888, logoH: 340, logoPlate: true,
      poster: 'img/poster-stockyards.webp', posterAlt: 'Sideways Seven at Wide Open Saloon at the Stockyards, Sunday, January 10, 3 to 7pm, free live music'
    }
  ],

  // Booked dates still waiting on a time. When you have the time and address, move the show up into shows.
  later: [
    { date: '2027-02-13', venue: 'Wide Open Saloon', logo: 'img/logo-wide-open.webp', logoW: 420, logoH: 248, town: 'Sedalia' },
    { date: '2027-05-01', venue: 'Wide Open Saloon', logo: 'img/logo-wide-open.webp', logoW: 420, logoH: 248, town: 'Sedalia' },
    { date: '2027-06-05', venue: 'Bud’s Bar and Grill', town: '' },
    { date: '2027-06-12', venue: 'The Hangout', logo: 'img/logo-hangout.webp', logoW: 240, logoH: 240, town: 'Deckers' },
    { date: '2027-07-10', time: '6:30–9:30pm', start: '20270711T003000Z', end: '20270711T033000Z', venue: '105 West Brewing Company', logo: 'img/logo-105-west.webp', logoW: 159, logoH: 240, town: 'Castle Rock' },
    { date: '2027-08-14', venue: 'Happy Canyon', town: '', private: true }
  ],

  // Merch. While price is 0 a piece is a sample: people can put it in the cart and send the band their picks, and nothing is charged.
  // To sell for real: put the price in dollars (price: 28) and fill in checkout below. The cart then shows totals and a Check out button.
  // checkout is the https address that takes the cart and answers with a secure payment page. Prices must also be set there.
  checkout: '',
  merch: [
    { id: 'tee-band', name: 'Classic band tee', about: 'Black tee with the flaming S7 horseshoe. The one the band wears on stage.', tag: 'As worn on stage', pick: 'Size', options: ['S', 'M', 'L', 'XL', '2XL', '3XL'], price: 0 },
    { id: 'tee-big-seven', name: 'Big Seven tee', about: 'Black tee. The band name builds a giant 7 in gold and red.', pick: 'Size', options: ['S', 'M', 'L', 'XL', '2XL', '3XL'], price: 0 },
    { id: 'tee-ringer', name: 'Horseshoe ringer', about: 'Off-white 70s ringer with red trim and the classic S7 horseshoe.', pick: 'Size', options: ['S', 'M', 'L', 'XL', '2XL', '3XL'], price: 0 },
    { id: 'tee-turquoise', name: 'Turquoise ringer', about: 'The same 70s ringer with turquoise trim and a turquoise horseshoe.', pick: 'Size', options: ['S', 'M', 'L', 'XL', '2XL', '3XL'], price: 0 },
    { id: 'tee-stripe', name: 'Striped 7 tee', about: 'Black tee. Turquoise, gold and red stripes turn the corner into a 7.', pick: 'Size', options: ['S', 'M', 'L', 'XL', '2XL', '3XL'], price: 0 },
    { id: 'hoodie', name: 'Horseshoe hoodie', about: 'Heavy black pullover with the S7 horseshoe across the front.', pick: 'Size', options: ['S', 'M', 'L', 'XL', '2XL', '3XL'], price: 0 },
    { id: 'hat', name: 'Trucker hats', about: 'The flaming horseshoe on black or black and charcoal. The main logo on gray and orange or charcoal and orange.', pick: 'Style', options: ['Flaming, black', 'Flaming, black and charcoal', 'Main logo, gray and orange', 'Main logo, charcoal and orange'], price: 0 },
    { id: 'bandana', name: 'Saloon bandana', about: 'Red cotton with the turquoise horseshoe in the middle and horseshoes all the way around.', price: 0 },
    { id: 'can-cooler', name: 'Can coolers', about: 'A set of two: the round badge on turquoise and the striped 7 on black.', price: 0 },
    { id: 'stickers', name: 'Sticker pack', about: 'Four stickers for guitar cases, coolers and truck windows.', price: 0 }
  ],

  // Videos that play on the site itself, so nobody has to sign in to Facebook.
  // Put the .mp4 and a still picture in the video folder.
  videos: [
    { title: 'Under the lights', about: 'One walk past the whole band, mid-song. Filmed by Atom Creech.', src: 'video/under-the-lights.mp4', poster: 'video/under-the-lights.webp' },
    { title: 'White Horse', about: 'Wide Open Saloon, Sedalia. Originally by Chris Stapleton.', src: 'video/white-horse.mp4', poster: 'video/white-horse.webp' },
    { title: 'With a Little Help From My Friends', about: 'Wide Open Saloon, Sedalia. Originally by The Beatles.', src: 'video/little-help.mp4', poster: 'video/little-help.webp' }
  ],
// Recordings that play on the site. The first one is also the play button on the home page.
  // Only add recordings the band owns or has permission to use.
  tracks: [
    { title: 'White Horse', length: '0:28', src: 'audio/new-tune.mp3', credit: 'Live at Wide Open Saloon. Originally by Chris Stapleton.' },
    { title: 'Making Me Look Good Again', length: '0:51', src: 'audio/house-gig.mp3', credit: 'Live at Wide Open Saloon. Originally by Drake White. Recorded by Kohl Aldjo.' },
    { title: 'With a Little Help From My Friends', length: '0:34', src: 'audio/friday-night.mp3', credit: 'Live at Wide Open Saloon. Originally by The Beatles.' }
  ],

  // Shown on the Shows page. Tap to enlarge.
  posters: [
    { src: 'img/poster-both-shows.webp', alt: 'Poster: the whole band in front of a red velvet curtain, with both January shows' },
    { src: 'img/poster-gold.webp', alt: 'Gold poster: the words Sideways Seven form a giant 7 above the band' },
    { src: 'img/poster-blue-stage.webp', alt: 'Poster: a guitarist under blue stage lights framed by a giant gold 7' },
    { src: 'img/poster-two-ink.webp', alt: 'Turquoise poster with a tipped horseshoe' }
  ],

  // Names and roles come from the band's own Facebook graphic.
  members: [
    { name: 'Joy', role: 'Vocals' }, { name: 'Scott', role: 'Vocals' }, { name: 'Liz', role: 'Vocals' }, { name: 'Bruce', role: 'Guitar' },
    { name: 'Mark', role: 'Guitar' }, { name: 'Adios', role: 'Bass' }, { name: 'Jim', role: 'Keys' }, { name: 'Dave', role: 'Drums' }, { name: 'Jay', role: 'Sound engineer' }
  ],

  // From the band's song list posted October 2026. One line per song: title | artist.
  // Anonymous song votes on the Songs page. Change this name to start every count again from zero, or set it to '' to switch voting off.
  voteSpace: 'sidewayssevenband.github.io',
  songs: `Ain’t Goin’ Down|Garth Brooks
Alabama|Cross Canadian Ragweed
Angels & Mercy|The Doobie Brothers
Birthday|The Beatles
Black Magic Woman|Santana
Blue on Black|Kenny Wayne Shepherd
Breakdown|Tom Petty
Call Me the Breeze|Lynyrd Skynyrd
Chicken Fried|Zac Brown Band
Copperhead Road|Steve Earle
Disaster|The Red Clay Strays
Drink in My Hand|Eric Church
Evil Ways|Santana
Fast as You|Dwight Yoakam
Flirtin’ With Disaster|Molly Hatchet
Free Ride|The Edgar Winter Group
Girl Crush|Little Big Town
Gonna Be Alright|Mark Griffin
Gunpowder & Lead|Miranda Lambert
Hard to Handle|The Black Crowes
Here for the Party|Gretchen Wilson
Hey Good Lookin’|Hank Williams
Hold Tight Honey|Lainey Wilson
I Got a Line on You|Spirit
Jolene|Dolly Parton
Little White Church|Little Big Town
Making Me Look Good Again|Drake White
Me and Bobby McGee|Janis Joplin
Melissa|The Allman Brothers Band
Middle of the Road|The Pretenders
Neon Moon|Brooks & Dunn
Never Been Any Reason|Head East
Never Been to Spain|Three Dog Night
Poor, Poor Pitiful Me|Linda Ronstadt
Reelin’ in the Years|Steely Dan
Rhiannon|Fleetwood Mac
Right Where I Need to Be|Gary Allan
Ring of Fire|Johnny Cash
Rock and Roll, Hoochie Koo|Rick Derringer
Runnin’ Down a Dream|Tom Petty
She’s Country|Jason Aldean
Should’ve Been a Cowboy|Toby Keith
Simple Man|Lynyrd Skynyrd
Stay With Me|Faces
Stop Draggin’ My Heart Around|Stevie Nicks and Tom Petty
Suds in the Bucket|Sara Evans
Takin’ Care of Business|BTO
Tennessee Whiskey|Chris Stapleton
The Cowboy Rides Away|George Strait
The Letter|Joe Cocker
The Weight|The Band
The Wild Rover|Derina Harvey Band
Trashy Women|Confederate Railroad
Two More Bottles of Wine|Martina McBride
Vehicle|The Ides of March
Wagon Wheel|Darius Rucker
White Horse|Chris Stapleton
With a Little Help From My Friends|The Beatles`,

  // Past shows, newest first, from the band's Facebook events. Add a line after each gig.
  // Questions on the home page. link is optional.
  faq: [
    { q: 'Where do you play?', a: 'Saloons, bars, barbecue joints and private events, mostly around Denver, Castle Rock and Sedalia, and up in Deckers.', link: ['See the calendar', '#shows'] },
    { q: 'What kind of music is it?', a: 'Country first, with plenty of rock. We play songs by artists like Chris Stapleton, Lainey Wilson, Dolly Parton and Tom Petty, and we play them our way.', link: ['See the songs', '#songs'] },
    { q: 'Do you play private parties?', a: 'Yes. We played six private events in 2026. Send the date, the place and roughly how many people are coming.', link: ['Book the band', '#booking'] },
    { q: 'How much does it cost to book the band?', a: 'It depends on the event. Send an inquiry with the details and we’ll talk price with you directly.', link: ['Send an inquiry', '#booking'] },
    { q: 'Do I need tickets for a show?', a: 'Wide Open Saloon lists its Stockyards shows as free live music. For any other show, check with the venue.' },
  ],

  pastTitle: 'Where we played in 2026',
  past: [
    { when: 'Nov 27', venue: 'Wide Open Saloon', town: 'Sedalia' },
    { when: 'Oct 10', venue: 'The Hangout', town: 'Deckers' },
    { when: 'Sep 5', venue: 'Broken Bow', town: 'Denver' },
    { when: 'Aug 22', venue: 'Bman’s BBQ', town: 'Sedalia' },
    { when: 'Aug 8', venue: 'Sprucewood Inn', town: 'Sedalia' },
    { when: 'Jul 15', venue: 'Savina’s Mexican Kitchen', town: 'Castle Rock' },
    { when: 'Jul 11', venue: 'Bman’s BBQ', town: 'Sedalia' },
    { when: 'Jun 6', venue: 'Bman’s BBQ', town: 'Sedalia' },
    { when: 'May 23', venue: 'Platte River Bar and Grill', town: '' },
    { when: 'May 1', venue: 'Wide Open Saloon', town: 'Sedalia' },
    { when: 'Apr 18', venue: 'The Hangout', town: 'Deckers' },
    { when: 'Feb 7', venue: 'With Buckshot Creek and David Swift', town: '3295 S Broadway, Englewood' }
  ],
  pastNote: 'Plus six private events. In 2025 we also played 105 West Brewing Company, Evergreen Elks Club, Bud’s Bar and Grill, Pines Bar and Grill, and the St. Patrick’s Day Dance Party in downtown Castle Rock.',
  // Photos on the band page. wide: true makes one take half the row on a computer and a full row on a phone.
  gallery: [
    { src: 'img/live-four.webp', alt: 'Four of the band arm in arm in front of the Sideways Seven banner', wide: true },
    { src: 'img/live-lodge.webp', alt: 'The band playing at night on the upstairs deck of a log lodge, lit in pink and blue', wide: true },
    { src: 'img/live-night.webp', alt: 'The band playing under string lights on a wooden stage, with the moon behind the clouds', wide: true },
    { src: 'img/live-deck.webp', alt: 'The band playing on an outdoor wooden deck, two singers laughing in the middle', wide: true },
    { src: 'img/live-crowd.webp?v=2', alt: 'A full dance floor in front of the band at Wide Open Saloon', wide: true },
    { src: 'img/live-farm.webp', alt: 'Two of the singers at the front of an outdoor stage, band banner behind them', wide: true },
    { src: 'img/live-blue.webp', alt: 'A guitarist in a cowboy hat under blue stage lights, keyboard player behind', wide: true },
    { src: 'img/live-patio.webp', alt: 'The band smiling for a photo on a covered patio stage', wide: true },
    { src: 'img/live-selfie4.webp', alt: 'Five of the band laughing for a selfie on a log cabin deck' },
    { src: 'img/live-bass.webp', alt: 'The bass player smiling in an orange shirt with a five-string bass' },
    { src: 'img/live-keys.webp', alt: 'The keyboard player in a turquoise shirt behind two Yamaha keyboards' },
    { src: 'img/live-hat.webp', alt: 'A guitarist in a cream cowboy hat and checked shirt by the microphone' },
    { src: 'img/live-selfie3.webp', alt: 'Two singers and a guitarist pulling faces for a selfie on stage' },
    { src: 'img/live-guitar.webp', alt: 'A guitarist with a blue electric in front of the band banner' }
  ]
};
