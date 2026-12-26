// Facts come from the resumes and project READMEs. `story` shows when a note is picked or played.
const PROJECTS = {
  dap: { name: 'Degree Audit Plus', where: 'Longhorn Developers', when: 'Sep 2026 to now',
    story: "It's an open-source Chrome extension that helps UT students track and plan their degrees, and I'm on the 12-person team behind it. I helped ship hypothetical course planning, which runs UT's live degree audit with a planned course added. You see your completion percentage before and after, plus every requirement that changed. I also fixed the scraper so it logs in, goes through every page, and notices when the login has expired. Now you can search all 7,769 Spring 2027 courses.",
    link: 'https://github.com/Longhorn-Developers/Degree-Audit-Plus' },
  mahjong: { name: 'Xiamen Mahjong', where: 'Personal project', when: 'Oct 2026 to now',
    story: "I usually play mahjong with my family, and we play Xiamen rules. Most apps are Riichi or Hong Kong style, so I made one for ours. The server keeps everyone's tiles hidden from each other and saves each move before showing it, so you can rejoin where you left off (it lost 0 moves in my restart tests). I checked the hand checker against a Python mahjong library on 130,000 hands and they agreed on every one. Wildcards needed a second algorithm that doesn't try every combination, and it matched brute force on 72,000 hands. In a load test on a free 1 GB server, it held 400 simulated players at once with 0 errors and a p99 server latency of 10 ms.",
    link: 'https://rh00000.github.io/mahjong_platform/' },
  arrange: { name: 'Easy Arrange', where: 'Personal project', when: 'Dec 2026 to now',
    story: "Open a guitar tab and it makes an easier version. It uses dynamic programming to pick strings, frets, and a capo spot, with limits on how far your hand stretches, how big the chords get, and how much you shift around. I also built a separate evaluator to grade the results and used it to decide what to change in the engine. Across 169 real guitar parts, the Beginner setting brought the average difficulty grade from 6.4 down to 4.9 and scored 93/100 on melody.",
    link: 'https://rh00000.github.io/easy-arrange/' },
  pixling: { name: 'Pixling', where: 'HackTX 2026', when: 'Oct 2026',
    story: "Pixling is a pixel pet that only grows when you go outside. Apps use streaks and rewards to keep you scrolling, so we used the same tricks to get people out of the house. You do a quest and send a photo, and Gemini checks it. Blank photos (under 8 KB) and reused ones, which we spot by their SHA-256 hash, get rejected first so we don't waste a call. There's a simpler heuristic check to fall back on too. I also did the pets' evolutions and the sounds they make.",
    link: 'https://github.com/KernyMC/pixling-hacktx26/tree/systems' },
  fingering: { name: 'Fingering optimizer', where: 'Personal project', when: '2026',
    story: 'Tab sites give you fret numbers and leave your hand to figure out the rest, which annoyed me enough to build this. It lists every way you could finger each note, then uses dynamic programming to find the easiest way through the song. I built it before Easy Arrange and tested it on the Hotel California solo.',
    link: 'https://github.com/RH00000/guitar_tab_fingering_optimizer' },
  motion: { name: 'Human centric vision', where: 'Computer vision research, UT Austin', when: 'Sep 2026 to now',
    story: "3D motion recovered from video has hands floating off objects or going through them. I reproduced the demo results from RePHO (CVPR 2026), which fixes that by training policies in a physics simulator, then ran the whole pipeline on new YouTube clips. Some of the tools it needed weren't in the public release, so I wrote them. On one real video the policy kept failing before it even lifted the box. I traced that to errors in the estimated box path, box size, and contact labels. After I corrected the reference motion and retrained, it tracked all 240 frames, up from 175." },
  cascade: { name: 'ResNet IDK cascades', where: 'Computer vision research, University of Houston', when: 'Jun to Oct 2025',
    story: "IDK is short for \"I don't know\". A small ResNet goes first, and if it isn't confident it passes the image up to a bigger one, anywhere from ResNet-18 to ResNet-152. Mine took up to 42.6% less time on average than a static cascade and lost at most 0.4 points of accuracy on 10,000 images. I timed each model on an NVIDIA T4 GPU, searched for the confidence thresholds offline, and checked the results on two more ImageNetV2 splits. I was first author on the work-in-progress paper we submitted to IEEE RTSS 2025.",
    link: 'https://github.com/RH00000/UH_RTS_Research_ML' },
  llm: { name: 'LLM replication study', where: 'Rice University', when: 'Jun to Aug 2025',
    story: "Can an LLM tell which psychology studies will replicate? I built a pipeline that cleaned up the metadata for 100 of them and ran them through Gemini 2.5 Pro and GPT-4.1, retrying whenever a call failed. The final version combines five prompts and got a held-out AUC of 0.824. I compared it against statistical baselines and calibrated its confidence afterward, because a model saying 90% doesn't mean it's right 90% of the time.",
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
