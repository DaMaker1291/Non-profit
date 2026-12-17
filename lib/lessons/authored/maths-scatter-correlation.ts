import type { AuthoredLesson } from "../../lesson-contract";

// A SCATTER GRAPH SHOWS A RELATIONSHIP; IT DOES NOT EXPLAIN IT.
//
// The concept has three separate judgments that learners merge: direction,
// strength, and cause. The lesson keeps them apart. It fits a line through two
// points and checks predictions against the data range, because extrapolation
// is a claim about the model rather than a reading from the graph. The
// correlation/causation section uses the standard ice-cream and drowning
// example but makes the hidden variable explicit, then gives the learner a
// second case where the causal direction could run backwards.
export const MATHS_SCATTER_CORRELATION: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "scatter-correlation",
  version: "1.1.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, statistics: scatter graphs, positive and negative correlation, lines of best fit, interpolation, extrapolation and the distinction between correlation and causation",
    level: "Key Stage 3 to GCSE Foundation and Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice, assessment and the transfer task are original. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Describe a scatter graph by the direction and strength of its correlation, using the pattern rather than a single pair of points.",
      evidence:
        "The learner identifies a rising cloud as positive correlation, a falling cloud as negative, and a formless cloud as no correlation, and explains that strength is about how closely the points follow the pattern.",
    },
    {
      statement:
        "Draw or use a line of best fit and calculate its equation from two points on the line.",
      evidence:
        "The learner uses points (2, 58) and (6, 78) to obtain gradient 5 and equation y = 5x + 48, and predicts y = 70.5 at x = 4.5.",
    },
    {
      statement:
        "Distinguish interpolation from extrapolation and state why a prediction outside the data range is less reliable.",
      evidence:
        "The learner predicts inside the observed x-range with confidence, and refuses to treat a prediction at x = 12 as equally trustworthy because the line has not been tested there.",
    },
    {
      statement:
        "Explain why correlation does not establish causation, naming a plausible third factor or reverse causation.",
      evidence:
        "The learner explains that ice-cream sales and drowning deaths rise together because hot weather drives both, and does not conclude that buying ice cream causes drowning.",
    },
    {
      statement:
        "Explain how an outlier can change a line of best fit and a correlation judgment.",
      evidence:
        "The learner describes an outlier pulling the line toward it and weakening or reversing the apparent pattern, and says the original data should be checked before the point is discarded.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["data-charts", "straight-lines"],
    check: [
      {
        id: "d1",
        question: "Which chart is appropriate for two measured variables on the same individual?",
        answer:
          "A scatter graph. Each point represents one individual, with one variable on the horizontal axis and the other on the vertical axis.",
        targets: ["data-charts"],
      },
      {
        id: "d2",
        question: "Find the gradient of the line through (2, 4) and (6, 12).",
        answer:
          "Gradient = change in y ÷ change in x = (12 − 4) ÷ (6 − 2) = 8 ÷ 4 = 2. The line rises 2 units for every 1 unit across.",
        targets: ["straight-lines"],
      },
      {
        id: "d3",
        question: "A line has equation y = 3x + 1. What is y when x = 4?",
        answer:
          "Substitute x = 4: y = 3 × 4 + 1 = 13. The equation gives a value for every x, but that does not mean every x is meaningful for the data.",
        targets: ["straight-lines"],
      },
      {
        id: "d4",
        question: "What does a negative gradient mean on a graph?",
        answer:
          "As x increases, y decreases. The line falls from left to right, so the two variables move in opposite directions.",
        targets: ["straight-lines"],
      },
    ],
  },

  introduction: {
    hook:
      "A café records the temperature and its hot-drink sales for ten days. The dots fall to the right: hotter days mean fewer hot drinks. That is negative correlation. Hours studied and test score rise together instead, which is positive correlation. Shoe size and test score show no pattern at all, so there is no correlation. Read the direction first, then the tightness of the cloud. The graph does not prove that one thing caused the other.",
    why:
      "People plot two measurements on one graph before they fit a model. Science practicals, economics, public health and machine learning all use this step. The line of best fit is a summary of the data you collected. It is strong inside that range and weak outside it. A prediction inside the range is interpolation, and one beyond it is extrapolation. Correlation says the two variables move together. Cause says why, and that needs a controlled comparison, not a sloping cloud.",
  },

  explanation: [
    {
      heading: "One point is one person, with two measurements",
      paragraphs: [
        "A scatter graph draws one point for each person or trial. One measured variable sits on the horizontal axis. The other sits on the vertical axis. Neither axis is a category, so this is not a bar chart. The points are not joined in time order, so it is not a line graph either. Joining them would invent a sequence the data does not have.",
        "Label both axes with the variable and its unit. Keep the scales even, so the pattern shows without being stretched. Each point is a pair of measurements, not an answer. Read it beside every other pair. A point far from the rest is an outlier, so check it before you explain it.",
        "The pattern belongs to the whole cloud, not to two points. Any two points make a line, so a handy pair can sell almost any slope. Read the cloud first. Then fit a line through its middle.",
      ],
    },
    {
      heading: "Direction: up, down or no pattern",
      paragraphs: [
        "Positive correlation means both variables rise together. Hours studied and test score usually behave this way. Negative correlation means one falls as the other rises. Temperature and hot-drink sales behave this way. No correlation means the cloud shows no clear upward or downward run.",
        "Direction is not steepness. A shallow rising cloud is still positive, and a steep falling cloud is still negative. Direction asks which way the pattern runs. Strength asks how tightly the points hug it.",
        "A correlation can be strong or weak. Strong means the points lie close to a clear line. Weak means the pattern is there but loose. One outlier can make a strong pattern look weak, or a weak one look strong. Check the point instead of deleting it.",
      ],
    },
    {
      heading: "A line of best fit runs through the middle of the cloud",
      paragraphs: [
        "A line of best fit is a straight line through the middle of the points. It balances the vertical distances above and below it. It need not pass through any data point. Do not force it through the origin unless the context needs that. It models the trend; it does not join the dots.",
        "For a roughly straight cloud, take two points on the line. They need not be data points. If the line passes through (2, 58) and (6, 78), the gradient is (78 − 58) ÷ (6 − 2) = 20 ÷ 4 = 5. Use y = mx + c at (2, 58): 58 = 5 × 2 + c, so c = 48.",
        "The equation turns a reading into a prediction. At x = 4.5, y = 5 × 4.5 + 48 = 70.5. That number is a model estimate, not a measurement. A test score is usually a whole number, so say if the context needs rounding.",
      ],
    },
    {
      heading: "Inside the data is interpolation; beyond it is extrapolation",
      paragraphs: [
        "Interpolation means predicting inside the range of x-values you observed. If the data run from x = 1 to x = 7, a prediction at x = 4.5 is interpolation. Points sit on both sides of it, so the estimate is fairly sound. It is still an estimate.",
        "Extrapolation means predicting outside that range. A prediction at x = 12, from data that stops at x = 7, is extrapolation. The straight pattern may bend, flatten or break. A test score above 100 is impossible, so the model has left its range.",
        "The range decides, not the distance from the mean. A small step outside is still extrapolation. When you give a prediction, say whether it is inside or outside the data. Then say how far you trust it.",
      ],
    },
    {
      heading: "An outlier can pull the line and change the story",
      paragraphs: [
        "An outlier is a point that breaks the overall pattern. It may be a recording error, a different group or a real extreme case. Check the original measurement and the context first. Deleting a point because it spoils your conclusion is not analysis.",
        "Every point pulls on a line of best fit, so an outlier tilts it. In a rising cloud, a low point at a high x-value drags the right end down. The gradient falls, and the line may sit below the main cluster.",
        "An outlier can also invent a correlation that is not there, mainly in small data sets. Report the point. Show the line with and without it when the choice matters. Say which version suits the question. The aim is an honest summary, not a tidy graph.",
      ],
    },
    {
      heading: "Correlation is not cause",
      paragraphs: [
        "A correlation says the two variables move together. It does not say which one drives the other. It does not say whether a third thing drives both. Ice-cream sales and drownings rise together over a year. Buying ice cream does not drown anyone. Hot weather raises both: more ice cream, more swimming.",
        "Three other explanations often fit. A common cause explains both at once, as hot weather does. Reverse causation means the effect drives the proposed cause. Chance means a small sample produced a coincidence, so sample size matters. A graph alone cannot choose between these three.",
        "A causal claim needs a controlled experiment or a mechanism backed by other evidence. A scatter graph can suggest a hypothesis. It cannot confirm one. Say 'the data show a positive association' unless the design supports the stronger sentence.",
      ],
    },
    {
      heading: "Read a correlation claim with care",
      paragraphs: [
        "Ask what was measured, on whom, and over what range. A strong link in a narrow range says little outside it. A link in a selected group may fail in the wider population. A link between averages can differ from one between individuals, and can even reverse.",
        "Ask how the variables were defined. Changing units does not change the correlation, but changing a definition can. Ask whether the link is straight. A strong curve can give a modest straight-line correlation, and a straight line can be a poor summary.",
        "Keep the number apart from the story. A coefficient near 1 or −1 means a tight straight pattern. It does not mean a mechanism. The graph and the coefficient are evidence of association, and the cause needs its own evidence.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.graph",
      body:
        "Each point pairs one person's two measurements. The direction and tightness of the cloud describe the correlation.",
      notation:
        "hours studied x: 1, 2, 3, 4, 5, 6, 7   ·   test score y: 52, 58, 61, 68, 72, 79, 83",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "Hours studied",
          yLabel: "Test score",
          xMin: 0,
          xMax: 8,
          yMin: 40,
          yMax: 90,
          points: [
            { x: 1, y: 52 },
            { x: 2, y: 58 },
            { x: 3, y: 61 },
            { x: 4, y: 68 },
            { x: 5, y: 72 },
            { x: 6, y: 79 },
            { x: 7, y: 83 },
          ],
          line: { gradient: 5, intercept: 48 },
        },
        caption:
          "Seven dots plot hours studied against test score. The cloud rises from left to right and lies fairly close to a straight pattern, so the correlation is strong and positive. The dashed line is the fitted line y = 5x + 48, passing through (2, 58) and (6, 78); it summarises the middle of the cloud rather than joining the points in order.",
      },
      caption:
        "The notation line lists seven pairs of hours and scores. The drawing plots each pair as one dot. No dots are joined, so the graph shows a pattern rather than a time order.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x and y are hours studied and test score, both with no unit. The line y = 5x + 48 gives y = 70.5 at x = 4.5.",
      notation:
        "through (2, 58) and (6, 78): gradient = (78 − 58)/(6 − 2) = 5   ·   y = 5x + 48   ·   at x = 4.5, y = 70.5",
      caption:
        "The gradient 5 is the extra predicted score for each extra hour. The intercept 48 is the model's value at x = 0. Zero hours may not mean much here, so read the intercept with care.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "x is the hours-studied value, with no unit. The graph shows interpolation inside the observed range (x = 4.5) and extrapolation outside it (x = 12), beyond 1 to 7.",
      notation:
        "observed x: 1 to 7   ·   x = 4.5 is interpolation   ·   x = 12 is extrapolation",
      caption:
        "A prediction at x = 12, from data ending at x = 7, is a claim about the model. It is not a reading from the data. The line may bend out there, so treat the number as a guess.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "The diagram shows that correlation can come from a common cause, reverse causation or chance; the graph alone cannot pick between them.",
      notation:
        "ice-cream sales ↑ and drowning deaths ↑   ·   common cause: hot weather   ·   not: ice cream causes drowning",
      caption:
        "The link between ice-cream sales and drownings is real, and the cause is not. Hot weather raises both, so the scatter graph cannot say which drove which. A controlled comparison or a clear mechanism is needed.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A scatter graph plots hours studied against test score. The points rise from about (1, 52) to (7, 83) and lie fairly close to a straight line. Describe the correlation and explain what the pattern does and does not show.",
      steps: [
        {
          move:
            "Read the direction first. As hours studied goes from 1 to 7, the scores go from about 52 to about 83.",
          why:
            "The movement left to right gives the sign. One pair of points cannot do this; the whole cloud does.",
        },
        {
          move:
            "Read the strength. The dots lie close to a line, so the positive correlation is strong.",
          why:
            "Strength is how tightly the dots hug the trend. A rising cloud with wide scatter would still be positive, but weaker.",
        },
        {
          move:
            "State the link without a cause. More study goes with higher scores. The graph does not prove that study raised them.",
          why:
            "Other things, such as prior attainment or motivation, could drive both. A correlation shows that two variables move together, not why.",
        },
        {
          move:
            "The correlation is strong and positive. Each extra hour adds about 5 marks. The graph shows a link, not proof that study causes the score.",
          why:
            "The rate comes from the overall slope, not from one pair. The last clause keeps cause apart from the description.",
        },
      ],
      answer: "strong positive correlation; about 5 marks per extra hour, but not proof of causation",
    },
    {
      id: "w2",
      prompt:
        "A line of best fit passes through (2, 58) and (6, 78). Find its equation and predict the score at 4.5 hours.",
      steps: [
        {
          move:
            "Find the gradient. Change in y ÷ change in x = (78 − 58) ÷ (6 − 2) = 20 ÷ 4 = 5.",
          why:
            "The gradient is the predicted rise in y for each one-unit rise in x.",
        },
        {
          move:
            "Use y = mx + c with one point on the line: 58 = 5 × 2 + c, so c = 58 − 10 = 48. The equation is y = 5x + 48.",
          why:
            "A point on the line fixes the intercept. A point off the line would give a different, wrong intercept.",
        },
        {
          move:
            "Substitute x = 4.5. Then y = 5 × 4.5 + 48 = 22.5 + 48 = 70.5.",
          why:
            "4.5 sits inside the observed range from 1 to 7, so this is interpolation. It is still a model estimate, not a measurement.",
        },
        {
          move:
            "The equation is y = 5x + 48. The predicted score at 4.5 hours is 70.5. This is interpolation, because 4.5 sits inside the range 1 to 7.",
          why:
            "Naming the range marks a supported estimate. It also shows why a prediction at x = 12 is weaker.",
        },
      ],
      answer: "y = 5x + 48; predicted score 70.5 at 4.5 hours (interpolation)",
    },
    {
      id: "w3",
      prompt:
        "The same line y = 5x + 48 is fitted to data with x from 1 to 7. Predict the score at 12 hours, and explain why the prediction should not be trusted.",
      steps: [
        {
          move:
            "Substitute x = 12. Then y = 5 × 12 + 48 = 60 + 48 = 108.",
          why:
            "The equation works at any x. Correct arithmetic is not the same as a sensible answer.",
        },
        {
          move:
            "Compare 12 with the observed range 1 to 7. 12 is outside it, so this is extrapolation.",
          why:
            "The line was fitted between 1 and 7. Outside that interval nothing shows the same straight pattern holds.",
        },
        {
          move:
            "Check the context. A score of 108 is impossible when the maximum is 100. The model has produced a value that cannot happen.",
          why:
            "A prediction that breaks a known limit shows the model is outside its range. The arithmetic is right and the use of it is wrong.",
        },
        {
          move:
            "The value is 108, but it is extrapolation beyond 1 to 7 and above the top score. Do not trust it.",
          why:
            "The last line gives both reasons: far outside the data, and against a known limit. Either reason can reject the prediction.",
        },
      ],
      answer: "108 at 12 hours; extrapolation beyond 1–7 and above the maximum score, so unreliable",
    },
    {
      id: "w4",
      prompt:
        "A line y = 2x + 1 predicts y = 9 at x = 4. A new point is measured at (4, 15). Explain what the point is and how it could affect the line.",
      steps: [
        {
          move:
            "Compare the measured 15 with the predicted 9 at the same x = 4. The point sits 6 units above the line.",
          why:
            "A residual is the vertical gap between a point and the model's value. A big residual marks a point the model does not explain.",
        },
        {
          move:
            "So (4, 15) is an outlier against the pattern that y = 2x + 1 summarises.",
          why:
            "An outlier does not follow the overall pattern. It may be a real extreme case or a measuring error. Check it before removing it.",
        },
        {
          move:
            "Refit the line with this point included. It is pulled up at the right end. The gradient and the intercept tend to rise.",
          why:
            "A line of best fit balances all points. A high point at a large x-value has leverage on that end. The line tilts toward it.",
        },
        {
          move:
            "So (4, 15) is an outlier 6 units above the prediction 9. Refitting can tilt the line up. Check the data and the reason for the point first.",
          why:
            "The chain runs from residual to leverage to decision. Deleting the point unchecked would hide a real case or a real error.",
        },
      ],
      answer: "outlier 6 units above the predicted 9; it can tilt the line upward, so check it before refitting",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "If two variables are correlated, one must cause the other.",
      whyItFails:
        "Correlation shows that two variables move together, not why. A third variable can drive both. The cause may run the other way. The pattern may be chance. Ice-cream sales and drownings rise together because hot weather raises both. Ice cream does not cause drowning.",
      correction:
        "State the link first, then ask what else could explain it. A claim about cause needs a controlled comparison. A clear mechanism backed by other evidence also counts. A scatter graph alone never does.",
      contrast: {
        wrong: "The graph rises, so studying causes higher scores",
        right: "The graph shows a positive association. A controlled study is needed before a claim that studying raises scores",
      },
    },
    {
      id: "m2",
      belief: "A line of best fit must pass through the first and last data points.",
      whyItFails:
        "The line summarises the middle of the cloud. It need not touch any data point. Forcing it through the extremes lets two odd points control the whole model. The trend then bends to suit them.",
      correction:
        "Draw the line through the middle of the pattern. Aim for about as many points above it as below. Then take two points on the line for the equation. Do not use two handy data points.",
      contrast: {
        wrong: "Join the lowest and highest points and call it the line of best fit",
        right: "Draw a line through the middle of the cloud. It may pass through no data point",
      },
    },
    {
      id: "m3",
      belief: "A prediction from the line is equally reliable anywhere the equation works.",
      whyItFails:
        "Only the observed range supports the line. Outside it the link may curve, flatten or break. Real limits can also rule the answer out. A score above 100 shows this: the arithmetic works and the result cannot happen.",
      correction:
        "Say whether a prediction is interpolation or extrapolation. Interpolation sits inside the observed range; extrapolation sits outside it. Treat extrapolation as a guess, and check it against real limits.",
      contrast: {
        wrong: "The equation gives 108 at 12 hours, so the score will be 108",
        right: "108 is extrapolation beyond the observed 1–7 hours. It also beats the maximum score, so it is no forecast",
      },
    },
    {
      id: "m4",
      belief: "A negative correlation means there is no relationship.",
      whyItFails:
        "A negative correlation is still a link. One variable tends to fall as the other rises. It can be as strong as a positive one. No correlation is the formless cloud, and a falling cloud is not that.",
      correction:
        "Read direction from the cloud: rising is positive, falling is negative, formless is none. Strength is a separate question. A steep falling cloud is a strong negative link.",
      contrast: {
        wrong: "Hotter days mean fewer hot drinks, so there is no correlation",
        right: "Hotter days mean fewer hot drinks: that is a negative correlation",
      },
    },
    {
      id: "m5",
      belief: "An outlier should always be deleted because it spoils the pattern.",
      whyItFails:
        "An outlier may be a recording error, a different group or a real extreme case. Deleting it unchecked can hide a real effect or a data fault. It can also change the line and the correlation, so the conclusion moves with it.",
      correction:
        "Check the original measurement and the context first. If the point is valid, report the line with and without it. Say which version suits the question. Never drop a point just because it spoils your story.",
      contrast: {
        wrong: "Remove the low point so the rising line looks stronger",
        right: "Check the low point. If it is valid, show how it moves the line and discuss both fits",
      },
    },
    {
      id: "m6",
      belief: "A strong correlation means the line will predict every person accurately.",
      whyItFails:
        "A correlation describes the whole pattern, not each point. Even a strong one leaves scatter around the line. One person can sit well above or well below it. The line gives a typical value.",
      correction:
        "Give the prediction as an estimate and keep the scatter in view. Read the spread around the line on the graph. Do not turn a trend for a group into a promise for one person.",
      contrast: {
        wrong: "The correlation is strong, so this learner will score exactly 70.5",
        right: "The line predicts about 70.5 on average; individual scores vary around it",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A line of best fit passes through (2, 58) and (6, 78). Find its gradient.",
      hint: "Gradient is the change in y divided by the change in x.",
      answer: "5",
      feedback: {
        correct:
          "(78 − 58) ÷ (6 − 2) = 20 ÷ 4 = 5. The predicted score rises by 5 marks per extra hour.",
        incorrect:
          "Subtract in the same order on both axes. Then (78 − 58) ÷ (6 − 2) = 20 ÷ 4 = 5. Reversing one subtraction gives −5, the wrong sign.",
      },
    },
    {
      id: "p2",
      prompt:
        "Using the line y = 5x + 48, predict the score at 3 hours.",
      hint: "Put x = 3 into the equation.",
      answer: "63",
      feedback: {
        correct:
          "y = 5 × 3 + 48 = 15 + 48 = 63. This is interpolation, because 3 sits inside the range 1 to 7.",
        incorrect:
          "Put x = 3 in: 5 × 3 = 15, then add 48 to get 63. Multiplying 5 by 48 would treat the intercept as part of the gradient.",
      },
    },
    {
      id: "p3",
      prompt:
        "The data range is x = 1 to x = 7. Is a prediction at x = 10 interpolation or extrapolation?",
      hint: "Compare 10 with the range you observed.",
      answer: "extrapolation",
      feedback: {
        correct:
          "10 is outside the observed range 1 to 7, so this is extrapolation. It assumes the pattern continues.",
        incorrect:
          "The line can be worked out at 10, but 10 is outside the data range. That makes it extrapolation, not interpolation.",
      },
    },
    {
      id: "p4",
      prompt:
        "A rising cloud has one point far below the line at a high x-value. What happens to the line of best fit if that point is included?",
      hint: "The line balances every point. A low point at the right end drags it down.",
      answer: "the line tilts downward at the right, reducing the gradient",
      feedback: {
        correct:
          "The low outlier drags the right end down. The gradient falls, and the line may sit below the main cluster.",
        incorrect:
          "The line is pulled toward every point. A low point at a high x-value lowers the right end and cuts the gradient. It does not leave the line as it was.",
      },
    },
    {
      id: "p5",
      prompt:
        "As temperature rises, hot-drink sales fall. What type of correlation is this?",
      hint: "The two variables move in opposite directions.",
      answer: "negative correlation",
      feedback: {
        correct:
          "One variable rises as the other falls, so the correlation is negative. That is a link, not the absence of one.",
        incorrect:
          "A falling pattern is negative correlation. No correlation would look like a formless cloud, not a clear downward run.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "A line of best fit passes through (1, 50) and (5, 70). Find its gradient.",
      modelAnswer: "5",
      marking: [
        "Subtracts the y-values: 70 − 50 = 20.",
        "Subtracts the x-values in the same order: 5 − 1 = 4, then divides 20 ÷ 4 = 5.",
      ],
      check: {
        accepted: ["5", "+5"],
      },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A study finds a strong positive correlation between the number of firefighters at a fire and the amount of damage. Explain why more firefighters do not cause more damage. Suggest a more plausible explanation. State what evidence would support a causal claim.",
      modelAnswer:
        "The correlation is positive because larger fires tend to attract more firefighters and also cause more damage. Fire size is a common cause of both variables, so the number of firefighters is associated with damage without causing it. A more plausible explanation is that the severity of the fire drives both the response and the damage. To support a causal claim, a controlled comparison or a careful natural experiment would be needed, with fire size and other relevant factors accounted for; the scatter graph alone cannot separate the common cause from a direct effect.",
      marking: [
        "Identifies the correlation as positive but not necessarily causal.",
        "Names fire size (or fire severity) as a common cause of both variables.",
        "Explains that larger fires attract more firefighters and cause more damage.",
        "States that a controlled comparison or natural experiment is needed for a causal claim.",
        "Mentions accounting for other relevant factors rather than relying on the scatter graph alone.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A line of best fit has equation y = 4x + 10. Predict y when x = 6.",
      modelAnswer: "34",
      marking: [
        "Substitutes x = 6 into the equation: 4 × 6 = 24.",
        "Adds the intercept: 24 + 10 = 34.",
      ],
      check: {
        accepted: ["34", "34.0"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Explain what an outlier is. Describe two ways it can affect a line of best fit. Say how it can mislead a conclusion.",
      modelAnswer:
        "An outlier is a point that does not follow the overall pattern of the other points. It can be a genuine extreme value, a member of a different population or a recording error. First, it can pull the line of best fit toward itself, changing the gradient and intercept; a low point at a high x-value can flatten a rising line. Second, it can make a strong correlation look weaker, or create the appearance of a correlation in a small data set. Because of these effects, the original measurement and context should be checked before the point is removed, and the analysis should report how the conclusion changes if it is included or excluded.",
      marking: [
        "Defines an outlier as a point that does not follow the overall pattern.",
        "Gives at least one possible cause: genuine extreme, different population or measurement error.",
        "Explains that the outlier can pull the line and change its gradient or intercept.",
        "Explains that it can weaken, strengthen or create an apparent correlation.",
        "States that the point should be checked before removal and the effect on the conclusion reported.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "A correlation coefficient of −0.9 is found between two variables. Describe the direction and strength of the correlation.",
      modelAnswer: "strong negative correlation",
      marking: [
        "Recognises the negative sign as a falling relationship.",
        "Recognises that 0.9 is close to −1, so the negative correlation is strong.",
      ],
      check: {
        accepted: ["strong negative correlation", "strong negative", "negative and strong"],
      },
    },
    {
      id: "a6",
      kind: "structured",
      prompt:
        "A line of best fit has equation y = 4x + 12. Answer both parts. Each part is worth 2 marks: one for the method you show and one for the final answer.",
      modelAnswer:
        "At x = 3, substitute into the equation: y = 4 × 3 + 12 = 12 + 12 = 24. When the predicted value is 40, solve 40 = 4x + 12. Subtract 12 from both sides: 28 = 4x. Divide by 4: x = 7. The first answer is a prediction from the line; the second reverses the equation to find the input that would give a predicted value of 40.",
      marking: [
        "Part (a) method: substitutes x = 3 into y = 4x + 12, showing 4 × 3 + 12.",
        "Part (a) answer: 24.",
        "Part (b) method: rearranges 40 = 4x + 12 to 28 = 4x, or divides 28 by 4.",
        "Part (b) answer: 7.",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Use the equation to predict y when x = 3.",
            marks: 2,
            answer: 24,
            response: "number",
            method: {
              id: "a:M1",
              marks: 1,
              prompt: "Show the substitution into y = 4x + 12.",
              accept: [
                "4 × 3 + 12",
                "4*3+12",
                "4(3)+12",
                "y = 4 × 3 + 12",
                "y=4*3+12",
                "y=4(3)+12",
              ],
              label: "substituting x = 3 into y = 4x + 12",
            },
            explanation:
              "Substitute 3 for x: 4 × 3 = 12, then add the intercept 12, giving 24. The intercept is the value of y when x is zero, so the line rises from 12 to 24 over three steps of 4.",
          },
          {
            id: "b",
            prompt: "The line predicts y = 40. Work out the value of x that gives this prediction.",
            marks: 2,
            answer: 7,
            response: "number",
            method: {
              id: "b:M1",
              marks: 1,
              prompt: "Show how you rearrange the equation.",
              accept: [
                "40 = 4x + 12",
                "40=4x+12",
                "40 - 12 = 4x",
                "40-12=4x",
                "(40 - 12) / 4",
                "(40-12)/4",
                "28 / 4",
                "28/4",
              ],
              label: "rearranging 40 = 4x + 12 and dividing 28 by 4",
            },
            explanation:
              "Set the predicted value equal to the expression: 40 = 4x + 12. Subtract the intercept 12 to leave 28 = 4x, then divide both sides by the gradient 4 to get x = 7. Check by substituting back: 4 × 7 + 12 = 40.",
          },
        ],
      },
    },
    {
      id: "a7",
      kind: "structured",
      prompt:
        "A café models hot-drink sales against outdoor temperature. Its line of best fit is y = −3x + 40, where x is temperature in °C and y is sales in cups. Give the line on the grid. Read a prediction from your line.",
      modelAnswer:
        "The line y = −3x + 40 passes through (0, 40) and (10, 10), so those two points define the required line. At x = 4, the line gives y = −3 × 4 + 40 = 28, so the predicted sales are about 28 cups. The reading is taken from the learner's own line: a consistent follow-through earns the read-off mark even when the plotted line is slightly wrong.",
      marking: [
        "Plots a line with the correct gradient −3, within the allowed tolerance.",
        "Plots a line with the correct intercept 40, within the allowed tolerance.",
        "Reads a value at x = 4 that is consistent with the learner's own line, within the stated tolerance.",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Give two points on the line y = −3x + 40.",
            marks: 2,
            response: "graph",
            graph: {
              xMin: 0,
              xMax: 10,
              yMin: 0,
              yMax: 50,
              m: -3,
              c: 40,
              tolerance: { m: 0.5, c: 2 },
            },
            explanation:
              "Every point on the line satisfies y = −3x + 40. At x = 0 the value is 40, and at x = 10 the value is 10. Two points are enough because a straight line is fixed by two points; the marker compares the line they define with the required gradient and intercept rather than demanding one particular pair.",
          },
          {
            id: "b",
            prompt: "Use your line to predict sales when the temperature is 4 °C.",
            marks: 1,
            response: "readoff",
            readOff: { from: "a", at: 4, tolerance: 1.5 },
            explanation:
              "At x = 4, the required line gives y = 28. The read-off is marked against the learner's own line, so a learner whose line is slightly high or low still earns the mark when their reading is consistent with the line they drew. This is follow-through, and it separates reading a graph from reproducing a remembered answer.",
          },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A school finds that students who eat breakfast score higher on a test. The correlation is positive and moderate. A governor concludes that the school should provide breakfast to raise scores. Evaluate the conclusion. Propose one common-cause explanation, one reverse-causation explanation and one way to gather stronger evidence.",
      whyItTransfers:
        "The learner must apply the correlation/causation distinction to a new context, generate competing explanations rather than only rejecting the causal claim, and propose a design that could distinguish them. The task also tests whether the learner can keep the observed association while rejecting an unsupported mechanism.",
      answer:
        "The positive, moderate correlation means breakfast eating and test scores tend to rise together, but it does not establish that breakfast causes the higher scores. A common-cause explanation is that families with more stable routines or higher income provide both breakfast and additional academic support. A reverse-causation explanation is less direct but possible if students who feel well or are already engaged with school are more likely to eat breakfast; the causal direction is not settled by the correlation. Stronger evidence would come from a controlled comparison, such as a randomised or carefully matched trial in which breakfast provision is changed while other factors are held as constant as possible, with scores measured before and after. The school should not claim that providing breakfast will raise scores on the basis of this correlation alone.",
      marking: [
        "Accepts the positive, moderate association but rejects the causal conclusion.",
        "Gives a plausible common cause, such as family routine, income or prior attainment.",
        "Gives a plausible reverse-causation or selection explanation and explains it.",
        "Proposes a controlled or matched comparison rather than another observational correlation.",
        "States what would be measured and what would be held constant.",
        "Concludes that the governor's policy claim is not supported by the correlation alone.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "A line passes through (2, 10) and (6, 30). Find its gradient.",
      answer:
        "(30 − 10) ÷ (6 − 2) = 20 ÷ 4 = 5. The line rises 5 units for every 1 unit across.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Using y = 3x + 2, find y when x = 5.",
      answer:
        "y = 3 × 5 + 2 = 15 + 2 = 17. This is a model prediction, not a measurement.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "What is the difference between correlation and causation?",
      answer:
        "Correlation means two variables move together; causation means one produces a change in the other. A correlation can be explained by a common cause, reverse causation or chance, so it does not by itself establish causation.",
      when: "week-later",
    },
    {
      id: "x4",
      prompt:
        "Why is interpolation usually more reliable than extrapolation?",
      answer:
        "Interpolation predicts inside the observed data range, where the line is supported by nearby points. Extrapolation predicts outside that range, where the pattern may change and there is no direct evidence that the line continues.",
      when: "month-later",
    },
    {
      id: "x5",
      prompt:
        "What effect can an outlier have on a line of best fit?",
      answer:
        "An outlier can pull the line toward itself, changing the gradient and intercept, and it can weaken or create the appearance of a correlation. It should be checked before being removed.",
      when: "month-later",
    },
  ],

  summary: [
    "A scatter graph plots one point per individual, with one measured variable on each axis.",
    "Positive correlation: both variables tend to rise together. Negative: one tends to fall as the other rises. None: no clear pattern.",
    "Strength is how closely the points follow the pattern; it is separate from direction.",
    "A line of best fit goes through the middle of the cloud and need not pass through any data point.",
    "From two points on the line, gradient = change in y ÷ change in x, then solve for the intercept.",
    "Interpolation is inside the observed range; extrapolation is outside it and depends on the pattern continuing.",
    "An outlier can pull the line and change the correlation; check it before deciding what to do.",
    "Correlation is not causation: a common cause, reverse causation or chance can produce an association.",
    "Only a controlled comparison or a credible mechanism supports a causal claim; the scatter graph suggests, it does not prove.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "The data are given as a table of paired values in the caption and prose, not only as points. The correlation is described in words — rising, falling, tight or loose — and every prediction is written as an equation and a sentence.",
    },
    {
      need: "dyslexia",
      alternative:
        "Axes, gradient and intercept are named in words before symbols. The line calculation is set out as one operation per line, and the correlation/causation distinction is kept in a two-column contrast rather than a long paragraph.",
    },
    {
      need: "cognitive",
      alternative:
        "The lesson uses one reading routine: direction, strength, line, prediction range, cause. Each worked example repeats the same five questions, so the learner is not asked to invent a new procedure for each graph.",
    },
    {
      need: "colour-vision",
      alternative:
        "The trend is described by the positions of the points and by the words positive, negative and none, not by colour. The line of best fit is identified by its equation and label.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed; no points need to be dragged or plotted. The data table and equations provide a complete route without manipulating a graph.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Written for OpenMind.",
      reproduction: "none",
      note:
        "All teaching prose, data sets, examples, practice, assessment and the breakfast transfer task are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for scatter graphs, lines of best fit and correlation.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-12",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
