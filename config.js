window.MATRIX_CONFIG = {
  eventTitle: "THE MATRIX: LIBATIONS",
  displayDate: "SATURDAY, 31 DECEMBER 2026",
  eventDateISO: "2026-12-31T19:00:00+11:00",
  displayTime: "7:00 PM",
  venue: "LIBATIONS HQ\n123 REALITY LANE\nTHE MATRIX",
  dressCode: "MATRIX ELEGANT",
  briefing: [
    "The signal has found you.",
    "You have been selected to join us for one night beyond the simulation.",
    "Step inside a world of green code, leather, sunglasses and impossible choices as we celebrate with cocktails, music and unforgettable company.",
    "Your mission is simple:",
    "LOOK THE PART. FOLLOW THE WHITE RABBIT. JOIN US INSIDE THE MATRIX."
  ],

  // FormSubmit sends the red-pill RSVP to this address without leaving the site.
  // On the first test submission, approve the one-time activation email.
  rsvpEndpoint: "https://formsubmit.co/ajax/steven.cuzzillo@gmail.com",
  rsvpSubjectPrefix: "Matrix Libations RSVP",

  audio: {
    ringtone: "assets/audio/ringtone.mp3",
    morpheusCall: "assets/audio/morpheus-call.mp3",
    backgroundMusic: "assets/audio/background-music.mp3",
    morpheusRedPill: "assets/audio/morpheus-red-pill.mp3",
    bluePill: "assets/audio/blue-pill.mp3"
  },

  volumes: {
    ringtone: 0.9,
    voice: 1.0, // Web Audio adds ~+5.3 dB gain with light compression when supported.
    music: 0.36,
    transition: 0.55
  },

  // Audio-independent safety timings. The site always advances even if a file fails.
  timing: {
    openingStartDelay: 900,
    rabbitGlimpseMs: 0,
    callFallbackMs: 6200, // Used only if the audio cannot start or metadata is unavailable.
    redAudioFallbackMs: 9000,
    blueReturnMs: 7800
  },

  // Add as many entries as you like. Missing images are skipped automatically.
  characters: [
    { name: "NEO", image: "assets/images/characters/neo.jpg", note: "Black tailoring, long coat, narrow sunglasses." },
    { name: "TRINITY", image: "assets/images/characters/trinity.jpg", note: "Glossy black, sharp silhouette, oval lenses." },
    { name: "MORPHEUS", image: "assets/images/characters/morpheus.jpg", note: "Long coat, round glasses, commanding minimalism." },
    { name: "CAPTAIN NIOBE", image: "assets/images/characters/niobe.jpg", note: "Structured leather, sleek shades, tactical edge." },
    { name: "CYPHER", image: "assets/images/characters/cypher.jpg", note: "Dark layers, worn leather, late-90s attitude." },
    { name: "AGENT SMITH", image: "assets/images/characters/agent-smith.jpg", note: "Black suit, white shirt, severe rectangular glasses." },
    { name: "THE TWINS", image: "assets/images/characters/twins.jpg", note: "Pale tailoring, long coats, mirrored symmetry." },
    { name: "BUGS", image: "assets/images/characters/bugs.jpg", note: "Modern Matrix tailoring, blue hair, sculptural eyewear." },
    { name: "THE MEROVINGIAN", image: "assets/images/characters/merovingian.jpg", note: "Luxurious black suiting, silk, decadent detail." },
    { name: "SERAPH", image: "assets/images/characters/seraph.jpg", note: "Minimal black suit, clean lines, quiet precision." }
  ]
};
