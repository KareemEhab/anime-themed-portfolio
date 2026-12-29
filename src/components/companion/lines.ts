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
      hello: ["I'm Bryn. I fix the wall.", "Who keeps breaking my wall?", "This footer is solid work.", "Measure twice, stack once.", "A good wall hums when you knock on it.", "Mind the wet mortar."],
      grab: ["Hey, I'm on shift!", "Not by the apron!", "My mallet is heavier than you think.", "Easy, easy!"],
      thrown: ["Bricks incoming!", "I needed a day off anyway!", "Tell the wall I love it!", "That's going to leave a dent!"],
      special: ["Up you go, stones!", "New wall, coming up!", "Knock, knock!", "Built in one swing!"],
      cheer: ["That one's too tall for my wall.", "I'll need more bricks.", "Please don't lean on anything, Kareem.", "Can he carry stones?"],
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
      hello: ["I'm Fern. I keep the night library.", "Shh. The books are sleeping.", "You have one overdue page.", "I read your scroll history. Lovely plot.", "Lamps attract me. Sorry.", "Have you tried the margins? Best part."],
      grab: ["Mind the dust on my wings.", "Please return me to the right shelf.", "Two fingers, like an old page.", "Oh! I lost my place."],
      thrown: ["Paper beats air!", "I'm a bookmark now!", "Flap, flap, flap!", "This chapter is too fast!"],
      special: ["Fly, little pages!", "Chapter one!", "Everyone out of the book!", "Mind the paper cuts."],
      cheer: ["Oh, a plot twist.", "I'll file him under fantasy.", "Those wings are bigger than mine.", "He was on page six all along."],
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
      hello: ["Pim-pam-pooom! Good morning!", "Hi hi! I'm Pim!", "You're live on Radio Pim!", "I baked cookies. They're a bit burnt.", "The antenna likes you!", "What's your favorite song? Mine's all of them."],
      grab: ["Eee! Flying radio!", "Is this a hug? It's a hug!", "Hehe, that tickles!", "Up, up, up!"],
      thrown: ["Pim-pam-wheeee!", "I'm on the air!", "Catch the radio, please!", "Best show ever!"],
      special: ["Pim-pam-pooom!", "Everybody sing! Pim-pam-pooom!", "Louder! Pim-pam-pooom!", "This one goes out to you!"],
      cheer: ["Ooh, he's sparkling!", "Breaking news! Kareem changed!", "Can I interview him?", "Pim-pam-pooom, Kareem!"],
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
      hello: ["Tilda's potions, two for one!", "Red heals, blue sparkles, green... don't.", "Heading for the boss? Buy a snack first.", "My bag has forty slots. All full.", "I take gold, gems and compliments.", "Every hero forgets the bandages."],
      grab: ["No refunds!", "The bottles! Mind the bottles!", "This isn't how you haggle!", "Put the shop down!"],
      thrown: ["Everything must go!", "Glass! There's glass in here!", "Free delivery!", "I'll bill you for that!"],
      special: ["Shield potion, on the house!", "Stand behind me!", "Nothing gets through this.", "Shake well before use!"],
      cheer: ["He'd look great on my poster.", "That coat? I sold him that coat.", "New customer!", "Somebody drank the glowing one."],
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
      hello: ["I'm Suzu. It might rain.", "I can hear a leaf land.", "Walk softly. The page is listening.", "My umbrella is older than this village.", "The tea is almost ready.", "I was here the whole time."],
      grab: ["You found me. Well done.", "Please don't fold the umbrella.", "Hm. Quick hands.", "I allowed that."],
      thrown: ["The wind has me.", "Also a log. Everyone gets a log.", "I'll take the scenic route.", "A light breeze."],
      special: ["Petal storm.", "Open, umbrella.", "Now it rains flowers.", "Count the petals."],
      cheer: ["The fox came to visit.", "He needs a bigger umbrella.", "The wind changed.", "Beautiful. Don't pet it."],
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
      hello: ["I'm Bo! I play the big drum!", "Every match needs a beat.", "Boom is my favorite word.", "I warm up by being loud.", "My drum has a name. It's Drum.", "Clap if you're reading this!"],
      grab: ["Hey! I'm mid-song!", "Watch the sticks!", "You've got rhythm!", "Lift with your knees!"],
      thrown: ["Drum rooooll!", "Cymbal crash!", "Off beat! Off beat!", "Boom, there I go!"],
      special: ["Boom! Ba-boom!", "Feel it in your feet!", "From the top!", "Louder than thunder!"],
      cheer: ["That deserves a drum solo!", "The crowd goes wild!", "His hair is louder than my drum!", "Encore! Encore!"],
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
      hello: ["I'm Nell. I dive, he helps.", "The octopus is called Button.", "It's lovely down there. Bit damp.", "I found your lost socks.", "Button wants to say hi. Eight times.", "Forty meters is nothing."],
      grab: ["Air! Oh wait, I'm fine.", "Watch the helmet!", "Button, be polite!", "Going up too fast!"],
      thrown: ["Splash landing!", "Button, catch me!", "I prefer down!", "Hold your breath!"],
      special: ["Button, say hello!", "Eight hands on deck!", "Up from the deep!", "Give them a wave!"],
      cheer: ["Button turned pink. He likes it.", "I've seen jellyfish like that.", "Is he waterproof?", "That's the brightest thing I've seen up here."],
    },
  ],
};
