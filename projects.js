// Facts come from the resumes and project READMEs. `story` shows when a note is picked or played.
const PROJECTS = {
  dap: { name: 'Degree Audit Plus', where: 'Longhorn Developers', when: 'Sep 2026 to now',
    story: "It's an open-source Chrome extension for planning a UT degree. I rebuilt the scraper so it logs in, goes through every page, and quits right away if the login has expired. That took the course list from 0 to 7,769. I've also merged 7 PRs into the course planner.",
    link: 'https://github.com/Longhorn-Developers/Degree-Audit-Plus' },
  mahjong: { name: 'Xiamen Mahjong', where: 'Personal project', when: 'Oct 2026 to now',
    story: "I usually play mahjong with my family, and we play Xiamen rules. Most apps are Riichi or Hong Kong style, so I made one for ours. The server runs the whole game and keeps everyone's tiles hidden from each other. If it restarts in the middle of a hand you pick up where you left off (it lost 0 moves in my restart tests). In a load test on my laptop it ran 800 tables at once, which is 3,200 simulated players, and handled 99% of moves in under 8 ms.",
    link: 'https://rh00000.github.io/mahjong_platform/' },
  arrange: { name: 'Easy Arrange', where: 'Personal project', when: 'Dec 2026 to now',
    story: 'Open a tab and it looks for strings, frets, and a capo spot that fit your level. You can play the easier version next to the original, slow it down, or loop the bars you keep messing up. I tested it on 13 real tabs, and all 102 versions it made passed the timing and melody checks.',
    link: 'https://rh00000.github.io/easy-arrange/' },
  pixling: { name: 'Pixling', where: 'HackTX 2026', when: 'Oct 2026',
    story: "Pixling is a pixel pet that only grows when you go outside. Apps use streaks and rewards to keep you scrolling, so we used the same tricks to get people out of the house. You do a quest and send a photo, and Gemini checks it. Blank or reused photos get caught first so we don't waste a call. I also did the pets' evolutions and the sounds they make.",
    link: 'https://github.com/KernyMC/pixling-hacktx26/tree/systems' },
  fingering: { name: 'Fingering optimizer', where: 'Personal project', when: '2026',
    story: 'Tab sites give you fret numbers and leave your hand to figure out the rest, which annoyed me enough to build this. It lists every way you could finger each note, then uses dynamic programming to find the easiest way through the song. I built it before Easy Arrange and tested it on the Hotel California solo.',
    link: 'https://github.com/RH00000/guitar_tab_fingering_optimizer' },
  motion: { name: 'Human centric vision', where: 'Computer vision research, UT Austin', when: 'Sep 2026 to now',
    story: "3D motion recovered from video has hands floating off objects or going through them. I reproduced the demo results from RePHO (CVPR 2026), which fixes that by training policies in a physics simulator, then ran its 6 models on new YouTube clips. In one of the runs that broke, the humanoid's hand just jiggled while it struggled to get a grip on a box, and then it fell over backward. The failures I traced came from objects starting with nothing holding them up, and from bad depth." },
  cascade: { name: 'ResNet IDK cascades', where: 'Computer vision research, University of Houston', when: 'Jun to Oct 2025',
    story: `IDK is short for "I don't know". A small model goes first, and if it isn't confident it passes the image up to a bigger one. Mine took up to 42.6% less time on average than a static cascade and lost at most 0.4 points of accuracy on 10,000 images. I was first author on the work-in-progress paper we submitted to IEEE RTSS 2025.`,
    link: 'https://github.com/RH00000/UH_RTS_Research_ML' },
  llm: { name: 'LLM replication study', where: 'Rice University', when: 'Jun to Aug 2025',
    story: "Can an LLM tell which psychology studies will replicate? I built a pipeline that ran 100 of them through Gemini 2.5 Pro and GPT-4.1. The final version got a held-out AUC of 0.824. It combines five prompts, and I calibrated its confidence afterward because a model saying 90% doesn't mean it's right 90% of the time.",
    link: 'https://github.com/RH00000/Rice_LLM_Replicability_Project' },
};

// m = MIDI pitch, d = beats, bend = semitones up, vib = vibrato. Pitches never repeat, so markers never overlap.
const PIECES = {
  swe: { order: ['dap', 'mahjong', 'arrange', 'pixling', 'fingering', 'motion', 'cascade', 'llm'],
    notes: [{ m: 74, d: 2, bend: 2 }, { m: 72, d: 1 }, { m: 69, d: 1 }, { m: 67, d: 1 }, { m: 64, d: 1 }, { m: 62, d: 1 }, { m: 60, d: 1 }, { m: 57, d: 4, vib: true }] },
  ml: { order: ['motion', 'cascade', 'llm', 'dap', 'mahjong', 'arrange', 'pixling', 'fingering'],
    notes: [{ m: 64, d: 1 }, { m: 67, d: 1 }, { m: 62, d: 1 }, { m: 69, d: 2, bend: 2 }, { m: 72, d: 1 }, { m: 71, d: 1 }, { m: 74, d: 1 }, { m: 76, d: 4, vib: true }] },
};
if (typeof module !== 'undefined') module.exports = { PROJECTS, PIECES };
