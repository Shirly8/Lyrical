// =========================================================================
//  MUSIC DATA - Three Albums, Twenty-Eight Songs, Five Mixtapes
// =========================================================================
window.MUSIC_DATA = {
 albums: [
   {
     id: "alice-in-love",
     num: "01",
     name: "alice in love",
     duration: "30:16",
     tagline: "A romantic until gravity pulled her back down.",
     poster: "img/alice.png",
     video: "visuals/alice.mp4",
     color: "#d48a5e",
     songs: [
       { slug: "love-you-forever",      title: "love you forever",      subtitle: "alice in love", audioFile: "love-you-forever.mp3",      lyric: "I'm sorry I said sorry far too many times" },
       { slug: "early-morning-talking", title: "early morning talking", subtitle: "alice in love", audioFile: "early-morning-talking.mp3", lyric: "I don't need you to remind me how it feels to be alive" },
       { slug: "best-wishes",           title: "best wishes",           subtitle: "alice in love", audioFile: "best-wishes.mp3",           lyric: "Congrats on your wedding, best wishes to your marriage" },
       { slug: "cherry-blossom",        title: "cherry blossom",        subtitle: "alice in love", audioFile: "cherry-blossom.m4a",        lyric: "When beauty fades, will I still deserve your love?" },
       { slug: "blade-runner",          title: "blade runner",          subtitle: "alice in love", audioFile: "blade-runner.mp3",          lyric: "Do I let it go, or do I let it fix me?" },
       { slug: "wes-street",            title: "wes street",            subtitle: "alice in love", audioFile: "wes-street.mp3",            lyric: "When you need me, you'll come find me when the sun sets" },
       { slug: "cool-girls",            title: "cool girls",            subtitle: "alice in love", audioFile: "cool-girls.mp3",            lyric: "When the night falls, I'll have my mask off" },
       { slug: "alice-in-love",         title: "alice in love",         subtitle: "alice in love", audioFile: "alice-in-love.mp3",         lyric: "Never supposed to be — that's what makes you reality" },
       { slug: "honey-boy",             title: "honey boy",             subtitle: "alice in love", audioFile: "honey-boy.mp3",             lyric: "Spilling secrets, and loving me was one of them" },
       { slug: "someday",               title: "wake up someday",       subtitle: "alice in love", audioFile: "someday.mp3",               lyric: "You loved me more than I could love myself" }
     ]
   },
   {
     id: "3am",
     num: "02",
     name: "3AM",
     duration: "28:35",
     tagline: "Whatever you do, don't leave me alone. The city is red and no one is coming home.",
     poster: "img/3am.png",
     video: "visuals/3am.mp4",
     color: "#c83b32",
     songs: [
       { slug: "lonely",           title: "LONELY",           subtitle: "3AM",                  audioFile: "lonely.m4a",           lyric: "He'll love you well if you don't have depression" },
       { slug: "tripping-on-acid", title: "TRIPPING ON ACID", subtitle: "3AM",                  audioFile: "tripping-on-acid.mp3", lyric: "When being conscious hurts too much, I chase beauty" },
       { slug: "not-coming-home",  title: "NOT COMING HOME",  subtitle: "3AM",                  audioFile: "not-coming-home.mp3",  lyric: "Packed his suitcase, his jacket, and all his guilt" },
       { slug: "hands-low",        title: "HANDS LOW",        subtitle: "3AM",                  audioFile: "hands-low.mp3",        lyric: "We could've fucked for hours, but it won't heal souls" },
       { slug: "last-words",       title: "LAST WORDS",       subtitle: "3AM",                  audioFile: "last-words.mp3",       lyric: "What's worse than death is that I betrayed" },
       { slug: "missing-girl",     title: "MISSING GIRL",     subtitle: "3AM",                  audioFile: "missing-girl.mp3",     lyric: "If I pinch myself so hard, I might wake up in that house" },
       { slug: "ozone",            title: "OZONE",            subtitle: "3AM [Chase Atlantic]", audioFile: "ozone.mp3",            lyric: "You'll never be sober, and I don't want this over" },
       { slug: "pearl",            title: "PEARL",            subtitle: "3AM",                  audioFile: "pearl.mp3",            lyric: "Deserved something more" },
       { slug: "i-know",           title: "I KNOW",           subtitle: "3AM",                  audioFile: "i-know.mp3",           lyric: "I've been the comfort to your worst tears" }
     ]
   },
   {
     id: "antisocial-social-club",
     num: "03",
     name: "antisocial social club",
     duration: "28:41",
     tagline: "Cool as misfits, chasing midnight down an open road.",
     poster: "img/antisocial.png",
     video: "visuals/antisocial.mp4",
     color: "#4673ff",
     songs: [
       { slug: "come-on",            title: "Come on",            subtitle: "Antisocial Social Club ft. Torin!", audioFile: "come-on.mp3",            lyric: "Never soulmates — that's why they call it heartbreak" },
       { slug: "volcano",            title: "Volcano",            subtitle: "Antisocial Social Club",            audioFile: "volcano.mp3",            lyric: "No matter where we go, we'll end in flames" },
       { slug: "night-shift",        title: "Night Shift",        subtitle: "Antisocial Social Club",            audioFile: "night-shift.mp3",        lyric: "Scary when no one's there, worse when I don't care" },
       { slug: "stargazing",         title: "Stargazing",         subtitle: "Antisocial Social Club",            audioFile: "stargazing.mp3",         lyric: "I'm scared for my future, but you make it better" },
       { slug: "surfin",             title: "Surfin",             subtitle: "Antisocial Social Club",            audioFile: "surfin.mp3",             lyric: "Would you change yourself if you saw tomorrow?" },
       { slug: "sunbeam",            title: "Sunbeam",            subtitle: "Antisocial Social Club",            audioFile: "sunbeam.m4a",            lyric: "We only get this life once, we die from tryna grow up" },
       { slug: "broken-heart",       title: "Broken Heart",       subtitle: "Antisocial Social Club",            audioFile: "broken-heart.mp3",       lyric: "I showed my scars — there's no point in concealing" },
       { slug: "iris-city",          title: "Iris City",          subtitle: "Antisocial Social Club",            audioFile: "iris-city.mp3",          lyric: "A city full of class, but soon they'll be one of us" },
       { slug: "high-speed-chasing", title: "High Speed Chasing", subtitle: "Antisocial Social Club",            audioFile: "high-speed-chasing.m4a", lyric: "Thought it was just you and me, now you're the enemy" }
     ]
   }
 ],
 playlists: [
   {
     id: "most-played",
     tape: "TAPE A",
     name: "Most Played",
     mood: "Essential Shirly rotation",
     cover: "img/alice.png",
     color: "#d48a5e",
     slugs: ["come-on", "volcano", "cherry-blossom", "sunbeam", "ozone", "hands-low", "honey-boy", "blade-runner"]
   },
   {
     id: "short-films",
     tape: "TAPE B",
     name: "Short Films",
     mood: "Fictional POVs, dystopian cities, cinematic plots",
     cover: "img/3am.png",
     color: "#c83b32",
     slugs: ["last-words", "iris-city", "cool-girls", "missing-girl", "high-speed-chasing", "blade-runner", "not-coming-home", "pearl"]
   },
   {
     id: "sweet-turned-bitter",
     tape: "TAPE C",
     name: "Sweet Turned Bitter",
     mood: "Hot-and-cold games, liars, loving in the wreckage",
     cover: "img/alice.png",
     color: "#d48a5e",
     slugs: ["honey-boy", "volcano", "ozone", "broken-heart", "hands-low", "come-on", "cherry-blossom"]
   },
   {
     id: "2am-safe-places",
     tape: "TAPE D",
     name: "2AM Safe Places",
     mood: "Unspoken love, quiet comfort, letting go gently",
     cover: "img/Alice in Love.jpg",
     color: "#e6d5b4",
     slugs: ["wes-street", "i-know", "stargazing", "alice-in-love", "best-wishes", "love-you-forever"]
   },
   {
     id: "chasing-freedom",
     tape: "TAPE E",
     name: "Chasing Freedom",
     mood: "Outrunning reality, taking up space, waking up alone",
     cover: "img/antisocial.png",
     color: "#4673ff",
     slugs: ["early-morning-talking", "sunbeam", "night-shift", "surfin", "tripping-on-acid", "lonely", "someday"]
   }
 ]
};
