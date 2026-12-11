/* The pre/post test bank. It is separate from the lesson questions and uses
   different numbers and wording. Every answer is short, and every item can be
   answered by tapping one of its choices. The help lines explain the words the
   test uses with worked examples that do not use the item's numbers. */
window.OpenMindTests = {
  version: 1,
  marking: "Tap an answer, or type it. Then save at the end. Spaces are ignored. Use / for a fraction. The answer must be exact. Do not simplify unless the question asks.",
  lessons: {
    "fractions-foundation": {
      id: "fractions-foundation",
      title: "Fractions",
      href: "../lesson.html?lesson=fractions/lesson.json",
      storageKey: "openmind:school:fractions:v1",
      error: {
        items: 2,
        pct: 22.2,
        text: "This test has 9 items. One item is about 11 points. A change of one item is inside the noise. A gain of 2 items (about 22 points) or more is above the 2-item rule. This is a simple rule, not a measured error and not a statistical confidence interval. The test is new; its measurement error has not been measured."
      },
      items: [
        {
          id: "ft1", skill: "Division facts", prompt: "21 divided by 7 is what number?", answer: "3",
          choices: ["4", "3", "6", "9"],
          help: "Division asks how many are in one equal group. 12 ÷ 3 means 12 shared into 3 groups."
        },
        {
          id: "ft2", skill: "Division facts", prompt: "18 divided by 3 is what number?", answer: "6",
          choices: ["3", "9", "6", "18"],
          help: "Division asks how many are in one equal group. 12 ÷ 4 means 12 shared into 4 groups."
        },
        {
          id: "ft3", skill: "Read a fraction", prompt: "A bar is cut into 7 equal parts. You take 3. Write the fraction with 7 on the bottom.", answer: "3/7",
          choices: ["7/3", "3/10", "3/7", "1/7"],
          help: "A fraction is part of a strip. The bottom number is how many equal pieces (the same size). The top number is how many pieces you have."
        },
        {
          id: "ft4", skill: "Read a fraction", prompt: "A bar is cut into 10 equal parts. You take 3. Write the fraction.", answer: "3/10",
          choices: ["3/7", "10/3", "1/10", "3/10"],
          help: "A fraction is part of a strip. The bottom number is how many equal pieces (the same size). The top number is how many pieces you have."
        },
        {
          id: "ft5", skill: "Compare with the same bottom", prompt: "Which is bigger: 4/9 or 7/9? Write the bigger fraction.", answer: "7/9",
          choices: ["4/9", "7/9", "9/7", "7/4"],
          help: "The same bottom number means the same size pieces. The bigger top number has more pieces. 3/8 is less than 5/8."
        },
        {
          id: "ft6", skill: "Compare with different bottoms", prompt: "Which is smaller: 2/9 or 2/7? Write the smaller fraction.", answer: "2/9",
          choices: ["2/7", "2/9", "9/2", "7/2"],
          help: "A bigger bottom number makes smaller pieces. 3/8 is smaller than 3/5."
        },
        {
          id: "ft7", skill: "Compare with different bottoms", prompt: "Which is bigger: 1/12 or 1/9? Write the bigger fraction.", answer: "1/9",
          choices: ["1/12", "1/9", "9/12", "12/9"],
          help: "A bigger bottom number makes smaller pieces. 1/7 is bigger than 1/9."
        },
        {
          id: "ft8", skill: "Equivalent fractions", prompt: "Write a fraction equal to 1/3 with 12 on the bottom.", answer: "4/12",
          choices: ["4/3", "1/12", "3/12", "4/12"],
          help: "Equivalent means the same amount. 1/4 = 3/12 because 1×3=3 and 4×3=12."
        },
        {
          id: "ft9", skill: "Equivalent fractions", prompt: "Write 6/10 in its simplest form.", answer: "3/5",
          choices: ["5/3", "3/5", "6/5", "3/10"],
          help: "Equivalent means the same amount. Simplest form has no number greater than 1 that divides both parts. 8/12 = 2/3 because 8÷4=2 and 12÷4=3."
        }
      ]
    },
    "equivalent-foundations": {
      id: "equivalent-foundations",
      title: "Equivalent fractions",
      href: "../lesson.html?lesson=equivalent/lesson.json",
      storageKey: "openmind:school:equivalent:v1",
      error: {
        items: 2,
        pct: 22.2,
        text: "This test has 9 items. One item is about 11 points. A change of one item is inside the noise. A gain of 2 items (about 22 points) or more is above the 2-item rule. This is a simple rule, not a measured error and not a statistical confidence interval. The test is new; its measurement error has not been measured."
      },
      items: [
        {
          id: "et1", skill: "Compare with different bottoms", prompt: "Which is bigger: 3/7 or 3/9? Write the bigger fraction.", answer: "3/7",
          choices: ["3/9", "3/7", "7/3", "9/3"],
          help: "A bigger bottom number makes smaller pieces. 3/8 is bigger than 3/9 because eighths are bigger than ninths."
        },
        {
          id: "et2", skill: "Compare with different bottoms", prompt: "Which is smaller: 5/8 or 5/12? Write the smaller fraction.", answer: "5/12",
          choices: ["5/8", "12/5", "5/12", "8/5"],
          help: "A bigger bottom number makes smaller pieces. 5/9 is smaller than 5/8."
        },
        {
          id: "et3", skill: "Same amount, different pieces", prompt: "Fill the top: 1/4 = ?/12. Write the missing number.", answer: "3",
          choices: ["4", "6", "3", "9"],
          help: "The same amount can use different pieces. 1/3 = 4/12 because 1×4=4 and 3×4=12."
        },
        {
          id: "et4", skill: "Same amount, different pieces", prompt: "Fill the top: 2/3 = ?/15. Write the missing number.", answer: "10",
          choices: ["5", "15", "12", "10"],
          help: "The same amount can use different pieces. 1/5 = 3/15 because 1×3=3 and 5×3=15."
        },
        {
          id: "et5", skill: "Multiply or divide both parts", prompt: "Fill the bottom: 3/5 = 12/?. Write the missing number.", answer: "20",
          choices: ["15", "25", "20", "10"],
          help: "To keep the same amount, do the same to the top and the bottom. 2/3 = 8/12 because 2×4=8 and 3×4=12."
        },
        {
          id: "et6", skill: "Multiply or divide both parts", prompt: "Fill the bottom: 4/7 = 8/?. Write the missing number.", answer: "14",
          choices: ["12", "16", "14", "21"],
          help: "To keep the same amount, do the same to the top and the bottom. 3/5 = 6/10 because 3×2=6 and 5×2=10."
        },
        {
          id: "et7", skill: "Same amount, different pieces", prompt: "Write 9/12 in its simplest form.", answer: "3/4",
          choices: ["4/3", "3/4", "9/12", "2/3"],
          help: "Simplest form has no number greater than 1 that divides both parts. 10/12 = 5/6 because 10÷2=5 and 12÷2=6."
        },
        {
          id: "et8", skill: "Multiply or divide both parts", prompt: "Write 10/15 in its simplest form.", answer: "2/3",
          choices: ["3/2", "10/15", "2/3", "3/5"],
          help: "Simplest form has no number greater than 1 that divides both parts. 15/25 = 3/5 because 15÷5=3 and 25÷5=5."
        },
        {
          id: "et9", skill: "Same amount, different pieces", prompt: "Are 2/3 and 6/9 equal? Write yes or no.", answer: "yes", accept: ["y"],
          choices: ["no", "yes"],
          help: "Equal means the same amount. 1/2 = 3/6 because 1×3=3 and 2×3=6."
        }
      ]
    }
  }
};
