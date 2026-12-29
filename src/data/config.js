// ✏️ EDIT EVERYTHING HERE. You never need to touch the other files.
// Lines marked "✏️ PERSONALISE" are warm but general. Rewrite them in your own words.

export const config = {
  herName: 'Neha',
  myName: 'Nirbhay',

  // Optional: put an mp3 in /public (e.g. public/song.mp3) and write 'song.mp3' here.
  // Leave empty to use the built-in music-box melody.
  musicSrc: '',

  opening: {
    title: 'Happy New Year, My Neha ❤️',
    subtitle: 'Naya saal aa raha hai, aur mujhe usme tumhare saath chalna hai.',
    button: 'Apna Surprise Kholo ❤️',
  },

  // Photo files live in public/photos/  (name.webp and name-sm.webp)
  // type: 'wide' = big cinematic photo, 'polaroid' = memory card
  gallery: [
    { photo: 'dreamy', type: 'wide', caption: 'Aankhein band, udte baal. Mera favourite sukoon.', focus: '50% 62%' },
    { photo: 'swing', type: 'polaroid', caption: 'Jhoole ki rani 👑', note: 'aur ooncha!', date: '3 Dec', focus: '50% 42%' },
    { photo: 'samosa', type: 'polaroid', caption: 'Disturb mat karo. Snack chal raha hai.', note: 'ek bite mujhe bhi?', date: '25 Nov', focus: '50% 58%' },
    { photo: 'shawl', type: 'polaroid', caption: 'Trial room ki fashion queen', note: 'mera haath = tumhara photographer', date: '12 Dec', focus: '50% 40%' },
    { photo: 'helmet', type: 'polaroid', caption: 'Safety first, cuteness bhi first', note: 'rider mode ON', date: '22 Dec', focus: '50% 40%' },
    { photo: 'steps', type: 'polaroid', caption: 'Woh wala face. Haan, wahi.', note: 'itni cute hone ki saza milni chahiye', date: '22 Dec', focus: '50% 30%' },
    { photo: 'quiet', type: 'wide', caption: 'Tum nazar hata lo, main nahi hataata.', focus: '50% 68%' },
    { photo: 'mandir', type: 'polaroid', caption: 'Dheeme gaane jaisi chaal', note: 'Singheshwar Mandir', date: '12 Dec', focus: '50% 35%' },
    { photo: 'profile', type: 'polaroid', caption: 'Apne hi khayalon me gum', note: 'kya soch rahi ho?', date: '12 Dec', focus: '50% 30%' },
    { photo: 'shrine', type: 'polaroid', caption: 'Chhoti si smile, bada asar', note: 'pink wali tum 🌸', focus: '40% 65%' },
    { photo: 'gopuram', type: 'polaroid', caption: 'Bas ek baar mud ke dekhna kaafi hai.', note: 'hi tum', date: '22 Dec', focus: '50% 70%' },
    { photo: 'palace', type: 'polaroid', caption: 'Building sundar hai. Tum zyada.', note: 'koi muqabla nahi', date: '22 Dec', focus: '55% 65%' },
    { photo: 'station', type: 'polaroid', caption: 'Good morning, platform edition 🪥', note: 'glamour kabhi nahi sota', date: '23 Dec', focus: '55% 60%' },
    { photo: 'hearts', type: 'wide', caption: 'Jo main soch raha hoon, woh hearts bol rahe hain.', focus: '50% 40%' },
  ],

  // Quiz. 'reactions' line up with 'options'.
  quiz: {
    title: 'Hum Dono Ko Kitna Jaanti Ho?',
    questions: [
      { q: "Zyada ziddi kaun hai?", options: ["Main (Neha)", "Nirbhay", "Dono, obviously"], reactions: ["Itni imaandari? Main shock me hoon 😳", "Theek hai, is pe baad me behas karenge.", "Do ziddi, ek love story 🫏"] },
      { q: "Pehle gussa kisko aata hai?", options: ["Mujhe", "Nirbhay ko", "Jisko bhookh lagi ho"], reactions: ["Gusse me bhi cute ho 😤", "Woh pehle hi sorry bol raha hai.", "Snacks paas rakhne padenge."] },
      { q: "Pehle sorry kaun bolta hai?", options: ["Main", "Nirbhay", "Koi nahi, bas baat shuru ho jaati hai"], reactions: ["Gold medal tumhara 🥇", "Shanti ke liye sahi jawab.", "Silent peace treaty 🤝"] },
      { q: "Kaun kisko zyada miss karta hai?", options: ["Main", "Nirbhay", "Barabar hai"], reactions: ["Phir se bolo, dheere se 🥹", "Woh mana bhi nahi karega.", "Bahut pyaara tie."] },
      { q: "Zyada dramatic kaun hai?", options: ["Main", "Nirbhay", "Dono ko award milna chahiye"], reactions: ["And the Oscar goes to… 🏆", "Ye ilzaam! *behosh*", "Best drama couple 🎭"] },
      { q: "Reply me zyada time kaun leta hai?", options: ["Main", "Nirbhay", "Keyboard kaam nahi kar rha tha (favorite bahana bachne ka)"], reactions: ["9:02 pe seen, Tuesday ko reply.", "Code debug kar raha hoga. Shayad.", "Haan haan, wahi famous keyboard bahana. 😇"] },
      { q: "Zyada romantic kaun hai?", options: ["Main", "Nirbhay", "Ye website dekh lo"], reactions: ["Toh prove karo 😌", "Itna confidence? Usko pasand aaya.", "Saboot jama ho gaya 💌"] },
      { q: "Agli date kaun plan karega?", options: ["Main", "Nirbhay", "\"Tum batao\" chalta rahega"], reactions: ["Badhiya, woh free hai.", "Pakka. Ab palatna mana hai.", "\"Kuch bhi.\" \"Ye nahi.\" 🔁"] },
    ],
    results: ['Certified Cute Couple 🥂', 'Jawab jo bhi ho, is rishte ko sabse zyada pyaar hum dono karte hain.'],
  },

  // Guess Our Memory: answers below are based only on what the photos show.
  // ✏️ Add your own real memories the same way. answer = index of the right option (starts at 0).
  memories: [
    { photo: 'station', q: 'Dhundh wali subah thi. Koi kya karne me busy tha?', options: ['Chai peene me', 'Platform pe brush karne me', 'Ticket lene me'], answer: 1, yes: 'Ye kaun bhool sakta hai!' },
    { photo: 'samosa', q: 'Aasman me lights, aur haath me…', options: ['Ek tasty bite', 'Ek gulab', 'Mera phone'], answer: 0, yes: 'Pehle khana, phir photo 😋' },
    { photo: 'shawl', q: 'Phone pakde hue haath kiska hai?', options: ['Shop wale ka', 'Tumhara', 'Mera, tumhara personal photographer'], answer: 2, yes: 'Lifetime contract accepted 📸' },
    { photo: 'mandir', q: 'Ye pyaari si walk kahan thi?', options: ['Singheshwar Mandir', 'Railway station', 'Shopping mall'], answer: 0, yes: 'Yaad hai tumhe! 🛕' },
    { photo: 'swing', q: 'Jhoole pe sweatshirt kis colour ki thi?', options: ['Maroon', 'Pink', 'White'], answer: 1, yes: 'Pretty in pink 🌸' },
  ],

  confessions: [ // ✏️ PERSONALISE
    { title: 'Jo mujhe chupke se pasand hai', text: 'Tum jaisi ho, waisi hi rehti ho. Special banne ki koshish nahi karni padti, tum ho. Aur main jitna bolta hoon, usse zyada notice karta hoon.' },
    { title: 'Jo cheez mujhe hasa deti hai', text: 'Tumhare expressions. Ek nazar me poora paragraph bol deti ho, aur mujhe har line padhna achha lagta hai.' },
    { title: 'Jab tumhari yaad aati hai', text: 'Sab thoda chup sa lagta hai. Chhoti chhoti baatein batane ka mann karta hai, jo zaroori bhi nahi hoti.' },
    { title: 'Jo main theek se keh nahi paata', text: 'Thank you. Tumhare time ke liye, sabr ke liye, aur saath rehne ke liye. Bol nahi paata, par mehsoos karta hoon.' },
    { title: 'Tum mere liye khaas kyun ho', text: 'Tumhare saath aam se pal bhi sambhaal ke rakhne wale ban jaate hain.' },
    { title: 'Jo main roz kehna chahta hoon', text: 'Achha hai ki tum ho.' },
  ],

  reasons: [ // ✏️ PERSONALISE
    'Tumhari smile mera poora din badal deti hai.', 'Tumhari aankhein tumse pehle bol deti hain.', 'Simple si outing bhi adventure lagti hai.',
    'Ek hi minute me masti bhi aur grace bhi.', 'Bina koshish ke bhi sundar lagti ho.', 'Mujhe apni photos lene deti ho (zyadatar).',
    'Tumhari wajah se behtar banne ka mann karta hai.', 'Tumhara saath mera favourite sukoon hai.', 'Tumhara woh pout. Khatarnaak.',
    'Helmet me bhi cute lagti ho.', 'Tum mujhe hasati ho.', 'Tumhare saamne main jaisa hoon waisa reh sakta hoon.',
    'Tumhare liye intezaar bhi achha lagta hai.', 'Tumhari khushi mere liye zaroori hai.', 'Har baat sabse pehle tumhe batane ka mann karta hai.',
    'Aam din ko bhi yaadgaar bana deti ho.', 'Tumhare saath khamoshi bhi comfortable hai.', 'Kyunki tum, tum ho. Bas yahi poori wajah hai.',
  ],

  futureTitle: 'Sirf 2027 Nahi, Har Saal Tumhare Saath.',
  futureCaption: 'Us future ki ek jhalak, jiska main sapna dekhta hoon ♡',
  dreams: [ // ✏️ PERSONALISE. icon: map, coffee, sparkles, compass, tree, camera, star
    { icon: 'map', title: 'Ghoomne ki jagah', items: ['Pahadon me sunrise dekhna', 'Saath me samundar dekhna', 'Bina plan ke naya shehar ghoomna'] },
    { icon: 'coffee', title: 'Dream dates', items: ['Chai aur lambi walk', 'Candle-light dinner', 'Street food tour (tum choose karo)'] },
    { icon: 'compass', title: 'Chhote adventures', items: ['Sunrise wala train safar', 'Helmet pehen ke lambi ride', 'Kuch aisa try karna jo dono ko na aata ho'] },
    { icon: 'tree', title: 'Aane wale New Year', items: ['Saath me midnight countdown', 'Ek dusre ko haath se likhe letters', 'Har saal ek photo dobara lena'] },
    { icon: 'camera', title: 'Yaadein', items: ['Printed photo album', 'Ek frame me hum dono ki photo 📸'] },
    { icon: 'star', title: 'Ek dusre ke sapne', items: ['Tumhare goals pe cheer karna', 'Saath padhna, saath badhna', 'Har chhoti jeet celebrate karna'] },
  ],

  openWhen: [ // ✏️ PERSONALISE
    { title: 'Jab meri yaad aaye', emoji: '🌙', text: 'Das second ke liye aankhein band karo. Shayad main bhi tumhe hi soch raha hoon. Phir call ya message kar do, kisi perfect wajah ka wait mat karo.' },
    { title: 'Jab udaas ho', emoji: '🌧️', text: 'Abhi theek hona zaroori nahi hai. Thoda paani piyo, dheere saans lo, aur jab mann ho tab batana. Main jaldbaazi kiye bina sununga.' },
    { title: 'Jab mujhse gussa ho', emoji: '🔥', text: 'Gussa hone ka poora haq hai. Jab mann ho, batana kya bura laga. Mujhe jeetna nahi, samajhna hai.' },
    { title: 'Jab neend na aaye', emoji: '✨', text: 'Iske baad phone side me rakh do. Socho ek shaant shaam, fairy lights, garam blanket, koi jaldi nahi. Good night, meri favourite.' },
    { title: 'Jab smile chahiye', emoji: '😊', text: 'Yaad rakho: duniya me tumhari railway platform pe brush karte hue ek bahut serious photo maujood hai. You’re welcome.' },
    { title: 'Jab pyaar mehsoos karna ho', emoji: '❤️', text: 'Tumse pyaar hai. Sirf tyohaar ya achhe dino pe nahi. Thake hue, bikhre hue, aam dino pe bhi.' },
  ],

  likely: {
    q: ['Phone charge karna bhool jaaye', 'Aakhri bite kha jaaye', 'Chat ke beech so jaaye', '100 photos le aur ek bhi pasand na kare', 'Masti wali ladai shuru kare', 'Raasta bhool jaaye par puche nahi', '“5 minute” bol ke 40 minute lagaye'],
    reactions: ['Koi argument nahi chalega 😂', 'Jury sehmat hai.', 'Itni jaldi jawab? Shak hai…', 'Screenshot le lo, baad me kaam aayega 📸'],
  },

  loveQuiz: [ // each option: [text, points out of 3]
    { q: 'Partner aaj chup hai. Tum…', o: [['Pyaar se puchogi aur sunogi', 3], ['Memes bhejogi', 2], ['Usse bhi zyada chup ho jaogi', 1]] },
    { q: 'Perfect shaam?', o: [['Walk aur baatein', 3], ['Khana, bahut saara', 3], ['Ek room, alag alag phone', 1]] },
    { q: 'Chhoti ladai ke baad?', o: [['Baat karke suljhana', 3], ['Snack offer karna', 2], ['Jaise kuch hua hi nahi', 1]] },
    { q: 'Best gift?', o: [['Haath se likha note', 3], ['Saath me time', 3], ['Surprise charger', 2]] },
    { q: 'New Year matlab…', o: [['Saath hona', 3], ['Cake', 2], ['Der tak sona', 1]] },
  ],

  gifts: [ // ✏️ PERSONALISE. Only promise what you will really do!
    { title: 'Ek Coupon', text: 'Ek date ke liye valid, jagah tumhari. Redeem karne ke liye ye screen dikhao. 🎟️' },
    { title: 'Ek Secret', text: 'Is website ka har kona tumhare liye banane me mujhe maza aaya.' },
    { title: 'Ek Wish', text: 'Tumhe hamesha waise muskurane ki wajah mile jaise in photos me ho.' },
  ],

  hugMessage: 'Sabse lambi, sabse garam hug bhej raha hoon, jab tak asli wali na de doon. 🤍',

  timeline: [ // ✏️ Add your real dates and stories
    { title: 'Hamari pehli baat', date: '', text: 'Mujhe sirf dosti hi chahiye.' },
    { title: 'Hamara pehla khaas pal', date: '', text: 'Akele Chauka me date pe jana.' },
    { title: 'Ek favourite yaad', date: '', text: 'Pure Saharsa me idhar udhar ghumna.' },
    { title: 'Lights wali shaam', date: '25 Nov 2026', text: 'Ek snack, chamakta mandir, aur tum.', photo: 'samosa' },
    { title: 'Singheshwar ka din', date: '12 Dec 2026', text: 'White kurta, laal carpet, aur dher saari photos.', photo: 'mandir' },
    { title: 'Mandir ki seedhiyan', date: '22 Dec 2026', text: 'Jis din maine tumhari sabse zyada photos li.', photo: 'dreamy' },
    { title: 'Naya panna', date: '31 Dec 2026', text: 'Ek saal khatam. Meri favourite insaan ab bhi tum ho.' },
    { title: 'Aane wali yaadein', date: 'Jald hi…', text: 'Sabse achhe panne abhi khaali hain. Saath bharte hain.' },
  ],

  // New Year writing. ✏️ PERSONALISE
  dilSe: {
    heading: 'Dil Se, Tumhare Liye 💌',
    lines: [
      'Neha, naya saal aa raha hai, aur meri pehli wish tum ho.',
      'Tum hasti ho toh din achha lagne lagta hai, bina kisi wajah ke.',
      'Kabhi main theek se keh nahi paata, par tum mere liye bahut khaas ho.',
      'Tumhe perfect hone ki zarurat nahi hai. Jaisi ho, waisi hi pyaari ho.',
      'Thak jao toh ruk jaana. Main saath baith jaunga.',
    ],
  },
  compliments: ['Tumhari smile: 10/10, koi debate nahi.', 'Tum meri favourite notification ho.', 'Aaj bhi utni hi pyaari lag rahi ho.', 'Tumhari aankhein baatein karti hain.', 'Tumhare bina group photo bhi adhoori lagti hai.', 'Din ka sabse achha hello tum ho.'],

  // One card for each month. Keep only the plans you will really do!
  months: [
    ['January', 'Sirf hum, New Year walk'], ['February', 'Haath se likha letter'], ['March', 'Rang aur dher saari photos'], ['April', 'Ice cream date, tumhara flavour'],
    ['May', 'Lambi call, bina jaldi'], ['June', 'Pehli baarish, garam chai'], ['July', 'Tumhari pasand ki movie'], ['August', 'Chhota sa surprise gift'],
    ['September', 'Ek purani photo dobara'], ['October', 'Saath me roshni dekhna'], ['November', 'Yaadon wala din'], ['December', 'Ye website phir se padhna'],
  ],

  fortunes: ['2027 mein bahut saari hasi likhi hai 😄', 'Ek tasty treat aane wali hai. Nirbhay se pucho. 🍕', 'Tum ek behas jeetogi. Woh pehle hi maan gaya.', 'Ek pyaari trip ka yog ban raha hai ✨', 'Aaj koi tumhe miss karega. Guess karo kaun.', 'Is saal tumhari mehnat chamkegi 🌟', 'Aaj ek hug free hai, claim karo 🤗'],

  final: {
    heading: 'Dear Neha, Meri New Year Wish ❤️',
    letter: [ // ✏️ PERSONALISE
      'Saal khatam hone se pehle ek baar ruk ke thank you bolna tha, is saal me hone ke liye.',
      'Dua hai 2027 tumhare saath narmi se pesh aaye. Achhi neend lo, khul ke haso, aur apne har sapne ke thoda aur paas pahuncho.',
      'Aur jo din mushkil hon, unme yaad rakhna ki tumhe akele nahi jhelna.',
    ],
    closing: 'Naya saal, naye din, par meri wish wahi hai: tum khush raho, aur main tumhare saath rahoon. Happy New Year, meri favourite. ❤️',
  },
}
