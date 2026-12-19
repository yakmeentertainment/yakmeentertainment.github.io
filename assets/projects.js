/* =====================================================================
   YAKME PROJECTS — edit this list to add games, animations and apps.
   section : "games" | "animations" | "apps"   (which page it shows on)
   play    : web address of its own repo, e.g. "/games-my-game/" (leave "" if none)
   apk     : the APK in its repo, e.g. "/games-my-game/my-game.apk"
             leave "" and the button shows "APK coming soon"
   shape   : "portrait" for phone-shaped games, "wide" for full-width
   ===================================================================== */
const PROJECTS = [
  {
    section: "games",
    title: "Tony El Barracho",
    blurb: "Drag Tony around and feed him the drinks before they hit the floor. Ten levels, from The Bar to The Moon to Home Sweet Home. Watch out for the panda.",
    tags: ["Arcade", "10 levels"],
    thumb: "assets/tony-thumb.jpg", thumbTop: true,
    play: "/games-tony-el-barracho/",
    apk: "",
    shape: "portrait"
  },
  {
    section: "games",
    title: "Shake & Pop",
    blurb: "Shake your phone to build up the fizz, then hit OPEN the moment you stop and watch the soda blast sky-high. Ten levels from an 8 oz bottle to a MEGA 10 liter. On a computer, wiggle the mouse to shake.",
    tags: ["Party", "10 levels", "Best on phone"],
    thumb: "assets/shake-pop-thumb.svg",
    play: "/games-shake-and-pop/",
    apk: "",
    shape: "portrait"
  },
  {
    section: "games",
    title: "Dad Punt",
    blurb: "The kids left their stuffed animals all over the floor again, and Dad has had enough. Pick a stuffie, then swipe up (or shake your phone) to see how far Dad can punt it. Six stuffies with their own physics: a belly-sliding penguin, a chonky panda, a floaty tiny tree, a floppy octopus, a T-Rex and a super bouncy bunny. Clear the hedge and find the trampoline.",
    tags: ["Arcade", "6 stuffies", "Best on phone"],
    thumb: "assets/dad-punt-thumb.jpg",
    play: "/games-dad-punt/",
    apk: "",
    shape: "portrait"
  },
  {
    section: "games",
    title: "Pitmaster: Smoke-Off",
    blurb: "Babysit the smoker all night: add logs, work the vent and keep the temp in the green while raccoons, rain and the nosy neighbors Dillon and Tyler get in your way. Then shake your phone to build up pressure and sauce the meat in the morning, without hitting Uncle Marty's white shirt. Five cooks, from chicken thighs to a whole hog.",
    tags: ["Strategy", "5 cooks", "Best on phone"],
    thumb: "assets/pitmaster-thumb.jpg",
    play: "/games-pitmaster/",
    apk: "",
    shape: "portrait"
  },
  {
    section: "games",
    title: "Brother Brawl",
    blurb: "Four brothers, one house. Pick Pelou (30), Martin (20), Gil (15) or Tony (10) and fight the other three through the living room, the kitchen and the backyard. Every brother has his own special: Pelou's belly flop, Martin's dorm suplex, Gil's surprise wedgie and Tony's \"I'm telling Mom!\". Win with every brother to earn his crown.",
    tags: ["Fighting", "4 brothers", "Best on phone"],
    thumb: "assets/brother-brawl-thumb.jpg",
    play: "/games-brother-brawl/",
    apk: "",
    shape: "portrait"
  },
  {
    section: "games",
    title: "Cabin Life",
    blurb: "You're alone in a cabin by the lake. Chop wood and keep the bonfire going, fish or hunt when you're hungry, and filter and boil lake water before you drink it. Bears raid camp when you least expect it, and when the power goes out you'd better have candles. How many days can you last?",
    tags: ["Survival", "Endless", "Best on phone"],
    thumb: "assets/cabin-life-thumb.svg",
    play: "/games-cabin-life/",
    apk: "",
    shape: "portrait"
  },
  {
    section: "games",
    title: "Lucky Loon Pull Tabs",
    blurb: "Belly up to the Lucky Loon and buy pull tabs a buck at a time. Peel the tabs and line up three in a row to win, and keep an eye on the flare to see which big winners are still in the box. When you go broke, the bartender spots you a twenty. Play money only.",
    tags: ["Bar game", "Play money", "Best on phone"],
    thumb: "assets/pull-tabs-thumb.svg",
    play: "/games-pull-tabs/",
    apk: "",
    shape: "portrait"
  },
  {
    section: "games",
    title: "Slingshot Showdown",
    blurb: "Pull back the sling and bonk the critters and folks wandering across the field. The farther the target, the bigger the points: 10 up close, 100 way out by the tree line, triple for the golden ones. And a certain cartoon face pops up in the corner to trash-talk every miss.",
    tags: ["Arcade", "60-second rounds", "Best on phone"],
    thumb: "assets/slingshot-thumb.jpg", thumbTop: true,
    play: "/games-slingshot-showdown/",
    apk: "",
    shape: "portrait"
  },
  {
    section: "games",
    title: "Beef Wellington",
    blurb: "Sear it, chop the duxelles, wrap it in prosciutto and puff pastry, and pull it out of the oven at golden brown. Then present it to Chef Martin and Chef Gil. 99% of the time they call it trash, set it in the street, and come back three seconds later in a convertible to run it over. Can you beat the 1%?",
    tags: ["Cooking", "1% chance", "Best on phone"],
    thumb: "assets/beef-wellington-thumb.svg",
    play: "/games-beef-wellington/",
    apk: "",
    shape: "wide"
  },
  {
    section: "games",
    title: "Bamboo Rampage",
    blurb: "Run, jump and roll a panda through the bamboo forest, dodging rocks, logs, thorns and low branches. Eat enough bamboo to max out your strength and the poachers show up with dart guns and nets. Then it's payback time, but every swipe burns strength, and under 25% you're back to dodging. On-screen controller for phones, keyboard on a computer.",
    tags: ["Side-scroller", "Endless", "Phone or keyboard"],
    thumb: "assets/bamboo-rampage-thumb.svg",
    play: "/games-bamboo-rampage/",
    apk: "",
    shape: "wide"
  },
  {
    section: "games",
    title: "Punch the Monkey",
    blurb: "Punch is a cute little monkey loose in the jungle, and all he wants is a hug. Problem is, he will not hold still. Tap him to squeeze him, chain hugs for a combo multiplier, and fill the meter for a Big Hug that never misses. Miss and you lose a second off the 45-second clock, but tapping a banana buys you three more. Tap on a phone, or aim with the keyboard.",
    tags: ["Tapping", "45-second rounds", "Phone or keyboard"],
    thumb: "assets/punch-the-monkey-thumb.svg",
    play: "/games-punch-the-monkey/",
    apk: "",
    shape: "wide"
  },
  {
    section: "games",
    title: "Boom Town",
    blurb: "You've got a bazooka and a whole city at sunset. Blow up cars, drop buildings, knock the bridge into the river and swat police helicopters out of the sky. Every boom fills the police meter, and at 100% you're busted. When a cop yells FREEZE, smash NO! and run for it to knock the meter back down. Tap to shoot on a phone, or aim with the keyboard.",
    tags: ["Arcade shooter", "Endless", "Phone or keyboard"],
    thumb: "assets/boom-town-thumb.svg",
    play: "/games-boom-town/",
    apk: "",
    shape: "wide"
  },
  {
    section: "games",
    title: "Brain Garden",
    blurb: "Four quick brain games, about four minutes a day. Repeat the birds' song, pick the paint color and not the word, crack number patterns, and swat bees while letting butterflies fly by. Every score grows a flower in your garden, and My Progress keeps track day to day. Big buttons, a relaxed-pace mode, and tap or keyboard controls. Made for Mom and Dad, but go ahead and challenge them.",
    tags: ["Brain training", "4 mini-games", "Phone or keyboard"],
    thumb: "assets/brain-garden-thumb.svg",
    play: "/games-brain-garden/",
    apk: "",
    shape: "portrait"
  },
  {
    section: "games",
    title: "Get Outta the Pool!",
    blurb: "Tony and Gil are hogging the kiddie pool, and their little sister Tina wants in. Grab rubber snakes, ice buckets and candy bars, prank both brothers out of the water, and hide before they spot you. Run out of time or get caught three times and the chase is on. On-screen controller for phones, keyboard on a computer.",
    tags: ["Stealth pranks", "Endless days", "Phone or keyboard"],
    thumb: "assets/get-outta-the-pool-thumb.jpg",
    play: "/games-get-outta-the-pool/",
    apk: "",
    shape: "portrait"
  },
  {
    section: "games",
    title: "Georgie the Sloth",
    blurb: "Georgie the sloth has to swing his way home, tree to tree and branch to branch. Watch out: pale, cracked branches snap a second after you grab them, and eagles swoop through the gaps. Munch leaves, mangoes and flowers to earn extra lives, and get through five forests with your three lives. D-pad and jump button on a phone, arrow keys on a computer.",
    tags: ["Platformer", "5 levels", "Phone or keyboard"],
    thumb: "assets/georgie-the-sloth-thumb.svg",
    play: "/games-georgie-the-sloth/",
    apk: "",
    shape: "wide"
  },
  {
    section: "apps",
    title: "Stadium Wayfinder",
    blurb: "Pick a stadium, then get turn-by-turn directions to your section, the closest food and drinks, or a fair spot to meet a friend. 13 venues, including the United Center, Soldier Field, Wrigley, Lambeau, Fenway, MSG and SoFi.",
    tags: ["Navigation", "13 stadiums"],
    thumb: "assets/wayfinder-icon.svg",
    play: "/apps-stadium-wayfinder/",
    apk: "/apps-stadium-wayfinder/stadium-wayfinder.apk",
    shape: "wide"
  },
  {
    section: "animations",
    title: "Episode 1: 1, 2, 3",
    blurb: "Tony is seven, and his older brothers Martin and Gil never want to play with him. Until today. A true story and the first episode of the Tony series, shown as an animated storyboard.",
    tags: ["Episode 1", "True story", "Storyboard"],
    thumb: "assets/episode-1-thumb.svg",
    play: "play/episode-1.html",
    apk: "",
    shape: "wide"
  }
  // Animations go here too, e.g.
  // { section:"animations", title:"My Animation", blurb:"...", tags:["Short"], thumb:"assets/x.jpg", play:"play/x.html", apk:"", shape:"wide" }
];
