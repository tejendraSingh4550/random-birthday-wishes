const wishes = {
  sweet: [
    "You make ordinary days feel a little more magical. I hope your birthday gives that same magic right back to you.",
    "Wishing the loveliest birthday to someone who makes life brighter just by being in it. You deserve all the good things.",
    "May this next trip around the sun bring you more laughter, more love, and all the little things that make you happy.",
    "The world got a little better the day you arrived. Hope today reminds you just how loved you are. Happy birthday!",
    "Here's to another year of becoming even more wonderfully you. Happy birthday to someone truly one of a kind."
  ],
  funny: [
    "Happy birthday! You're not getting older, you're just becoming a classic. Like a very expensive, slightly creaky car.",
    "Congrats on surviving another year of your own decisions. Honestly, that's worth a cake and a standing ovation.",
    "Happy birthday! May your day be full of cake, your photos have good lighting, and nobody ask your age.",
    "You're at the age where your back goes out more than you do. Celebrate responsibly—and stretch first.",
    "Another year older, wiser, and still pretending to understand the group chat. Never change. Happy birthday!"
  ],
  short: [
    "Big birthday hugs and even bigger cake. Have the best day! 🎂",
    "Your day, your rules. Hope it's a good one! 🎉",
    "More joy, more cake, more you. Happy birthday! ✨",
    "Wishing you the happiest birthday and a brilliant year ahead!",
    "Today is all about you. Enjoy every second! 🥳"
  ],
  hindi: [
    "Janamdin mubarak ho! Tumhari life hamesha khushiyon, pyaar aur cake se bhari rahe. 🎂",
    "Aaj ka din tumhare jaisa hi special ho. Haste raho, chamakte raho—happy birthday! ✨",
    "Ek aur saal, aur bhi zyada awesome tum! Party banti hai—janamdin ki dher saari shubhkamnayein! 🎉",
    "Tum jahan raho, wahan khushiyan khud aa jaati hain. Aaj saari khushiyan sirf tumhare naam! Happy birthday 💖",
    "Cake khao, gifts kholo aur tension ko chhutti do—birthday saal mein ek hi baar aata hai! 🥳"
  ]
};

const wishEl = document.querySelector('#wish');
const vibeEl = document.querySelector('#vibe');
const noteEl = document.querySelector('#note');
let previous = '';

function generateWish() {
  const category = vibeEl.value === 'all' ? Object.keys(wishes)[Math.floor(Math.random() * 4)] : vibeEl.value;
  const options = wishes[category].filter(wish => wish !== previous);
  previous = options[Math.floor(Math.random() * options.length)];
  wishEl.textContent = previous;
  noteEl.textContent = 'A little wish, with a lot of love. ♥';
}

document.querySelector('#generate').addEventListener('click', generateWish);
document.querySelector('#copy').addEventListener('click', async () => {
  const button = document.querySelector('#copy');
  if (!previous) generateWish();
  try {
    await navigator.clipboard.writeText(previous);
    button.innerHTML = '✓ <span>Copied!</span>';
    setTimeout(() => { button.innerHTML = '▢ <span>Copy</span>'; }, 1500);
  } catch {
    noteEl.textContent = 'Select the wish and copy it to share. ♥';
  }
});

generateWish();
