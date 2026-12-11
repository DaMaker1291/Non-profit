/* SAMPLE ONLY. This is not a complete translation. A native Swahili speaker
   must check every word before a learner sees it. */
window.OpenMindContent = {
  language: "sw",
  name: "Kiswahili",
  status: "sample",
  sample: true,
  unverified: true,
  note: "Sampuli tu. Mzungumzaji asilia wa Kiswahili lazima aikague kabla ya matumizi. Sample only. A native Swahili speaker must check this before use.",
  ui: {
    "lesson.correct": "Sahihi",
    "lesson.notYet": "Bado",
    "lesson.rightAnswer": "Jibu sahihi ni ",
    "lesson.commonSlip": "Makosa ya kawaida: ",
    "lesson.tryThis": "Jaribu hivi:",
    "lesson.hint": "Kidokezo",
    "lesson.answer": "Jibu:",
    "lesson.working": "Kazi:",
    "lesson.worksheet": "Karatasi ya kazi",
    "lesson.answerKey": "Majibu"
  },
  lessons: {
    "fractions-foundation": {
      sample: true,
      unverified: true,
      title: "Sehemu: namba ya chini ni ukubwa",
      objective: "Soma sehemu. Linganisha sehemu mbili. Eleza kwa nini 1/8 ni ndogo kuliko 1/4.",
      steps: {
        "start-check": {
          intro: "Jibu maswali haya. Hii inanisaidia kujua pa kuanzia."
        },
        "worked-compare": {
          title: "Mfano uliofanywa",
          prompt: "Linganisha 2/3 na 3/4.",
          steps: [
            { text: "Sehemu hizi zina vitengo tofauti.", why: "Tunahitaji vitengo sawa kabla ya kulinganisha." },
            { text: "Badilisha 2/3 kuwa 8/12.", why: "Zidisha juu na chini kwa 4." },
            { text: "Badilisha 3/4 kuwa 9/12.", why: "Zidisha juu na chini kwa 3." },
            { text: "8/12 ni ndogo kuliko 9/12.", why: "Vitengo ni sawa. Linganisha namba za juu." },
            { text: "Kwa hiyo 2/3 ni ndogo kuliko 3/4.", why: "8 ni ndogo kuliko 9." }
          ],
          answer: "2/3 < 3/4"
        }
      }
    }
  }
};
