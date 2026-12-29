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
export const FORM_HINTS = ["Click Kareem's photo in all six worlds. Something opens.", "I heard there's a seventh world."];
export const GAME_HINTS = ["Play the game in all six worlds. Someone wants to join.", "Try the games in Play. All six of them."];

/** Picks a random line and never the one it picked last. */
export function createPicker(random: () => number = Math.random) {
  let last = "";
  return (lines: readonly string[]): string => {
    const options = lines.filter((line) => line !== last);
    last = options[Math.floor(random() * options.length)] ?? lines[0] ?? "";
    return last;
  };
}

/** The first character of each world, then the one that joins after all six games. */
export const LINES: Record<ThemeId, readonly [Lines, Lines]> = {
  titan: [
    {
      hello: ["Gas tanks are full.", "Best view is from the top of the wall.", "Which way is the sea?", "Did you hear footsteps? Big ones?", "I counted every brick up here.", "Lunch break on the roof?"],
      grab: ["Hey! My cables!", "Put me down, I can walk!", "Careful, I just polished these boots!", "Wrong handle!"],
      thrown: ["Hooks out!", "I meant to do that!", "Higher than the wall!", "Mind the rooftops!"],
      special: ["For the scouts!", "Spin and cut!", "Watch this turn!", "Full speed!"],
      cheer: ["Wait, Kareem is a titan too?!", "Fifteen meters, easily.", "So that's his secret.", "Nobody told the scouts!"],
    },
    {
      hello: ["I'm Ember. Small for a titan.", "Walls are just tall fences.", "Don't worry, I ate already.", "Is that steam? That's me.", "I tried to hide once. Didn't work.", "Scouts always want to climb me."],
      grab: ["You're lifting a titan?!", "Careful, I'm hot!", "Not the neck! Anywhere but the neck!", "Hey, I'm the big one here!"],
      thrown: ["Titan overhead!", "Someone tell the wall I'm sorry!", "I'm not built for this!", "Incoming! Large!"],
      special: ["RAAAAH!", "Stand back. I grow.", "Look up!", "Now try to climb me!"],
      cheer: ["Finally, somebody my size!", "Kareem's one of us!", "Welcome to the family.", "Nice steam. Good form."],
    },
  ],
  note: [
    {
      hello: ["Got any apples?", "Humans write such interesting things.", "I was bored, so I came here.", "You dropped a notebook. Or I did.", "The apples back home taste like sand.", "It's quiet tonight. I like it."],
      grab: ["Careful with the wings.", "Bold human.", "You can touch me? Interesting.", "Heh. This is new."],
      thrown: ["I can fly, you know.", "Again, but higher.", "Rude, but fun.", "Gravity is a human problem."],
      special: ["An apple! Finally.", "Juicy.", "I do tricks for apples.", "Crunchy. Ten out of ten."],
      cheer: ["Nice wings. Is that apple for me?", "He looks like family.", "Heh. Humans are fun.", "Now that is a good suit."],
    },
    {
      hello: ["Inspector Vale. I have questions.", "Whose notebook is this?", "Everyone is a suspect. Even the footer.", "Somebody left apple cores here.", "I haven't slept since the first page.", "Interesting. You scrolled right past it."],
      grab: ["Obstructing an investigation!", "Mind the coat, it's evidence!", "I'll note that down.", "So it was you."],
      thrown: ["This proves nothing!", "I'll be back with a warrant!", "A clue! From above!", "Case still open!"],
      special: ["It all connects!", "Follow the string.", "Here's what happened.", "The culprit is on this page."],
      cheer: ["Kareem? You were the suspect all along?", "That wasn't in the file.", "Add him to the board.", "I knew it. 4 percent sure."],
    },
  ],
  gate: [
    {
      hello: ["Don't touch the microwave.", "The number moved again.", "I need a cold soda.", "Someone is listening. Speak softly.", "I labeled every cable. Twice.", "Is it still Tuesday?"],
      grab: ["The organization has found me!", "Unhand the lab coat!", "This was not in the plan!", "My notes! Mind my notes!"],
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
  ],
  sword: [
    {
      hello: ["Two swords are better than one.", "Safe zone. We can rest here.", "Next floor?", "This coat has great stats.", "The weather settings are perfect today.", "I saved some potions for later."],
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
  ],
  ninja: [
    {
      hello: ["Ramen after this?", "I can do this all day!", "Watch me!", "Extra noodles, please!", "Training starts now!", "I climbed that gate twice today."],
      grab: ["Let go of the jacket!", "Hey! No fair!", "I wasn't ready!", "Is this a test?"],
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
  ],
};
