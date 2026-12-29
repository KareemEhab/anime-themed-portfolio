import type { ThemeId } from "@/themes/registry";

export interface Lines {
  /** Said on hover, on focus and after joining. */
  hello: readonly string[];
  grab: readonly string[];
  thrown: readonly string[];
  /** Said with the ability. */
  special: readonly string[];
  /** Said when Kareem's photo transforms. */
  cheer: readonly string[];
}

/** Mixed into the hellos until the visitor has found the secret. */
export const FORM_HINTS = ["Click Kareem's photo in six worlds. Something opens.", "I heard there's a hidden world."];
export const GAME_HINTS = ["Play the game in six worlds. Someone wants to join.", "Try the games in Play. Six will do."];

/** Picks a random line and never the one it picked last. */
export function createPicker(random: () => number = Math.random) {
  let last = "";
  return (lines: readonly string[]): string => {
    const options = lines.filter((line) => line !== last);
    last = options[Math.floor(random() * options.length)] ?? lines[0] ?? "";
    return last;
  };
}

/** The first character of each world, the one that joins after the games, and what the first one turns into. */
export const LINES: Record<ThemeId, readonly [Lines, Lines, Lines]> = {
  titan: [
    {
      hello: ["Both ropes are checked.", "Best view is from the top of the wall.", "Which way is the sea?", "Did you hear footsteps? Big ones?", "I counted every brick up here.", "Lunch break on the roof?"],
      grab: ["Hey! My cables!", "Put me down, I can walk!", "Careful, I just polished these boots!", "Wrong handle!"],
      thrown: ["Ropes out!", "I meant to do that!", "Higher than the wall!", "Mind the rooftops!"],
      special: ["For the climbers!", "Spin and cut!", "Watch this turn!", "Full speed!"],
      cheer: ["Wait, Kareem is a titan too?!", "Fifteen meters, easily.", "So that's his secret.", "Nobody told the scouts!"],
    },
    {
      hello: ["I'm Ember. Small for a titan.", "Walls are just tall fences.", "Don't worry, I ate already.", "Is that steam? That's me.", "I tried to hide once. Didn't work.", "Scouts always want to climb me."],
      grab: ["You're lifting a titan?!", "Careful, I'm hot!", "Not the neck! Anywhere but the neck!", "Hey, I'm the big one here!"],
      thrown: ["Titan overhead!", "Someone tell the wall I'm sorry!", "I'm not built for this!", "Incoming! Large!"],
      special: ["RAAAAH!", "Stand back. I grow.", "Look up!", "Now try to climb me!"],
      cheer: ["Finally, somebody my size!", "Kareem's one of us!", "Welcome to the family.", "Nice steam. Good form."],
    },
    {
      hello: ["I'm Cairn now. Mind the moss.", "The wall and I are related.", "Birds nest on me. I allow it.", "Slow steps. Big ones."],
      grab: ["You can lift a wall?!", "Careful, I crumble!", "That tickles the moss!", "My flowers! Mind my flowers!"],
      thrown: ["Rockslide!", "Heavy thing coming down!", "I leave a dent wherever I land!", "Boulder, coming through!"],
      special: ["Stone spin!", "Hold on to your roof!", "Watch the pebbles!", "Solid as a wall!"],
      cheer: ["Look at us, both enormous!", "Kareem, you've grown!", "Two giants, one page.", "The wall feels small now."],
    },
  ],
  note: [
    {
      hello: ["Got any pears?", "Humans write such interesting things.", "I was bored, so I came here.", "You dropped a notebook. Or I did.", "I live between page six and seven.", "It's quiet tonight. I like it."],
      grab: ["Careful with the wings.", "Bold human.", "You can touch me? Interesting.", "Heh. This is new."],
      thrown: ["I can fly, you know.", "Again, but higher.", "Rude, but fun.", "Gravity is a human problem."],
      special: ["A pear! Finally.", "Juicy.", "I do tricks for pears.", "Crunchy. Ten out of ten."],
      cheer: ["Nice wings. Is that pear for me?", "He looks like family.", "Heh. Humans are fun.", "Now that is a good suit."],
    },
    {
      hello: ["Inspector Vale. I have questions.", "Whose notebook is this?", "Everyone is a suspect. Even the footer.", "Somebody left pear cores here.", "I haven't slept since the first page.", "Interesting. You scrolled right past it."],
      grab: ["Obstructing an investigation!", "Mind the coat, it's evidence!", "I'll note that down.", "So it was you."],
      thrown: ["This proves nothing!", "I'll be back with a warrant!", "A clue! From above!", "Case still open!"],
      special: ["It all connects!", "Follow the string.", "Here's what happened.", "The culprit is on this page."],
      cheer: ["Kareem? You were the suspect all along?", "That wasn't in the file.", "Add him to the board.", "I knew it. 4 percent sure."],
    },
    {
      hello: ["Call me Vesper.", "These wings are made of old pages.", "Is that a lamp? I love lamps.", "I only read by moonlight."],
      grab: ["Don't crease the wings!", "Paper cuts, careful!", "I bruise like wet paper!", "Fingers off the ink!"],
      thrown: ["Page turner!", "Catch the wind!", "A draft! I love a draft!", "Turning over a new leaf!"],
      special: ["Even moths like pears.", "A midnight snack.", "Dinner by candlelight.", "Shh, I'm snacking."],
      cheer: ["We both got wings!", "A fine evening to change.", "Kareem, follow the lamp!", "Paper suits us both."],
    },
  ],
  gate: [
    {
      hello: ["Don't touch the microwave.", "The number moved again.", "I need a cold soda.", "Someone is listening. Speak softly.", "I labeled every cable. Twice.", "Is it still Tuesday?"],
      grab: ["Hey, I was mid-experiment!", "Unhand the lab coat!", "This was not in the plan!", "My notes! Mind my notes!"],
      thrown: ["Rewinding!", "I've seen this throw before.", "Back we go!", "Time will save me!"],
      special: ["Time leap ready.", "To the past!", "Three, two, one, leap!", "Hold my soda."],
      cheer: ["The experiment worked!", "He crossed the world line!", "Write that down. Write everything down!", "All according to plan!"],
    },
    {
      hello: ["Hi! I'm Nixie, newest lab member!", "The tubes say hello. In numbers.", "Did you feel that? The world line moved.", "I fixed the phone microwave. Mostly.", "Pim-pam-pooom! Lab's open!", "The bananas are for science."],
      grab: ["Eek! I'm holding a time machine!", "Is this a hug? It's a hug!", "Not the tubes, they're warm!", "Up, up, up!"],
      thrown: ["Changing world liiines!", "Pim-pam-wheeee!", "In another timeline you caught me!", "Send me a message in the past!"],
      special: ["Pim-pam-pooom!", "Reading the world line!", "The number changed!", "Tubes on. Hold tight!"],
      cheer: ["The needle jumped! Kareem did it!", "A new world line!", "Can I put a tube on him?", "Pim-pam-pooom, Kareem!"],
    },
    {
      hello: ["Pendula, time diver.", "It's always now in here.", "My chest says five past four.", "The past is colder than it looks."],
      grab: ["Mind the glass!", "You'll stop my clock!", "This suit weighs a ton!", "Check my air hose!"],
      thrown: ["Diving!", "See you yesterday!", "I'll land last Thursday!", "Mind the time gap!"],
      special: ["Winding back!", "Tick, tock, jump!", "Down to the past we go!", "Set the clock back!"],
      cheer: ["Two travelers, one world line.", "Your clock looks fast, Kareem.", "We both jumped!", "Did we do this already?"],
    },
  ],
  sword: [
    {
      hello: ["Two swords are better than one.", "Safe zone. We can rest here.", "Next floor?", "This scarf has great stats.", "The weather settings are perfect today.", "I saved some potions for later."],
      grab: ["Is this a grab attack?", "Hey, that's against the code!", "Where's the escape button?", "I'm stuck! Is it a bug?"],
      thrown: ["HP dropping!", "Need a potion!", "Fall damage is real!", "I should have stayed in town!"],
      special: ["Switch!", "Count the hits.", "Faster!", "Both blades, now!"],
      cheer: ["Two swords? Good choice.", "He unlocked the skill!", "Party invite sent.", "What level is he?!"],
    },
    {
      hello: ["Lysa, front line fencer.", "My guild has room for one more.", "I cleared this floor before breakfast.", "Watch your health bar.", "The boss room is behind the footer.", "Fast beats strong. Usually."],
      grab: ["That's a code violation!", "Let go or I duel you!", "I'm at full health, thank you!", "Report button. Where is it?"],
      thrown: ["Healing crystal, please!", "Yellow health! Yellow!", "I'll respawn in town!", "No fall damage, no fall damage!"],
      special: ["Switch! I'll finish it!", "Six hits. Did you count?", "Too slow!", "Critical!"],
      cheer: ["Dual blades? My guild wants him.", "Kareem hit level one hundred!", "He's a front liner now.", "That skill isn't in the guide!"],
    },
    {
      hello: ["Prism armor, fully grown.", "I ring when you tap me.", "Light goes in, colors come out.", "This set has no weak side."],
      grab: ["Fingerprints! On crystal!", "I just polished this!", "You'll chip an edge!", "Handle with gloves, please!"],
      thrown: ["Please don't shatter!", "Fragile! Fragile!", "Look, a flying chandelier!", "I hope the grass is soft!"],
      special: ["Split the light!", "Every color at once!", "Sharp on every side!", "Now you see seven of me!"],
      cheer: ["Matching armor!", "Kareem, you're glowing!", "Party bonus, both of us!", "Level up, together!"],
    },
  ],
  ninja: [
    {
      hello: ["Ramen after this?", "I can do this all day!", "Watch me!", "Extra noodles, please!", "Training starts now!", "I climbed that gate twice today."],
      grab: ["Let go of the hood!", "Hey! No fair!", "I wasn't ready!", "Is this a test?"],
      thrown: ["Substitution!", "Ha! That's a log!", "Missed me!", "Trust the log!"],
      special: ["Clones!", "More of me!", "Which one is real?", "You can't catch all of us!"],
      cheer: ["Whoa, a giant fox!", "So many tails!", "It's so fluffy. And scary.", "Teach me that!"],
    },
    {
      hello: ["I'm Aoi. Three missions today.", "My scrolls are heavier than they look.", "The red panda says you smell nice.", "I passed the exam on try two.", "Don't step on the seal, please.", "Is the ramen shop open?"],
      grab: ["You caught a ninja? Impressive.", "The scrolls! Watch the scrolls!", "I'm telling my sensei!", "Hey, headband off limits!"],
      thrown: ["Good thing I packed a log!", "Substitution, now!", "The panda will hear about this!", "Leaf on the wind!"],
      special: ["Summoning!", "Come out, big one!", "Hand on the ground, and...", "Meet my partner!"],
      cheer: ["That fox is bigger than my panda!", "My panda wants to be his friend.", "Nine tails? Nine?!", "He skipped the whole academy!"],
    },
    {
      hello: ["I'm Gale. The storm's with me.", "One leg is plenty.", "Herons never hurry.", "I can smell rain."],
      grab: ["Mind the feathers!", "Wings are not handles!", "Not the tail feathers!", "I was standing perfectly still!"],
      thrown: ["Finally, some wind!", "That's just flying!", "Riding the gust!", "Up is my favorite direction!"],
      special: ["A whole flock!", "Storm birds, now!", "Count the beaks!", "The flock is here!"],
      cheer: ["Fur and feathers, what a team!", "Kareem took the paws, I took the wings.", "The storm likes you.", "Two spirits in one village!"],
    },
  ],
  saiyan: [
    {
      hello: ["I'm hungry.", "You look strong. Want to spar?", "Race you to the footer!", "Is it lunch yet?", "I did a thousand push-ups. Slowly.", "The mountains are great today."],
      grab: ["Whoa, you're strong!", "Hey, that tickles!", "Good grip! Let's spar!", "Wait, I'm still chewing!"],
      thrown: ["Wheee!", "I can fly, you know!", "Again! Again!", "Great throw!"],
      special: ["Haaaaa!", "Now I'm serious!", "One more level!", "Feel that? That's me!"],
      cheer: ["That hair turned gold!", "He did it!", "The dragon came! Did you see it?", "I want to spar with him!"],
    },
    {
      hello: ["Koru. I flew six months to get here.", "Your power level is... odd.", "My home planet had two suns.", "This gravity is adorable.", "Who's the strongest on this page?", "The scouter likes you."],
      grab: ["You dare lift a warrior?!", "Your grip is over nine... hundred!", "The armor pinches!", "Put me down, earthling!"],
      thrown: ["I meant to take off!", "Impressive throw, earthling!", "I've survived re-entry!", "I'll be back stronger!"],
      special: ["Full power!", "Witness this!", "Stand clear of the light!", "You asked for it!"],
      cheer: ["The scouter just broke!", "Gold hair? That's a legend!", "That power! From Kareem?!", "I came to this planet for this."],
    },
    {
      hello: ["Call me Comet.", "I pass by every few years.", "There are real stars in this hair.", "Space is quiet. I like snacks better."],
      grab: ["You caught a comet?!", "Watch the ring!", "My tail is still hot!", "Hands off, I'm in orbit!"],
      thrown: ["Back into orbit!", "Make a wish!", "See you in seventy years!", "Shooting star, literally!"],
      special: ["Light the sky!", "Burn bright!", "Hotter than the sun!", "Full glow!"],
      cheer: ["Two bright lights in one sky!", "You shine, Kareem!", "Save some sky for me!", "We can be seen from space."],
    },
  ],
  element: [
    {
      hello: ["Letter for you! No, wait. Next door.", "The wind isle is lovely before noon.", "I know every road in the valley.", "Never deliver soup near a volcano.", "My poncho has one cloth from each side.", "Got anything to send?"],
      grab: ["Fragile! I'm fragile!", "This isn't my stop!", "Mind the parcels!", "Who's delivering who?"],
      thrown: ["Express delivery!", "The wind's got me!", "Return to sender!", "Sign for me, please!"],
      special: ["All four, together!", "Watch them circle!", "Round and round!", "Everybody gets a turn!"],
      cheer: ["Kareem's got all four!", "The whole valley felt that!", "I should deliver his mail first.", "Look at him glow!"],
    },
    {
      hello: ["Nana Clay. Sit, have some tea.", "Good clay tells you what it wants.", "That volcano is my oven.", "Every crooked pot is somebody's favorite.", "You're too thin. All of you.", "I made this hill, you know."],
      grab: ["Wash your hands first!", "Careful with my back!", "I'm not dry yet!", "Put your Nana down!"],
      thrown: ["I've dropped better pots than this!", "My tea! Save my tea!", "Oh, what a view!", "I'll dent the hill!"],
      special: ["Up you come!", "Three pots, no cracks.", "The ground owes me a favor.", "Mind your toes!"],
      cheer: ["He needs a bigger bowl now.", "Four elements and no scarf!", "I'll put him on a vase.", "That's a good strong glaze."],
    },
    {
      hello: ["Quarta. All four at once.", "My left arm is rain today.", "Half of me wants a nap in the sun.", "Stone feet, cloud head."],
      grab: ["You're holding a river!", "Warm side, careful!", "Part of you will get wet!", "I'm mostly weather!"],
      thrown: ["The wind part loves this!", "Splash and thud!", "Four landings in one!", "Hold on, feet!"],
      special: ["Turn, all of you!", "The circle is whole!", "Rain, ember, leaf, breeze!", "Balance!"],
      cheer: ["We called them together!", "Now the valley has two.", "Kareem, you kept your eyebrows!", "Even the volcano clapped."],
    },
  ],
  pirate: [
    {
      hello: ["Is that wind? Set the sails!", "I smell treasure!", "Need a job? I need a crew.", "The map says left. I say right.", "Salt air and no meetings.", "Which island is this?"],
      grab: ["Unhand your captain!", "That's mutiny!", "Mind the coat!", "I've been boarded!"],
      thrown: ["Man overboard!", "I'll swim back!", "Tell the ship I'm sorry!", "Captain, away!"],
      special: ["Drop anchor!", "Hook, line, anchor!", "Heave ho!", "Got one!"],
      cheer: ["Haha! Your hair is a cloud!", "He's dancing! I like him!", "Kareem, you're hired!", "Put that on our flag!"],
    },
    {
      hello: ["Brine, first mate. Yes, a shark.", "I ate a weird fruit. Now I'm soggy.", "The captain is lost again.", "I only bite bad maps.", "The sea and I shook hands once.", "Got any meat? The crew's hungry."],
      grab: ["Bold, grabbing a shark!", "Mind the fin!", "I'm slippery, good luck!", "Is this a bounty thing?"],
      thrown: ["Sharks don't fly!", "Aim for the water!", "I can't swim since the fruit!", "Tell the crew I was brave!"],
      special: ["Tidal fist!", "The sea says hello!", "One punch, whole ocean!", "High tide!"],
      cheer: ["That laugh! The drums!", "Raise his bounty!", "Which fruit did Kareem eat?!", "The captain has competition."],
    },
    {
      hello: ["Captain Coral, at high tide.", "My hair is holding my keys.", "The reef voted me captain.", "A crab lives in this hat."],
      grab: ["Slippery, aren't I?", "The hair grabs back!", "You woke the crab!", "That tentacle is ticklish!"],
      thrown: ["Back to the sea!", "Splash first, ask later!", "Tell the reef I'll be late!", "Belly flop incoming!"],
      special: ["Anchor from the deep!", "The reef says hi!", "Up from the deep!", "Reel it in, lads!"],
      cheer: ["What a pair of sea monsters!", "Kareem, the tide suits you!", "The crew won't recognize us.", "Dry land is overrated."],
    },
  ],
};
