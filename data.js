// ─────────────────────────────────────────────────────────────
//  MUSIC DATA — edit this file to add/remove songs or albums
// ─────────────────────────────────────────────────────────────
const MUSIC_DATA = {
  albums: [
    {
      id: "alice-in-love",
      name: "alice in love",
      act: "01",
      chapterTitle: "The fantasy",
      premise: "Before the heartbreak, there was the version of love we wanted to believe in.",
      setting: "a warm place that will not stay warm",
      transition: "Some endings begin before anyone realizes they have started.",
      closing: "The dream is still beautiful. That is what makes leaving it so difficult.",
      tagline: "A romantic but she gave it up... this is <i>Alice In Love</i>",
      poster: "img/alice.png",
      songs: [
        { slug: "love-you-forever",    title: "love you forever",    subtitle: "alice in love", audioFile: "love-you-forever.mp3" },
        { slug: "early-morning-talking",title: "early morning talking",subtitle: "alice in love", audioFile: "early-morning-talking.mp3" },
        { slug: "best-wishes",         title: "best wishes",         subtitle: "alice in love", audioFile: "best-wishes.mp3" },
        { slug: "cherry-blossom",      title: "cherry blossom",      subtitle: "alice in love", audioFile: "cherry-blossom.mp3" },
        { slug: "blade-runner",        title: "blade runner",        subtitle: "alice in love", audioFile: "blade-runner.mp3" },
        { slug: "wes-street",          title: "wes street",          subtitle: "alice in love", audioFile: "wes-street.mp3" },
        { slug: "cool-girls",          title: "cool girls",          subtitle: "alice in love", audioFile: "cool-girls.mp3" },
        { slug: "alice-in-love",       title: "alice in love",       subtitle: "alice in love", audioFile: "alice-in-love.mp3" },
        { slug: "honey-boy",           title: "honey boy",           subtitle: "alice in love", audioFile: "honey-boy.mp3" },
        { slug: "someday",             title: "wake up someday",     subtitle: "alice in love", audioFile: "someday.mp3" }
      ]
    },
    {
      id: "3am",
      name: "3AM",
      act: "02",
      chapterTitle: "The aftermath",
      premise: "The fantasy collapses. The night gets longer, and every memory starts talking back.",
      setting: "3:17 AM · a room with no one left to call",
      transition: "Some endings do not feel dramatic. They feel like being awake with nowhere to put the feeling.",
      closing: "Morning arrives without solving anything. But it arrives.",
      tagline: "Whatever you do, don't leave me alone... this is <i>3AM</i>",
      poster: "img/3am.png",
      songs: [
        { slug: "lonely",           title: "LONELY",           subtitle: "3AM",               audioFile: "lonely.mp3" },
        { slug: "tripping-on-acid", title: "TRIPPING ON ACID", subtitle: "3AM",               audioFile: "tripping-on-acid.mp3" },
        { slug: "not-coming-home",  title: "NOT COMING HOME",  subtitle: "3AM",               audioFile: "not-coming-home.mp3" },
        { slug: "hands-low",        title: "HANDS LOW",        subtitle: "3AM",               audioFile: "hands-low.mp3" },
        { slug: "last-words",       title: "LAST WORDS",       subtitle: "3AM",               audioFile: "last-words.mp3" },
        { slug: "missing-girl",     title: "MISSING GIRL",     subtitle: "3AM",               audioFile: "missing-girl.mp3" },
        { slug: "ozone",            title: "OZONE",            subtitle: "3AM [Chase Atlantic]", audioFile: "ozone.mp3" },
        { slug: "pearl",            title: "PEARL",            subtitle: "3AM",               audioFile: "pearl.mp3" },
        { slug: "i-know",           title: "I KNOW",           subtitle: "3AM",               audioFile: "i-know.mp3" }
      ]
    },
    {
      id: "antisocial-social-club",
      name: "Antisocial Social Club",
      act: "03",
      chapterTitle: "The mask",
      premise: "You cannot go back to who you were, so you become someone harder to reach.",
      setting: "alone in the crowd · lights on, doors locked",
      transition: "The character changes. Isolation becomes a language, then a kind of power.",
      closing: "The story does not end with becoming fearless. It ends with choosing who gets close.",
      tagline: "Cool as misfits... this is <i>ANTISOCIAL SOCIAL CLUB</i>",
      poster: "img/antisocial.png",
      songs: [
        { slug: "come-on",           title: "Come on",           subtitle: "Antisocial Social Club ft. Torin!", audioFile: "come-on.mp3" },
        { slug: "volcano",           title: "Volcano",           subtitle: "Antisocial Social Club",           audioFile: "volcano.mp3" },
        { slug: "night-shift",       title: "Night Shift",       subtitle: "Antisocial Social Club",           audioFile: "night-shift.mp3" },
        { slug: "stargazing",        title: "Stargazing",        subtitle: "Antisocial Social Club",           audioFile: "stargazing.mp3" },
        { slug: "surfin",            title: "Surfin",            subtitle: "Antisocial Social Club",           audioFile: "surfin.mp3" },
        { slug: "sunbeam",           title: "Sunbeam",           subtitle: "Antisocial Social Club",           audioFile: "sunbeam.mp3" },
        { slug: "broken-heart",      title: "Broken Heart",      subtitle: "Antisocial Social Club",           audioFile: "broken-heart.mp3" },
        { slug: "iris-city",         title: "Iris City",         subtitle: "Antisocial Social Club",           audioFile: "iris-city.mp3" },
        { slug: "high-speed-chasing",title: "High Speed Chasing",subtitle: "Antisocial Social Club",           audioFile: "high-speed-chasing.mp3" }
      ]
    }
  ],
  mostPlayed: [
    "come-on",
    "volcano",
    "cherry-blossom",
    "sunbeam",
    "ozone",
    "hands-low",
    "honey-boy",
    "blade-runner"
  ]
};
