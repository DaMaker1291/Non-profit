import type { AuthoredLesson } from "../../lesson-contract";

// A CHART IS AN ARGUMENT, AND ITS SCALE IS PART OF THE ARGUMENT.
//
// The reported failure is not "cannot read a bar". It is that a picture is
// trusted as a neutral copy of the numbers: the taller bar is assumed to mean
// more without asking from what baseline, a pie is read as counts rather than
// shares, and a line is drawn through categories that have no order. This
// lesson makes three questions precede every reading — what is the total, what
// does each axis do, and what is missing — and makes the pie angle arithmetic
// rather than a guess.
export const MATHS_DATA_CHARTS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "data-charts",
  version: "1.1.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, statistics: bar charts, line graphs, pie charts and scatter graphs; choosing, constructing and criticising a representation",
    level: "Key Stage 3 to GCSE Foundation",
    note:
      "Scope cited against the published GCSE mathematics subject content and the National Curriculum for statistics. No specification, textbook or commercial lesson text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Choose a chart from the type of data and the question being asked, and explain why the alternatives are weaker.",
      evidence:
        "For unordered categories the learner chooses a bar chart, for change over time a line graph, for shares of one whole a pie chart, and for two measured variables a scatter graph, giving a reason for each choice rather than naming a favourite.",
    },
    {
      statement:
        "Read a chart honestly by finding its total, its scale and its baseline, and explain how a truncated axis changes the comparison the picture makes.",
      evidence:
        "Given bars of 32 and 36 on axes starting at 0 and at 30, the learner says the true rise is 4 (12.5%) while the truncated chart draws heights of 2 and 6, and that the labels are true even when the visual ratio is not.",
    },
    {
      statement:
        "Construct a bar chart and a pie chart from a frequency table, calculate each pie angle, and state what the chart does not show.",
      evidence:
        "For 60 learners travelling by walk, bus, car and cycle the learner obtains 90°, 144°, 72° and 54°, checks the angles sum to 360°, and explains that the pie shows each share but not the total of 60 or the count in each category.",
    },
  ],

  priorKnowledge: {
    // The genome declares `averages` as the prerequisite. A chart is a summary,
    // and the two checks are the summary arithmetic this lesson uses: a mean
    // from a list, and a total rebuilt from a mean.
    conceptIds: ["averages"],
    check: [
      {
        id: "d1",
        question: "Find the mean of 4, 6, 8 and 10.",
        answer:
          "7. The total is 28 and there are four values, so the mean is 28 ÷ 4 = 7. A chart summarises a data set the same way: one mark stands for many values.",
        targets: ["averages"],
      },
      {
        id: "d2",
        question: "The mean of five values is 12. What is their total?",
        answer:
          "60, because 5 × 12 = 60. Rebuilding a total from a summary is the move a pie chart needs when the counts have to be turned into shares of the whole.",
        targets: ["averages"],
      },
    ],
  },

  introduction: {
    hook:
      "A local paper reports that cycling to a school has 'tripled'. The chart shows two bars, 32 last year and 36 this year. The vertical axis starts at 30, not 0. The bars are 2 and 6 units tall. So the second looks three times the first. The numbers rose by 4, which is 12.5%. Every label is true. The picture still tells a story the data do not support.",
    why:
      "A chart is not a photograph of a data set. It is an argument about which comparison matters. The chart type decides what is easy to see. Bars compare groups. A line shows change over a sequence. A pie shows each part's share of one whole. A scatter shows whether two amounts move together. The scale decides how big a gap looks. The total decides what a share means. Read a chart with three questions. What is the total? What does the axis do? What is missing? Those three also check a chart you make.",
  },

  explanation: [
    {
      heading: "The question decides the chart",
      paragraphs: [
        "A bar chart compares counts across groups. Its bars are separate because the groups are separate. Football, netball and swimming have no order. The gap between the bars is information. A line graph is different. It needs an ordered horizontal axis, usually time. The line between two points claims that values in between mean something. Favourite colours have no in-between. A line through them invents a trend the data never had.",
        "A pie chart shows parts of one whole. Every group is a share of the same total. The angles add to 360°. A scatter graph shows two measured amounts on one person. Height and shoe size are an example. It can show a link with no group involved. Choosing a chart is part of answering the question. A pie with twelve thin slices cannot be read. A bar chart with forty bars is a wall. A line through unordered groups is a false claim. The chart should make the question easy to answer.",
      ],
    },
    {
      heading: "A scale is part of the argument",
      paragraphs: [
        "In a bar chart the bar length carries the value. So the baseline is part of the measurement. Start the axis at 0. Then 36 out of a full 40 is 90%, and 32 is 80%. Those are the real numbers. Start at 30 instead. The same two values become bars of 6 and 2. Now the second looks three times the first. The labels are still correct. The lengths are not in proportion, so the picture is false. A truncated (cut) bar chart lies with its lengths.",
        "A line graph shows value by vertical position. A cut vertical axis makes a change look steeper because the same rise is drawn over a shorter range. The plotted values stay true, but the apparent shape exaggerates the change. That can be fair when the change is small and the axis is clearly labelled. It misleads when the picture is the whole story. Space the intervals equally on both axes. A gap of 10 must look the same everywhere. Name both axes and give their units. A number with no unit cannot be checked.",
      ],
    },
    {
      heading: "Pie charts encode shares, not counts",
      paragraphs: [
        "A pie chart turns each group's share into an angle. The whole circle is 360°. A group with a quarter of the total gets a quarter of 360°. That is 90°. Take 60 learners: walk 15, bus 24, car 12, cycle 9. The shares are 25%, 40%, 20% and 15%. The angles are 90°, 144°, 72° and 54°. The four angles must add to 360°. If they do not, a count or a division is wrong. The bus sector is the largest at 144°, which is 40% of the learners.",
        "An angle is a share. It cannot give a count without the total. Half of 40 is 20. A quarter of 200 is 50. The second slice is smaller and the count is larger. Compare angles only within one chart. Across two charts, a bigger angle does not mean more people. A pie also hides the total. The circle is always 100%, however many people answered. So print the total and the counts beside the chart.",
      ],
    },
    {
      heading: "Reading critically: total, scale, missing",
      paragraphs: [
        "Three questions catch most misleading charts. What is the total? A percentage with no base cannot be read. Two charts with different totals cannot be compared by angle. What does each axis do? Check where the vertical axis starts. Check that the intervals are equal. Check that both axes have units. What is missing? Non-responses, merged groups or a change in what was counted can matter most. A source that stopped at a handy year is a silent claim. A chart can be right in every number and still mislead.",
        "The defence is arithmetic, not suspicion. Read the values. Recompute a share or a difference. Compare your number with what the picture claims. In a scatter graph, a pattern is not a cause. Two amounts can rise together because a third drives both. The next concept, correlation, teaches that difference. When you make a chart, state the total, the scale and the units. Start bars at zero. Then a reader can check the argument instead of trusting the shape.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "The bar chart shows each count as a bar height: football 12, netball 8, swimming 5, athletics 3. All bars start at zero, so heights match counts; the total is 28.",
      notation:
        "football 12 · netball 8 · swimming 5 · athletics 3 · total 28 · scale 0 to 12, step 2",
      caption:
        "The tallest bar is football at 12. The shortest is athletics at 3. That is a ratio of four to one, and the zero baseline keeps it. An axis starting at 10 would put the athletics bar below the line. 3 - 10 = -7 cannot be drawn as a bar. So a bar chart's baseline cannot sit above its smallest value.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "The pie chart shows each share of the 60 learners as an angle out of 360°: walk 90°, bus 144°, car 72°, cycle 54°. The angles add to 360°, and 24 bus users are 40%.",
      notation:
        "travel to school, 60 learners: walk 15, bus 24, car 12, cycle 9   ·   angles 90°, 144°, 72°, 54°   ·   sum 360°   ·   bus = 40%",
      caption:
        "The bus sector is the largest at 144°. That is 40% of the 60 learners, which is 24 people. The pie shows the share and hides the total. The same angles would fit 6 learners or 600.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "The chart shows cycling rising from 32 to 36, a true change of +4 or 12.5%. On an axis from 30 to 40 the bar heights are 2 and 6, which looks three times taller.",
      notation:
        "cycling 32 → 36   ·   true change +4 = 12.5%   ·   axis 0–40: heights 80% and 90%   ·   axis 30–40: heights 2 and 6 = 3×",
      caption:
        "On a zero baseline the rise is one tenth of a full bar. So it looks small, which is honest. Start the axis at 30 and the rise looks three times as tall. That picture gave the word 'tripled'.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A table records favourite sports. Football 12, netball 8, swimming 5, athletics 3. Build a bar chart and state its scale and total.",
      steps: [
        {
          move: "Add the counts to find the total. 12 + 8 + 5 + 3 = 28 learners were asked.",
          why:
            "The total is the whole the bars are parts of. Without it, a count cannot become a share. Nor can you check that every learner is counted once.",
        },
        {
          move: "Choose a bar chart. The groups have no natural order, and the question compares counts.",
          why:
            "A line would place football, netball and swimming on an ordered scale. They have no such order. A pie would show shares, but the question asks about counts.",
        },
        {
          move: "Set the vertical axis from 0 to 12 with steps of 2. Label it 'number of learners'. Draw each bar to its count.",
          why:
            "A zero baseline keeps bar length in step with the count. A step of 2 fits the largest value of 12. It does not squash the small bars.",
        },
        {
          move: "Check the chart against the table. The football bar is 12 and the athletics bar is 3. The four bars account for all 28 learners.",
          why:
            "The chart must keep every value and the total. A bar at the wrong height is a false number, even beside a correct table.",
        },
      ],
      answer:
        "A bar chart with a 0–12 axis and bars of 12, 8, 5 and 3. The bars are labelled in learners. The total is 28.",
    },
    {
      id: "w2",
      prompt:
        "A survey of 60 learners records how they travel. Walk 15, bus 24, car 12, cycle 9. Draw a pie chart and work out each angle.",
      steps: [
        {
          move: "Check the total. 15 + 24 + 12 + 9 = 60.",
          why:
            "Every share is a fraction of this total. A pie is valid only when the groups fill the whole group once.",
        },
        {
          move: "Turn each count into a share, then into an angle. 15/60 × 360° = 90°. 24/60 × 360° = 144°. 12/60 × 360° = 72°. 9/60 × 360° = 54°.",
          why:
            "The angle is the share of the circle. The same fraction gives both. Multiply by 360° to turn a fraction of the whole into degrees.",
        },
        {
          move: "Check that the angles add to 360°. 90 + 144 + 72 + 54 = 360.",
          why:
            "The four sectors must fill the circle. A total above or below 360° means a count or a division is wrong. The check catches it before you draw.",
        },
        {
          move: "The bus sector is 144°, the largest. It is 40% of the learners, which is 24 people. The pie shows the share but not the 60 or the 24.",
          why:
            "A reader can see that bus is the largest share. They cannot see how many learners were asked. That is why the total belongs in the title or the key.",
        },
      ],
      answer:
        "Angles 90°, 144°, 72° and 54°, and they add to 360°. Bus is the largest share, at 40%, which is 24 learners.",
    },
    {
      id: "w3",
      prompt:
        "A chart shows cycling rising from 32 to 36. Its vertical axis starts at 30. Explain what the picture exaggerates and what the true change is.",
      steps: [
        {
          move: "Find the true change. 36 - 32 = 4. Then 4 ÷ 32 = 0.125, so the rise is 12.5%.",
          why:
            "The percentage compares the change with the starting value. That is the honest size of the change, however the axis is drawn.",
        },
        {
          move: "Read the bar heights the axis draws. With a baseline of 30, the first bar is 32 - 30 = 2. The second is 36 - 30 = 6.",
          why:
            "Bar length carries the value above the baseline. The labels 32 and 36 are true. The lengths a reader compares are 2 and 6.",
        },
        {
          move: "Compare the drawn ratio with the true ratio. 6 ÷ 2 = 3, while 36 ÷ 32 = 1.125. So a 12.5% rise looks like a tripling.",
          why:
            "A reader compares lengths, not printed labels. A cut axis turns a small change into a large-looking one. The headline and the picture then agree, and the data do not.",
        },
        {
          move: "Start the honest chart at 0. The bars are then 32 and 36. The real rise of 4, or 12.5%, looks small. The rise from 2 to 6 is what made the three-times picture.",
          why:
            "A zero baseline keeps the ratio true. Cutting the axis can be fair, but only when the chart says so. The picture then no longer carries the comparison on its own.",
        },
      ],
      answer:
        "The true rise is 4, or 12.5%. The 30-based axis draws bars of 2 and 6, a three-times picture. So the chart exaggerates a small change.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "A bigger slice always means more items, even across two pie charts.",
      whyItFails:
        "A pie angle is a share of that chart's total, not a count. Half of 40 learners is 20. A quarter of 200 is 50. The second slice is smaller and holds more learners. The circle is always 100%, so the total is invisible unless you print it.",
      correction:
        "Use angles to compare shares within one chart. Use counts to compare across charts. Print the total and the counts beside the pie. Work out a count from a share only when you know the total.",
      contrast: {
        wrong: "the bigger slice always means more learners",
        right: "50% of 40 is 20, but 25% of 200 is 50: the smaller share is more learners",
      },
    },
    {
      id: "m2",
      belief:
        "Any data can go on a line graph, because joining the points shows the trend.",
      whyItFails:
        "A line claims the horizontal axis is ordered. It also claims the values between the points mean something. Favourite colours have no in-between. Neither do makes of car or types of pet. A line through them invents a sequence. It also invents a trend the data never had.",
      correction:
        "Use a line only when the horizontal axis is an ordered sequence. Usually that means time. For unordered groups, use a bar chart. Separate bars do not claim a value between them.",
      contrast: {
        wrong: "join favourite colours with a line to show the trend",
        right: "favourite colours are unordered, so they belong on separate bars",
      },
    },
    {
      id: "m3",
      belief:
        "A bar chart may start its axis at 30 rather than 0. The bars still carry true labels, so the picture is fair.",
      whyItFails:
        "A bar's length is the value above the baseline. That length is what a reader compares. Starting at 30 turns 32 and 36 into bars of 2 and 6. A 12.5% rise then looks like a tripling. The labels can be true and the comparison still false.",
      correction:
        "Start a bar chart at zero. If you truly need a cut axis for detail, label it and say so. Then expect the reader to compare the printed values, not the lengths. On a line graph, check the vertical range before you describe a change.",
      contrast: {
        wrong: "the bars are labelled 32 and 36, so the chart is honest",
        right: "the bars are drawn 2 and 6 units tall, which is a three-times picture for a 12.5% rise",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A table lists favourite fruits and how many learners chose each. Which chart would you use, and why is a line graph a poor choice?",
      hint:
        "Ask whether the groups have an order. Fruit names do not sit on a scale. A line claims that the values between two points mean something.",
      answer:
        "A bar chart. The groups have no order and the question compares counts. A line would join unrelated fruits and imply a trend. A pie would fit only if the question asked about shares of one whole.",
      feedback: {
        correct:
          "You chose from the data type and the question. You rejected the line for the right reason, not because it is unusual.",
        incorrect:
          "Use a bar chart. The fruits have no order, so separate bars compare their counts. A line would invent an order and a trend. A pie answers a different question about shares.",
      },
    },
    {
      id: "p2",
      prompt:
        "A pie chart covers 40 learners. 10 walk, 20 take the bus and 10 come by car. Calculate each angle and check the total.",
      hint:
        "Each angle is the group's share of 40, multiplied by 360°. The three angles must add to 360°.",
      answer:
        "Walk 10/40 × 360° = 90°. Bus 20/40 × 360° = 180°. Car 10/40 × 360° = 90°. The angles add to 360°. The bus sector is half the circle, because half the learners take the bus.",
      feedback: {
        correct:
          "You turned each count into a share before multiplying by 360°. The sum check shows the whole circle is accounted for.",
        incorrect:
          "Divide each count by the total 40 first. 10/40 gives 90° and 20/40 gives 180°. The second 10 gives 90°. The angles must add to 360°.",
      },
    },
    {
      id: "p3",
      prompt:
        "A bar chart starts its vertical axis at 50. Two bars are labelled 52 and 58. What is the true difference, and what does the picture exaggerate?",
      hint:
        "Subtract the baseline from each value to find the drawn height. Then compare the ratio of the heights with the ratio of the values.",
      answer:
        "The true difference is 58 - 52 = 6, which is 6/52 ≈ 11.5%. The drawn heights are 2 and 8, a ratio of 4. So an 11.5% difference looks fourfold.",
      feedback: {
        correct:
          "You separated the printed values from the drawn lengths. That is exactly where a cut axis does its work.",
        incorrect:
          "The values differ by 6, about 11.5%. Starting at 50 draws heights of 2 and 8, a four-times picture. The drawn difference is far bigger than the real one.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "A survey of 200 learners records how they travel: bus 80, walk 50, car 40, cycle 30. Calculate the pie angles. Explain what the pie does not show. Explain why a bar chart of this data should start at zero.",
      modelAnswer:
        "The total is 200. The angles are 80/200 × 360° = 144°, 50/200 × 360° = 90°, 40/200 × 360° = 72° and 30/200 × 360° = 54°, which sum to 360°. The pie shows each share of the 200, but it does not show the total or the counts: the largest sector means the largest share, not automatically the largest number unless the total is known and printed. A bar chart of the counts must start at zero because the bar's length encodes the count; starting at 60 would draw the 80 and 50 bars as 20 and -10, which is impossible, and would make the differences look far larger than they are. The zero baseline keeps the bars proportional to the counts, so the comparison the chart invites is the comparison the data support.",
      marking: [
        "Uses the total 200 and obtains the four angles 144°, 90°, 72° and 54°.",
        "Checks that the angles sum to 360°.",
        "Explains that the pie shows shares, not counts, and that the total is not visible in the circle.",
        "Explains that bar length encodes the count, so a non-zero baseline distorts the comparison, and gives the concrete effect of starting at 60.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "A pie chart shows that 25% of learners walk. The total is 80 learners. How many walk?",
      modelAnswer: "20",
      marking: [
        "Converts the share to a fraction or decimal: 25% = 0.25.",
        "Multiplies by the total: 0.25 × 80 = 20 learners.",
      ],
      check: { accepted: ["20", "20 learners", "20 pupils"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "A bar chart's vertical axis starts at 100. Two bars are labelled 108 and 116. What is the true difference between the values?",
      modelAnswer: "8",
      marking: [
        "Subtracts the two printed values rather than the drawn heights: 116 - 108.",
        "Obtains 8, noting that the drawn heights are 16 and 8 if the baseline is 100.",
      ],
      check: { accepted: ["8"] },
    },
    {
      id: "a4",
      kind: "structured",
      prompt:
        "A survey of 40 learners records how they travel: 10 walk, 20 take the bus and 10 come by car. Complete the table of pie-chart angles.",
      modelAnswer:
        "Each count is divided by the total 40 before multiplying by 360°: walking 10/40 × 360° = 90°, bus 20/40 × 360° = 180° and car 10/40 × 360° = 90°. The three angles add to 360°, which checks that the whole circle has been used.",
      marking: [
        "Walking: 10/40 × 360° = 90°.",
        "Bus: 20/40 × 360° = 180°.",
        "Car: 10/40 × 360° = 90°.",
        "States that the three angles must total 360°, the whole circle.",
      ],
      structured: {
        parts: [
          {
            id: "a",
            prompt: "Complete the angle for each category. Each cell is worth one mark.",
            marks: 3,
            answer: 0,
            response: "table",
            table: {
              columns: ["Walk", "Bus", "Car"],
              rows: [
                { label: "Learners", cells: [{ given: "10" }, { given: "20" }, { given: "10" }] },
                {
                  label: "Angle (°)",
                  cells: [
                    { answer: 90, accepted: ["90", "90°"], tolerance: { abs: 0 } },
                    { answer: 180, accepted: ["180", "180°"], tolerance: { abs: 0 } },
                    { answer: 90, accepted: ["90", "90°"], tolerance: { abs: 0 } },
                  ],
                },
              ],
            },
            explanation:
              "A pie angle is the category's share of the total multiplied by 360°. Walking is 10 of 40, so 10/40 × 360° = 90°; the bus is 20 of 40, so it takes half the circle, 180°; the car is another 10 of 40, so 90°. The three angles add to 360°, which is the check that no learner has been counted twice or left out.",
          },
          {
            id: "b",
            prompt: "Add your three angles. What must the total be?",
            marks: 1,
            answer: 360,
            accepted: ["360", "360°"],
            explanation:
              "The three categories account for every learner, so their sectors account for the whole circle. A whole turn is 360°, so 90° + 180° + 90° must equal 360°. If the total is not 360°, a learner has been omitted from the table, counted twice, or an angle has been calculated from the wrong total.",
          },
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Two schools report their cycling. School A has 400 pupils and 40 cycle; School B has 250 pupils and 30 cycle. A headline says 'More cyclists at School B'. A second says 'Cycling is more common at School B'. Calculate the counts and the shares. Say which chart supports each headline. Then explain which claim is true, and what would reverse the second claim.",
      whyItTransfers:
        "The lesson reads one chart and computes one set of pie angles. Here the learner must compare two data sets with different totals, keep the count and the share apart, decide which representation supports which sentence, and then work out what would change the answer. The arithmetic is familiar; the separation of count from share, and the fact that a total can reverse a claim, are new.",
      answer:
        "School A: 40 out of 400 is 40/400 = 10%. School B: 30 out of 250 is 30/250 = 12%. School B has the higher share, but School A has more cyclists in total (40 against 30). A bar chart of the counts supports 'more cyclists at A', because 40 is taller than 30; the pie charts, or a bar of percentages, support 'cycling is more common at B', because 12% is a larger share than 10%. So the first headline is false and the second is true, but they are answers to different questions: one is about counts, the other about rates. A pie alone cannot show the 40 against 30 without the totals printed. If School B had 500 pupils, 30 cyclists would be 6%, below School A's 10%, so the second headline would reverse while the counts stayed the same — the total is doing the work.",
      marking: [
        "Calculates both shares: 40/400 = 10% and 30/250 = 12%.",
        "States both counts, 40 and 30, and separates the count comparison from the share comparison.",
        "Matches each headline to the representation that supports it: a count bar chart for the first, a pie or percentage chart for the second.",
        "Explains that a larger total with the same count lowers the share, so changing School B's total to 500 would reverse the second claim.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Which chart would you use for the temperature on each day of a week, and why?",
      answer:
        "A line graph, because the days are an ordered sequence and the line shows how the value changes from one day to the next; a bar chart would compare days but hide the trend.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "A pie chart has a sector of 90°. What share of the whole is it, and what fraction?",
      answer: "90/360 = 0.25, so 25%, which is one quarter of the whole.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why should the vertical axis of a bar chart start at zero?",
      answer:
        "Because the bar's length encodes the value. A non-zero baseline makes the lengths no longer proportional to the values, so equal differences look unequal and a small change can look like a large one.",
      when: "month-later",
    },
  ],

  summary: [
    "The question chooses the chart: bars for unordered categories, a line for an ordered sequence, a pie for parts of one whole, a scatter for two measured variables.",
    "A bar's length encodes its value, so bars start at zero; truncating the axis can make a 12.5% rise look like a tripling even when every label is true.",
    "A pie angle is share × 360°, the angles must sum to 360°, and the chart shows shares rather than counts or the total.",
    "Read a chart by asking what the total is, what each axis does, and what is missing before believing the shape.",
    "Two charts with different totals cannot be compared by angle: recompute the counts, because a smaller share of a larger total can be more items.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every chart is also given as a table or a list of values in the text, and each angle is written as a share and a number of degrees, so no answer depends on seeing the drawing.",
    },
    {
      need: "low-vision",
      alternative:
        "Values and angles are set in the reading text at the learner's chosen size, and the lesson never relies on a small label inside a chart; the same numbers are in the paragraph beside it.",
    },
    {
      need: "dyslexia",
      alternative:
        "The reading routine is three short questions — total, scale, missing — and each calculation is written as one operation per line so a reader can follow it without holding a whole table in mind.",
    },
    {
      need: "colour-vision",
      alternative:
        "Categories are named in words and ordered by their labels, never distinguished by colour alone; a pie sector is identified by its category name and angle, not by a colour key.",
    },
    {
      need: "motor",
      alternative:
        "All practice and assessment answers are typed. No dragging bars, drawing sectors or interacting with a chart is required to demonstrate the method.",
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
        "All explanations, examples, practice, assessments and the two-school cycling transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for statistics.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-09",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
