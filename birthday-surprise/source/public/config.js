/* ═══════════════════════════════════════════════════════════════════════════
   💗  THIS IS THE ONLY FILE YOU NEED TO EDIT  💗

   Change the words between the "quotes", save, and refresh the page.

   Handy shortcuts you can type inside any text:
     {name}      → her name
     {nickname}  → your nickname for her
     {me}        → your name

   Rules so nothing breaks: keep the quotes, keep the commas, and if your text
   contains a double quote, write it as \"like this\".
   ═══════════════════════════════════════════════════════════════════════════ */

window.BIRTHDAY_CONFIG = {

  /* ── 1. The two of you ─────────────────────────────────────────────── */
  her: {
    name: "My Love",        // used in the big "Happy Birthday" heading
    nickname: "Cutie",      // what you call her
  },
  me: {
    name: "Your Favourite Person",
  },

  /* ── 2. The envelope she sees first ────────────────────────────────── */
  intro: {
    envelopeText: "To my favourite human 💗",
    button: "Open your little surprise ✨",
  },

  /* ── 3. Birthday home screen ───────────────────────────────────────── */
  birthday: {
    date: "",               // "YYYY-MM-DD", for example "2026-12-14". Leave "" to hide it.
    heading: "Happy Birthday, {name}! 🎂",
    subheading: "Today is all about you.",
    message: "I made you a tiny world. Blow out your candles, then come and explore it with me, {nickname}.",
    wishMessage: "Wish made! I hope it comes true ✨",
    candles: 5,             // 1 to 9
    button: "Let's begin our little adventure 💗",
  },

  /* ── 4. What it takes to finish each stop on the map ───────────────── */
  journey: {
    photosToOpen: 3,        // photos she has to open
    gamesToFinish: 2,       // how many of the 4 games she has to finish
    reasonsToDiscover: 5,   // reason cards she has to open
    allowEarlyUnlock: true, // shows an "unlock it now" button on the final gift
  },

  /* ── 5. Photos ─────────────────────────────────────────────────────────
     1) Copy your pictures into the "photos" folder next to this file.
     2) Write the file name in src, like  src: "photos/beach.jpg"
     While src is "", a cute placeholder card is shown instead.
     Add or remove as many entries as you like.
     focus (optional) picks which part stays visible on the small card:
     "50% 0%" keeps the top, "50% 50%" the middle, "50% 100%" the bottom.
     Tapping a photo always shows the whole picture.                     */
  photos: [
    { src: "photos/01-temple-selfie.jpg", caption: "Temple selfie", note: "White tower, cloudy sky, favourite company." },
    { src: "photos/02-back-to-back.jpg", caption: "Back to back", note: "Dressed up and fully aware of it." },
    { src: "photos/03-suspicious-look.jpg", caption: "That suspicious look", note: "Whatever it was, I didn't do it." },
    { src: "photos/04-mint-saree.jpg", caption: "Mint and magic", note: "Sunglasses on, hearts melting." },
    { src: "photos/05-sightseeing.jpg", caption: "Tourists of the year", note: "Matching shades, very dramatic background.", focus: "50% 80%" },
    { src: "photos/06-little-hearts.jpg", caption: "Covered in hearts", note: "Still not as many as I'd give you.", focus: "50% 22%" },
    { src: "photos/07-blue-saree.jpg", caption: "Queen in blue", note: "Posing like the whole garden is yours." },
    { src: "photos/08-puppy-filter.jpg", caption: "Two very good puppies", note: "Our most serious portrait.", focus: "50% 15%" },
  ],

  /* ── 6. Games ──────────────────────────────────────────────────────── */
  games: {
    heartCatch: {
      seconds: 30,
      lowScore: "Even a few of my hearts are safe with you 💗",
      midScore: "Look at you collecting hearts like a pro, {nickname}!",
      highScore: "You caught nearly all of them. You already have all of mine 💞",
      highScoreFrom: 30,    // score needed for the highScore message
      midScoreFrom: 15,
    },
    memory: {
      victory: "Every pair found. We are a pretty good match too 🧸",
    },
    quiz: {
      /* answer = position of the correct option, counting from 0
         (0 = first, 1 = second, ...). Write answer: "any" if every choice
         should count as correct. Options are shuffled on screen.         */
      questions: [
        {
          question: "What was our first memorable moment?",
          options: ["The first time we talked for hours", "That very awkward hello", "Our first food date", "When you laughed at my bad joke"],
          answer: 0,
        },
        {
          question: "What is my favourite picture of us?",
          options: ["The blurry one where we're laughing", "The perfectly posed one", "The one with food on your face", "The sunset one"],
          answer: 0,
        },
        {
          question: "What nickname do I call you?",
          options: ["{nickname}", "Captain Snacks", "Your Highness", "Pumpkin Noodle"],
          answer: 0,
        },
        {
          question: "What is something that always makes you smile?",
          options: ["Surprise snacks", "A good morning text", "Cute animal videos", "All of these, obviously"],
          answer: 3,
        },
        {
          question: "What song reminds us of each other?",
          options: ["Our first song", "The one we sing badly", "The late night one", "Every love song now"],
          answer: "any",
        },
      ],
      rightReactions: ["Yes! You know us so well 💗", "Correct! Have a heart (or ten).", "Ding ding! That's my {nickname}.", "Perfect answer. I'm blushing."],
      wrongReactions: ["Excuse me?! The audacity 😂", "Nope! Someone owes me a hug.", "Wrong, but you're too cute to be in trouble.", "My teddy bear just gasped."],
      perfectResult: "A perfect score. You are officially the world expert on us 🏆",
      goodResult: "So close to perfect. We just need a few more dates for revision 💞",
      lowResult: "The score doesn't matter. You're still my favourite answer to everything 💗",
    },
    scratch: {
      title: "Your secret coupon",
      message: "One whole day planned just for you. You pick the food, I bring the hugs. 💗",
      small: "Valid forever. No expiry date.",
    },
  },

  /* ── 7. Reasons I love you (add as many as you like) ───────────────── */
  reasons: [
    "The way your whole face smiles before you do.",
    "How you remember the tiny things I say.",
    "Your laugh. Especially the one you try to hide.",
    "You make ordinary days feel like little holidays.",
    "How kind you are when nobody is watching.",
    "The way you get excited about small things.",
    "You listen like what I say really matters.",
    "Your sleepy voice in the morning.",
    "How you steal my fries and act innocent.",
    "You are brave, even when you don't feel it.",
    "The way you say my name.",
    "How safe I feel being completely silly with you.",
    "Your very serious face when you choose dessert.",
    "You cheer for me louder than anyone.",
    "The way you care about the people you love.",
    "Your random 2 a.m. thoughts.",
    "How you make me want to be better.",
    "Your hugs fix things words can't.",
    "The little dance you do when the food arrives.",
    "You are my favourite person to do nothing with.",
    "How your eyes light up when you talk about your dreams.",
    "You forgive my terrible jokes. Mostly.",
    "Home started to feel like a person.",
    "Because you are you, and that is more than enough.",
  ],

  /* ── 8. Songs ──────────────────────────────────────────────────────────
     1) Copy your MP3 files into the "music" folder next to this file.
     2) Change file, title, artist and caption below.
     cover is optional: "photos/cover1.jpg", or "" for a drawn cover.
     The four files included now are placeholder melodies.                */
  songs: [
    { title: "Your First Song Here", artist: "Placeholder melody", file: "music/song-1.mp3", cover: "", caption: "The one that was playing when I knew." },
    { title: "The Car Singalong", artist: "Placeholder melody", file: "music/song-2.mp3", cover: "", caption: "We have never once been in tune." },
    { title: "Late Night Calls", artist: "Placeholder melody", file: "music/song-3.mp3", cover: "", caption: "For when you didn't want to hang up." },
    { title: "Slow Dance Someday", artist: "Placeholder melody", file: "music/song-4.mp3", cover: "", caption: "Saving this one for the kitchen floor." },
  ],

  /* ── 9. The love letter ────────────────────────────────────────────────
     Replace the [square brackets] with your own memories.
     Each item is one paragraph.                                          */
  letter: {
    greeting: "My dearest {nickname},",
    paragraphs: [
      "Happy birthday. I wanted to give you something you can't unwrap and forget, so I wrote down a few true things.",
      "I still think about [the first moment you noticed her]. I didn't know it then, but my ordinary days were about to get a lot brighter.",
      "My favourite version of us is [a small everyday moment you love]. Nothing big happens, and somehow it is everything.",
      "Thank you for [something she did for you when it mattered]. I have not forgotten it, and I won't.",
      "This year I hope you get [a wish you have for her]. I'll be right beside you, cheering far too loudly.",
      "I love you today, on the boring Tuesdays, and on every birthday after this one.",
    ],
    closing: "Forever your biggest fan,",
    signature: "{me}",
    typingSpeed: 32,        // milliseconds per letter. Smaller = faster.
    keptMessage: "Kept forever. It was always yours 💗",
  },

  /* ── 10. The final surprise ────────────────────────────────────────── */
  finalSurprise: {
    title: "One last thing, {nickname}…",
    paragraphs: [
      "You walked through every memory, game and song. Here is the real gift: [your surprise, a date, a trip, a present or a promise].",
      "Happy birthday. I love you so, so much. 💗",
    ],
    photo: { src: "photos/02-back-to-back.jpg", caption: "Us, always", focus: "50% 70%" },
  },
};
