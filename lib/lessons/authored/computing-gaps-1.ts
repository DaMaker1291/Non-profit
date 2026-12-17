import { defineGapLesson } from "./_gap-lesson";

// COMPUTING GAP BATCH 1 — representation, ordering and growth.
//
// Each lesson contains runnable code, a state trace and a test because the
// Computing framework refuses a lesson that only names vocabulary. The code
// assessments are browser-side: they observe printed output, not a learner's
// explanation, so the marking criteria still carry the reasoning.

export const COMPUTING_AI_BASICS = defineGapLesson({
  conceptId: "ai-basics",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, artificial intelligence and machine learning",
    level: "Key Stage 4",
    note:
      "Scope cites the published computing subject content for algorithms, data and the social and ethical consequences of technology. All examples and code are original.",
  },
  objectives: [
    {
      statement:
        "Distinguish a rule-based program from a model that learns a rule from labelled examples, and name the evidence that shows which one is operating.",
      evidence:
        "Given a spam filter, the learner identifies whether its decisions come from hand-written conditions or from weights fitted to examples, and points to the training data or rule list that supports the answer.",
    },
    {
      statement:
        "Explain training data, features and labels, and why performance on the training examples is not evidence of performance on new examples.",
      evidence:
        "The learner describes a train/test split and explains that a model can memorise its training set while failing on an unseen email.",
    },
    {
      statement:
        "Identify a false positive and a false negative in a deployed classifier and explain how the cost of each depends on the situation.",
      evidence:
        "For a medical screening model, the learner says a false negative is more dangerous than a false positive and justifies that judgement by the consequence, not by the overall accuracy.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["complexity", "statistics-data"],
    check: [
      {
        id: "d1",
        question: "What does a loop with a nested loop inside it usually cost as the input grows?",
        answer:
          "The inner work happens for every outer step, so the number of operations grows with the square of the input size — O(n²) for a simple pair of loops.",
        targets: ["complexity"],
      },
      {
        id: "d2",
        question: "Why can an average hide an important difference between two data sets?",
        answer:
          "Two sets can share the same mean while having very different spreads or clusters; the mean compresses the distribution into one number and can be pulled by an outlier.",
        targets: ["statistics-data"],
      },
    ],
  },
  introduction: {
    hook:
      "A spam filter labels one hundred emails. Ninety get the right label. Then a hospital reminder lands in spam. A fake invoice reaches the inbox. The overall score looks excellent. The two mistakes are the ones a person notices. The question is not whether the filter is intelligent. It is what examples the filter learned from. It is also which mistake its threshold makes more likely.",
    why:
      "Machine learning is often described as a mysterious box. The useful idea is modest. A person writes every rule by hand. Or a program fits a rule to many labelled examples. That changes the engineering problem. The hard part moves from imagining every case to collecting good examples and measuring errors. It also moves to the question of which error matters more.",
  },
  explanation: [
    {
      heading: "Rules and examples are two different programs",
      paragraphs: [
        "Some programs follow rules that a person typed in. A programmer writes each condition, then tests it with sample messages. A message with three links and a prize claim can be marked as junk. The code follows that rule. The rule sits in the file, in plain sight, and anyone can read it. A different approach starts with answers instead of rules. Thousands of messages arrive already tagged as junk or genuine. The computer adjusts its own numbers until its guesses fit those tags. This is machine learning, and the fitted rule is called a model.",
        "The two approaches can give the same answer on the same email. The answer alone does not show which system produced it. Look instead at how the system gets better. A rule-based filter improves when someone edits its written condition. A trained model improves when it sees more or better labelled examples. The boundary it learns is not written out in words anywhere. Someone still makes the main choices, such as what data to collect. They also set the goal the model is asked to reach. Responsibility stays with people, because a model assumes only what its data shows.",
        "A few familiar systems fit this picture. An expert system stores rules that a human expert supplies. A decision tree splits data by a series of yes or no questions. A neural network is a model that combines many small weighted sums. A large language model predicts the next part of a sentence. It learns this from huge amounts of text. That prediction is not understanding, however fluent it sounds. Both kinds count as artificial intelligence when they seem to think.",
      ],
    },
    {
      heading: "Training is practice; testing is the exam",
      paragraphs: [
        "During training, a model learns from a large set of examples. To judge it fairly, we then show it fresh examples it has never seen. This split matters. A model can score very high on its training data. It can still fail on new cases. That gap is called overfitting, and it means the model learned specific examples by heart. A model that is too simple fails on both sets instead, which is underfitting. The test set is the honest measure, not the training score.",
        "Each example is described by features, which are the facts the model may use. For an email these might be the number of links. The sender domain and the message length are features too. The answer attached to each example is called its label. It is spam or not spam, for example. A feature that exists only when the label is known causes leakage. The model can then score well during testing for a false reason. Good practice asks whether the test examples were gathered the same way as real traffic.",
      ],
    },
    {
      heading: "A model inherits the priorities in its data",
      paragraphs: [
        "Training data can miss or misjudge a group of people. The model then has little evidence about them and makes more mistakes there. A model trained mostly on messages from one country will misread another language. This is bias, and it comes from the data, not from malice. The program has no rule that says be fair. Fairness has to be decided, measured and checked against the errors for each group. A model also assumes the future resembles its training examples.",
        "Every classifier has a threshold that turns its score into a decision. Move the threshold down and the filter catches more spam. It also blocks more genuine mail, which are false positives. Move the threshold up and the filter misses more spam, which are false negatives. In medical screening these two errors are not equal. A missed illness delays help, while a false alarm causes worry and extra tests. One accuracy figure hides that trade-off. A confusion matrix shows both mistakes side by side. The setting decides which one hurts more.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "classify is the rule function; links is a link count number; subject is the subject text; email is each message; emails is the message list. The program returns spam when links > 2 and subject contains prize, else ham.",
      notation:
        "def classify(links, subject):\n    if links > 2 and \"prize\" in subject.lower():\n        return \"spam\"\n    return \"ham\"\n\nfor email in emails:\n    print(email[\"id\"], classify(email[\"links\"], email[\"subject\"]))",
      caption:
        "The function is the whole rule. If a good newsletter is marked spam, a person edits the condition; nothing is learned from examples.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "links, prize and known_sender are input numbers or flags; score is their weighted total number; threshold is the cut-off number; label is the output word. The trace shows score 1.7 above threshold 1.0, so label is spam.",
      notation:
        "links = 3        -> weight 0.4 × 3 = 1.2\nprize = True     -> weight 0.5 × 1 = 0.5\nknown_sender = 0 -> weight -0.3 × 0 = 0.0\nscore = 1.7; threshold = 1.0; label = spam",
      caption:
        "score is a number compared with the chosen threshold 1.0. Changing threshold changes which messages become spam, and a person chooses it.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "links, prize and known_sender are input numbers; score is the weighted total number; threshold is the cut-off number; label is the function returning spam or ham; learned_score is the function returning score. The tests check four new messages.",
      notation:
        "def learned_score(links, prize, known_sender):\n    return 0.4 * links + 0.5 * prize - 0.3 * known_sender\n\ndef label(score, threshold=1.0):\n    return \"spam\" if score >= threshold else \"ham\"\n\nassert label(learned_score(0, False, False)) == \"ham\"\nassert label(learned_score(4, True, False)) == \"spam\"\nassert label(learned_score(1, True, True)) == \"ham\"\nassert label(learned_score(3, False, False)) == \"spam\"\n# The last case is the hard one: three links score above the threshold even without the prize word.",
      caption:
        "Each label comes from comparing the weighted score with threshold 1.0. The four tests use new messages, not training examples; one genuine message with three links is still marked spam.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A school writes a rule: a message is urgent when it contains “today” and comes from a teacher. Classify “Music rehearsal today” from a teacher and “Trip forms today” from the office.",
      steps: [
        {
          move: "Check the sender condition first. The music message comes from a teacher. The office message does not.",
          why:
            "The rule uses and, so both conditions must hold. Checking one at a time keeps a failure visible. Collapsing the rule into a guess hides it.",
        },
        {
          move: "Check the word condition for the music message. It contains today, so both parts are true. The label is urgent.",
          why:
            "The message satisfies the complete conjunction. The conditions justify the label. A reader's feeling that the message matters does not.",
        },
        {
          move: "The office message contains today but fails the sender condition. Under this rule it is not urgent.",
          why:
            "One false part makes an and false. The example also shows a limit. A genuinely urgent office message is missed.",
        },
      ],
      answer: "The music message is urgent; the office message is not urgent under this rule.",
    },
    {
      id: "w2",
      prompt:
        "Four labelled examples have scores 0.2, 0.4, 0.6 and 0.8, with labels ham, ham, spam, spam. Choose a threshold between the two groups and classify a new message scoring 0.55.",
      steps: [
        {
          move: "Put the examples in score order. 0.2 is ham, 0.4 is ham, 0.6 is spam, 0.8 is spam.",
          why:
            "A threshold can separate the classes only if the order agrees with the labels. Sorting shows any overlap before a number is chosen.",
        },
        {
          move: "Place the threshold at 0.5. It sits halfway between the highest ham and the lowest spam.",
          why:
            "Any value between 0.4 and 0.6 would separate these four examples. The midpoint is a decision about this sample, not a discovered truth.",
        },
        {
          move: "The new score is 0.55. It is above 0.5, so the model predicts spam.",
          why:
            "The threshold turns a continuous score into a label. A score near the boundary is where a small weight change flips the answer.",
        },
      ],
      answer: "A threshold of 0.5 classifies the new score 0.55 as spam.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "A machine-learning model understands the task in the way a person does.",
      whyItFails:
        "The model has learned statistical links between features and labels. It has no model of meaning, purpose or consequence. It can reproduce a pattern and still be fooled by a small change. A person would notice that change at once.",
      correction:
        "Describe what the system does. It computes a score from features and compares it with a threshold. Then ask whether that score is a good proxy for the outcome we care about.",
      contrast: {
        wrong: "The filter knows that this invoice is fake.",
        right: "The filter has learned that invoices with these features were labelled fake in its training data.",
      },
    },
    {
      id: "m2",
      belief: "Collecting more data always makes a model better.",
      whyItFails:
        "More of the same biased data adds volume, not coverage. The model becomes more confident about the same narrow pattern. If every new example comes from one school, the failing cases stay unseen. Data quality and coverage matter before quantity.",
      correction:
        "Ask what the new data adds. Which groups, edge cases or error types does it represent? Measure the held-out error on those cases. A larger row count is not progress by itself.",
      contrast: {
        wrong: "We doubled the training set, so the model must be twice as reliable.",
        right: "We added examples from the groups the model was failing, so the held-out error for those groups can now be measured.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A photo app labels every picture of a dog as “pet”. Is that a rule-based program or a learned model? What evidence would you ask for?",
      hint:
        "Look for where the decision boundary lives. Is it a written condition? Or is it weights fitted to labelled photos?",
      answer:
        "The label alone does not decide. Ask whether a developer wrote breed or shape conditions, or whether the app was trained on labelled photos and stores weights. The presence of training data and a held-out evaluation points to a learned model.",
      feedback: {
        correct:
          "You separated the output from the mechanism. You asked for the evidence that would tell them apart.",
        incorrect:
          "A correct-looking label can come from either approach. The evidence is how the rule was made. Was it written by a person or fitted to examples?",
      },
    },
    {
      id: "p2",
      prompt:
        "A model scores 99% on its training set and 62% on new emails. What is the most likely problem, and what would you change first?",
      hint:
        "Compare the two numbers. A large gap between memorised examples and new examples has a name.",
      answer:
        "The model is overfitting. Check for leakage, reduce model complexity, add regularization, and evaluate on a properly held-out set that matches the messages it will meet.",
      feedback: {
        correct:
          "You named the gap as overfitting. You proposed an evaluation and complexity fix, not just more rows.",
        incorrect:
          "The 99% is not the achievement. The 62% is the result that matters. The gap points to memorisation or leakage, so inspect the split first.",
      },
    },
    {
      id: "p3",
      prompt:
        "A screening model misses 8 cancers in 1,000 patients and flags 40 healthy patients for further tests. Which error is a false negative, and why might the threshold be lowered?",
      hint:
        "A false negative is a missed true case. Lowering the threshold makes flagging easier.",
      answer:
        "The 8 missed cancers are false negatives. Lowering the threshold flags more patients, which can catch more cancers but also increases false positives and follow-up tests; the trade-off depends on the harm and capacity of each error.",
      feedback: {
        correct:
          "You named the dangerous error. You also explained the cost on the other side of the trade-off.",
        incorrect:
          "Eight missed cancers are false negatives. Lowering the threshold usually catches more of them. It also flags more healthy people.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "What name is given to the labelled examples a model is fitted to?",
      modelAnswer: "training data",
      marking: [
        "Names the examples used to fit the model.",
        "Distinguishes them from the held-out examples used to evaluate it.",
      ],
      check: { accepted: ["training data", "training set", "the training data"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A model labels a genuine hospital reminder as spam. What kind of error is this: a false positive or a false negative?",
      modelAnswer: "false positive",
      marking: [
        "Recognises that the model predicted the positive class (spam) when the true label was negative.",
        "Uses the direction of the error, not the emotional word “positive”, to decide.",
      ],
      check: { accepted: ["false positive", "false-positive"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "Two spam filters are described. Filter A changes only when a developer edits an if-statement. Filter B changes when its training data changes and stores a set of weights. Identify which is rule-based and which is learned, and name two pieces of evidence you would ask for to confirm Filter B is genuinely learning rather than following a hidden rule.",
      modelAnswer:
        "Filter A is rule-based: its decision boundary is a condition a person wrote. Filter B is presented as learned because the boundary is produced by weights fitted to examples. To confirm this, ask for the training data and labels, the held-out test results, and the stored weights or model parameters. Also ask whether changing the data changes the boundary without a code edit. A system that only looks learned but contains a fixed condition is still rule-based.",
      marking: [
        "Correctly identifies A as rule-based and B as learned.",
        "Names training data/labels or fitted weights as evidence of learning.",
        "Names a held-out evaluation or a data-change experiment, not only the output label.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A screening model misses 8 cancers in 1,000 patients and flags 40 healthy patients for further tests. Identify the false negatives and the false positives, and explain why lowering the threshold is a trade-off rather than a pure improvement.",
      modelAnswer:
        "The 8 missed cancers are false negatives because the model labelled them healthy when disease was present. The 40 healthy patients flagged for tests are false positives. Lowering the threshold makes the model flag more cases, which can catch more cancers (fewer false negatives) but also flags more healthy people (more false positives), increasing anxiety, cost and demand on clinic capacity. The choice depends on the relative harm and available follow-up capacity, not on accuracy alone.",
      marking: [
        "Identifies the 8 missed cancers as false negatives and the 40 flagged healthy patients as false positives.",
        "Explains that lowering the threshold usually reduces false negatives while increasing false positives.",
        "Connects the trade-off to harm or capacity rather than claiming one error is always worse.",
      ],
    },
    {
      id: "a5",
      kind: "code",
      prompt:
        "Complete count_errors(predictions, labels) so it returns a tuple (false_positives, false_negatives). A prediction of spam when the label is ham is a false positive; a prediction of ham when the label is spam is a false negative. Print the counts for predictions [spam, ham, spam] and labels [ham, spam, spam].",
      modelAnswer:
        "Compare each prediction with its label. The first pair is spam/ham, a false positive; the second is ham/spam, a false negative; the third is spam/spam, correct. Return (1, 1), not an overall accuracy.",
      marking: [
        "Counts a predicted spam against a true ham as a false positive.",
        "Counts a predicted ham against a true spam as a false negative.",
        "Returns (1, 1) for the stated lists rather than a single accuracy number.",
      ],
      code: {
        starterCode:
          "def count_errors(predictions, labels):\n    false_positives = 0\n    false_negatives = 0\n    # Count each error type.\n    return false_positives, false_negatives\n\nprint(count_errors([\"spam\", \"ham\", \"spam\"], [\"ham\", \"spam\", \"spam\"]))\n",
        tests: [
          { name: "one false positive and one false negative", expectedStdout: "(1, 1)" },
        ],
      },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A clinic deploys a model that predicts whether a patient needs an urgent appointment. The model is 92% accurate. Explain why accuracy alone is not enough to approve it. Name the two error types. Describe one measurement you would require before deployment.",
      whyItTransfers:
        "The spam example makes threshold errors visible in a low-cost setting. A clinic changes the cost of each error and adds a duty of care, so the learner must carry the confusion-matrix idea into a setting where a false negative can harm a person.",
      answer:
        "Accuracy hides the split between false positives and false negatives. In a clinic, a false negative sends a sick patient home while a false positive uses a scarce appointment. Require the confusion matrix, sensitivity for the urgent class, performance across patient groups, and a stated review threshold; then compare those numbers with the clinic's capacity and the harm of each error.",
      marking: [
        "Names false positives and false negatives and explains that their costs differ.",
        "Requires a measurement beyond overall accuracy, such as sensitivity or group-level error.",
        "Connects the threshold to the clinic's capacity and the harm of a missed case.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is the difference between a feature and a label?",
      answer:
        "A feature is an input measurement the model may use; a label is the correct output supplied during training.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why is a train/test split necessary?",
      answer:
        "It measures whether the learned rule generalises to examples that were not used to fit it; training performance alone can reward memorisation.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Give one reason a model can be biased even when its code is correct.",
      answer:
        "Its training examples or labels can under-represent a group or encode a past decision, so the fitted pattern reproduces that disadvantage.",
      when: "month-later",
    },
  ],
  summary: [
    "A rule-based program encodes conditions a person wrote; a learned model fits weights to labelled examples.",
    "Training data teaches, a held-out test set evaluates, and a large gap between them is overfitting.",
    "Features, labels and the threshold are human choices, and they determine which errors the system makes.",
    "False positives and false negatives have different costs, so accuracy alone cannot decide whether a model is fit to deploy.",
  ],
});

export const COMPUTING_ALGORITHMS_SORT = defineGapLesson({
  conceptId: "algorithms-sort",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, algorithms and sorting",
    level: "Key Stage 4",
    note:
      "Scope cites the published computing subject content for standard algorithms and their complexity. The traces and programs are original.",
  },
  objectives: [
    {
      statement:
        "Trace a bubble sort and a merge sort on a small list, recording the list after each pass or merge.",
      evidence:
        "Given [4, 2, 3, 1], the learner writes the list after the first bubble pass and shows the two sorted halves and merged result for merge sort.",
    },
    {
      statement:
        "Explain why bubble sort is O(n²) while merge sort is O(n log n), using the number of comparisons rather than a stopwatch.",
      evidence:
        "The learner counts the comparisons on a list of size 4 and explains how the counts grow as the list doubles.",
    },
    {
      statement:
        "Choose a sorting algorithm for a stated situation and justify the choice using input size, memory and stability.",
      evidence:
        "The learner chooses merge sort for a million records because the growth is n log n, and explains the extra memory the merge needs.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["algorithms-search"],
    check: [
      {
        id: "d1",
        question: "What does a linear search do, and what is its worst-case number of checks for n items?",
        answer:
          "It checks items one at a time until it finds the target; in the worst case it checks all n items, so the cost grows linearly.",
        targets: ["algorithms-search"],
      },
      {
        id: "d2",
        question: "Why can a binary search discard half the list at each step?",
        answer:
          "Because the list is sorted, the target must lie on one side of the middle item; the other half cannot contain it and can be discarded.",
        targets: ["algorithms-search"],
      },
    ],
  },
  introduction: {
    hook:
      "A teacher has 30 exam papers to put in order. Bubble sort compares neighbours and swaps them until the pile is ordered. Merge sort splits the pile into single papers, then joins the sorted piles. On 30 papers both finish quickly. On three million records one of them returns and the other does not.",
    why:
      "Sorting shows that an algorithm has a cost curve. A program can pass a small test and fail on real data. Bubble sort shows an invariant: a sorted tail that only grows. Merge sort shows divide and conquer, which returns in searching and databases. Compare operation counts, not seconds on one machine.",
  },
  explanation: [
    {
      heading: "Bubble sort moves the largest remaining item to the end",
      paragraphs: [
        "One pass compares each neighbouring pair, from left to right. When the left item is larger, the pair swaps. The largest item then sits at the end, because every swap pushes it right. The next pass can stop one place earlier, because the end is now fixed. The sorted tail holds the largest items. That tail only ever grows. It never moves back into the unsorted region. The loop therefore has a clear stopping point. Trace the list [4, 2, 3, 1] once. The 4 swaps right at every pair it meets. At the end of the pass the list reads [2, 3, 1, 4]. The 4 is finished, and the next pass works on three items.",
        "The simple version always makes n − 1 passes. A better version stops after a pass that makes no swaps. No swaps means every neighbour is already in order. That does not change the worst case, which is a reversed list. It does change the best case to a single pass. Equal items are never swapped, so this sort is stable. A clean pass also proves that the whole list is sorted. A reversed list of n items needs every pass and every pair. That is n − 1 passes. The pairs in each pass fall from n − 1 down to one. Add those counts and the total is n(n − 1) ÷ 2 comparisons.",
      ],
    },
    {
      heading: "Merge sort splits until the pieces are trivial, then merges",
      paragraphs: [
        "Merge sort splits the list in half and sorts each half. One item is already sorted, so the splitting stops there. The merge does the ordering work. The smallest remaining item is always one of the two fronts. So comparing the two fronts is enough to choose it. Merging [1, 3, 5] with [2, 4, 6] starts by comparing the two fronts. The first choice is 1 against 2. Next comes 3 against 2. Then 3 against 4, and then 5 against 4. Finally 5 against 6, and the merge is done. Each comparison adds one item to the result. When one list runs out, the rest of the other list is already in order. Those items are copied across without another comparison.",
        "The splitting has log₂ n levels, because each level halves the problem. Each level merges all n items once. The total is about n log n comparisons. The merge needs a second array for its result. That extra memory is the trade-off. Memory can decide a choice when time is equal. A list of four items shows the shape. The two halves are sorted with about two comparisons, and the merge takes about three. The count is near five, against six for bubble sort on its worst case. The difference is small at this size, and it grows with the input.",
      ],
    },
    {
      heading: "Big-O describes growth, not a stopwatch",
      paragraphs: [
        "Doubling a bubble-sorted input roughly quadruples the comparisons. The nested passes scale as n × n. Doubling a merge-sorted input does not quadruple the work. The n log n count grows by about twice, plus a little. Big-O keeps the fastest-growing term and drops the constants. So bubble sort is O(n²) and merge sort is O(n log n). The class is a shape, not a count. Two programs in the same class can differ by a large constant. That constant comes from memory access, the language and the implementation. It is measured on the target machine, with the real input.",
        "A small input can favour the simpler algorithm. Bubble sort has low overhead and needs no extra memory. It may beat merge sort on ten items in a tight loop. That is not a contradiction, because complexity describes growth. Constants and memory decide where the crossover sits. So ask two questions when a claim calls a program efficient. What is the largest input this system must survive? And which cost binds: time, memory or stability? A million records rule out the quadratic sort. A short list in a chip with no spare memory can still use it.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "bubble_sort is the function returning a sorted list; end is the shrinking last index number; i is each neighbour index number; swapped is a true/false flag. The function repeats passes, swapping neighbours, and stops when swapped stays false.",
      notation:
        "def bubble_sort(values):\n    items = list(values)\n    for end in range(len(items) - 1, 0, -1):\n        swapped = False\n        for i in range(end):\n            if items[i] > items[i + 1]:\n                items[i], items[i + 1] = items[i + 1], items[i]\n                swapped = True\n        if not swapped:\n            break\n    return items\n\nprint(bubble_sort([4, 2, 3, 1]))",
      caption:
        "The outer loop shrinks the unsorted region from the right after each pass, and the inner loop compares neighbours. The swapped flag stops the loop after a clean pass, so a sorted list costs one pass.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "The trace shows the list after each pass of bubble sort, with a bar marking the sorted end. The list [4, 2, 3, 1] takes three passes and six comparisons to become sorted.",
      notation:
        "start:        [4, 2, 3, 1]\npass 1:       [2, 3, 1 | 4]\npass 2:       [2, 1 | 3, 4]\npass 3:       [1 | 2, 3, 4]\ncomparisons:   3 + 2 + 1 = 6",
      caption:
        "Each pass places one more item at the sorted end. Four items need six comparisons in total: three on the first pass, then two, then one.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "bubble_sort is the sorting function; each test gives it a list and checks the returned sorted list. The tests check an empty list, a reversed list, a list with duplicate values, and an already sorted list.",
      notation:
        "assert bubble_sort([]) == []\nassert bubble_sort([3, 2, 1]) == [1, 2, 3]\nassert bubble_sort([2, 2, 1]) == [1, 2, 2]\nassert bubble_sort([1, 2, 3, 4]) == [1, 2, 3, 4]",
      caption:
        "An already sorted list makes one clean pass with no swaps, so the loop stops early. The duplicate case checks that both 2s survive unchanged.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Trace one bubble-sort pass over [4, 2, 3, 1] and state the list at the end of the pass.",
      steps: [
        {
          move: "Compare 4 and 2. The 4 is larger, so swap them, giving [2, 4, 3, 1].",
          why:
            "Bubble sort puts the larger neighbour on the right. The largest value therefore travels toward the end of each pass.",
        },
        {
          move: "Compare 4 and 3 and swap, giving [2, 3, 4, 1]. Then compare 4 and 1 and swap, giving [2, 3, 1, 4].",
          why:
            "The same neighbour rule applies across the pass. The 4 keeps moving right until it reaches the end. One pass is enough to place the maximum.",
        },
        {
          move: "The pass ends at [2, 3, 1, 4]. The 4 is fixed, so the next pass stops before it.",
          why:
            "The sorted tail is the invariant. The next pass only sorts the first three items. The largest item cannot move again.",
        },
      ],
      answer: "[2, 3, 1, 4] after one pass, with 4 fixed at the end.",
    },
    {
      id: "w2",
      prompt: "Merge [1, 3, 5] and [2, 4, 6], showing which front item is chosen at each step.",
      steps: [
        {
          move: "Compare the fronts 1 and 2, and choose 1. Compare 3 and 2, and choose 2. The prefix is [1, 2].",
          why:
            "Each front is the smallest remaining item in its own sorted list. The smaller front is therefore the smallest item overall.",
        },
        {
          move: "Compare 3 and 4 and choose 3. Compare 5 and 4 and choose 4. The prefix is [1, 2, 3, 4].",
          why:
            "The merge never looks deeper than the two fronts. Merging two sorted lists costs one linear pass.",
        },
        {
          move: "Compare 5 and 6 and choose 5, then append the 6. The merged list is [1, 2, 3, 4, 5, 6].",
          why:
            "When one list is used up, the rest of the other is already sorted. It can be copied without more comparisons.",
        },
      ],
      answer: "[1, 2, 3, 4, 5, 6].",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Merge sort is always faster, so bubble sort should never be used.",
      whyItFails:
        "On a tiny list, merge sort pays for splitting, recursion and an extra array. A few neighbour comparisons can cost less. Bubble sort is also easy to verify and needs no extra memory. The right choice depends on input size, memory and stability. It does not depend on a slogan.",
      correction:
        "Compare the growth first, then the constants and memory for your input range. A simple sort is defensible for a handful of items. It is indefensible for a million records.",
      contrast: {
        wrong: "Merge sort is O(n log n), so it wins everywhere.",
        right: "Merge sort wins as n grows, but a small in-place sort can win on a short list with tight memory.",
      },
    },
    {
      id: "m2",
      belief: "Big-O tells you exactly how many seconds an algorithm will take.",
      whyItFails:
        "Big-O drops constant factors and smaller terms. Two O(n log n) programs can differ by a large constant. Memory access, language and implementation decide it. Big-O describes the growth shape as n becomes large. It is not a runtime on one machine.",
      correction:
        "Use Big-O to reject algorithms that cannot scale. Then benchmark the real input sizes and implementations. Report the machine and the input, not only the class.",
      contrast: {
        wrong: "This sort is O(n log n), so it will take 2 seconds.",
        right: "This sort grows as n log n; measure it on the target machine and input size.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "How many comparisons does one full bubble pass make on a list of 5 items?",
      hint: "A pass compares each adjacent pair once. Count the gaps between the items, not the items.",
      answer: "Four comparisons: (1,2), (2,3), (3,4) and (4,5).",
      feedback: {
        correct: "You counted adjacent pairs rather than items. Five items have four gaps.",
        incorrect:
          "A pass compares neighbours, so five items have four adjacent pairs. The number of passes is a separate question.",
      },
    },
    {
      id: "p2",
      prompt: "After the first bubble pass on [5, 1, 4, 2], what is the list?",
      hint: "Move left to right. Swap whenever the left value is larger than the right.",
      answer: "[1, 4, 2, 5], because 5 travels to the end.",
      feedback: {
        correct: "You applied the neighbour rule across the whole pass. The maximum ends at the end.",
        incorrect:
          "The 5 is compared with every later item. It is swapped each time, so it ends in the last position. The other items keep their order until a swap moves them.",
      },
    },
    {
      id: "p3",
      prompt:
        "A list of 1,000,000 records must be sorted, and memory is tight. Which cost matters most when choosing between bubble sort and merge sort?",
      hint: "One algorithm needs an extra array proportional to the input. The other is in place but grows quadratically.",
      answer:
        "Bubble sort's quadratic comparisons make it unusable at that size; merge sort needs extra memory but scales as n log n. A memory-tight system might choose an in-place n log n sort such as heapsort rather than either extreme.",
      feedback: {
        correct:
          "You treated memory and time as separate constraints. You also rejected a false choice between two algorithms.",
        incorrect:
          "At a million records, bubble sort's n² comparisons dominate. Merge sort scales, but its extra array is a real cost. An in-place n log n sort may be the engineering answer.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "How many comparisons does bubble sort make in total on the list [3, 1, 2] with early exit enabled?",
      modelAnswer: "3",
      marking: [
        "Counts two comparisons in the first pass and one in the second.",
        "Recognises that the third pass would make no swaps and stops.",
      ],
      check: { accepted: ["3", "three"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "After the first pass of bubble sort on [5, 1, 4, 2], which value is fixed at the end?",
      modelAnswer: "5",
      marking: [
        "Follows the largest value as it is swapped right across the pass.",
        "Distinguishes the fixed maximum from the unsorted prefix.",
      ],
      check: { accepted: ["5", "five"] },
    },
    {
      id: "a3",
      kind: "code",
      prompt:
        "Repair the bubble sort. It must return a new list in ascending order. Leave the caller's list unchanged. Keep the function pure: do not mutate the input list. The test checks the sorted output and the unchanged original.",
      modelAnswer:
        "Copy the input first, then compare each adjacent pair inside a shrinking outer loop and swap when the left value is larger. Return the copy, so the caller's list is untouched. An early exit is a separate improvement, assessed in a7.",
      marking: [
        "Copies the input, so the caller's list is unchanged.",
        "Uses a nested pass with the correct neighbour comparison and swaps out-of-order pairs.",
        "Returns the sorted copy rather than the original list.",
      ],
      code: {
        starterCode:
          "def bubble_sort(values):\n    items = list(values)\n    # Add the passes and swaps. Do not change values.\n    return items\n\nprint(bubble_sort([4, 2, 3, 1]))\nprint(bubble_sort([1, 2, 3]))\noriginal = [3, 1, 2]\nprint(bubble_sort(original))\nprint(original)\n",
        tests: [
          {
            name: "mixed list, already-sorted list, and an unchanged original",
            expectedStdout: "[1, 2, 3, 4]\n[1, 2, 3]\n[1, 2, 3]\n[3, 1, 2]",
          },
        ],
      },
    },
    {
      id: "a7",
      kind: "short-answer",
      prompt:
        "A bubble sort with an early-exit flag sorts the already-sorted list [1, 2, 3, 4]. How many passes and comparisons does it make, and why does it stop? Contrast this with the same algorithm without the flag.",
      modelAnswer:
        "It makes one pass: it compares 1 with 2, 2 with 3, and 3 with 4, which is three comparisons. No swap occurs, so the flag records that the pass was clean and the algorithm stops. Without the early exit it would make three passes and six comparisons even though the list was already sorted.",
      marking: [
        "States one pass and three comparisons.",
        "Explains that a clean pass with no swaps triggers the early exit.",
        "Contrasts this with three passes and six comparisons without the flag.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Trace merge sort on [3, 1, 4, 2]. Show the two halves after splitting and the sorted halves. Show the comparisons that produce the final merged list.",
      modelAnswer:
        "Split into [3, 1] and [4, 2]. Split again into [3], [1], [4], [2]. Merge [3] and [1] by comparing fronts: choose 1, then 3, giving [1, 3]. Merge [4] and [2]: choose 2, then 4, giving [2, 4]. Merge [1, 3] and [2, 4]: compare 1 and 2, choose 1; compare 3 and 2, choose 2; compare 3 and 4, choose 3; append 4. Result [1, 2, 3, 4].",
      marking: [
        "Shows the halves [3, 1] and [4, 2] and their one-item splits.",
        "Produces the sorted halves [1, 3] and [2, 4].",
        "Merges by comparing the two fronts and gives [1, 2, 3, 4].",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "Bubble sort's worst case is 6 comparisons on 4 items and 28 on 8 items with no early exit. Merge sort's worst case is 5 comparisons on 4 items and 17 on 8. Explain why doubling the input roughly quadruples bubble sort's work. Explain why it does not quadruple merge sort's work. Use the counts and the growth classes.",
      modelAnswer:
        "Bubble sort's comparisons grow as n(n − 1)/2, which is O(n²). Doubling n replaces n with 2n, so the count is multiplied by about 4: 6 to 28 is about 4.7 times, close to the quadratic factor of 4. Merge sort's work is about n log₂ n. Doubling n doubles n and adds one level, so the factor is 2(1 + 1/log₂ n), which is less than 4 for these sizes: 5 to 17 is 3.4 times. The factor approaches 2 for very large n, but at n = 4 the logarithm is small, so the observed factor is higher. The different growth shapes, not a stopwatch, explain the gap.",
      marking: [
        "Identifies bubble sort's quadratic growth and the factor-of-four effect of doubling n.",
        "Identifies merge sort's n log n growth and explains why its factor is below 4 but above 2 at small n.",
        "Uses the corrected comparison counts (6, 28, 5, 17) as evidence rather than claiming one algorithm is always faster.",
      ],
    },
    {
      id: "a6",
      kind: "short-answer",
      prompt:
        "A school sorts exam entries by surname. Entries with the same surname must keep their existing order by year group. Explain which property the sort needs. Say why an unstable sort could break the requirement. Name one cost of choosing a stable merge sort.",
      modelAnswer:
        "The sort must be stable: it must preserve the original relative order of records whose surname keys are equal. An unstable sort could swap two pupils with the same surname, changing their year-group order even though the surnames compare equal. A stable merge sort needs extra memory for the merge array, so it trades space for stability and predictable n log n growth.",
      marking: [
        "Names stability and defines it as preserving the order of equal keys.",
        "Explains how an unstable sort could reorder same-surname entries.",
        "Names extra memory or another real cost of the stable merge sort.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A library must sort one million loan records by due date, and records with the same date must keep their original order. Explain which algorithm you would choose. Say why stability matters here. Say what cost you accept.",
      whyItTransfers:
        "The lesson traces small lists; the library changes the scale and adds a second key. The learner must connect the growth class and stability to a real requirement instead of choosing the algorithm with the friendliest name.",
      answer:
        "Use a stable O(n log n) sort such as merge sort. One million records makes bubble sort's quadratic comparisons impractical, and stability preserves the original order of loans with the same due date. Accept the extra memory for the merge array unless an in-place stable sort is available and measured to fit the server.",
      marking: [
        "Chooses an O(n log n) algorithm and rejects bubble sort for the stated scale.",
        "Explains stability as preserving the original order of equal keys.",
        "Names the memory or implementation cost rather than claiming a free improvement.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What does one bubble-sort pass guarantee?",
      answer:
        "It moves the largest remaining item to the end of the unsorted region, so that item is fixed for the next pass.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why does merge sort have log n levels?",
      answer:
        "Each split halves the number of items, so the number of halvings needed to reach one-item lists is log₂ n.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What does a stable sort preserve?",
      answer:
        "The original relative order of items whose sort keys are equal.",
      when: "month-later",
    },
  ],
  summary: [
    "Bubble sort repeatedly swaps neighbours; each pass fixes the largest remaining item at the end.",
    "Merge sort splits to one-item lists and merges sorted fronts, costing about n log n comparisons and extra memory.",
    "Big-O describes the growth of work as input size increases, not the runtime on one machine.",
    "Stability and memory can decide an algorithm choice even when two algorithms share a complexity class.",
  ],
});

export const COMPUTING_COMPLEXITY = defineGapLesson({
  conceptId: "complexity",
  subject: "computing",
  curriculum: {
    reference: "A-level Computer Science, computational thinking and algorithm efficiency",
    level: "Key Stage 5",
    note:
      "Scope cites the published A-level computing subject content for abstraction, decomposition and algorithmic complexity. The examples and measurements are original. Formal Big-O is not presented as GCSE content.",
  },
  objectives: [
    {
      statement:
        "Classify a simple algorithm as O(1), O(log n), O(n), O(n log n) or O(n²) from the way its work grows.",
      evidence:
        "Given a loop, a nested loop and a halving loop, the learner assigns the correct class and explains the operation count for n = 8.",
    },
    {
      statement:
        "Describe a problem in parts before choosing an algorithm. Say which detail it hides.",
      evidence:
        "For a route-planning problem, the learner separates map data, graph model and search, and says which real-world detail the graph omits.",
    },
    {
      statement:
        "Compare two algorithms at a stated input size and choose one using growth, memory and the largest input the system must survive.",
      evidence:
        "The learner rejects an O(n²) approach for a million records and states the measured or estimated operation count that supports the choice.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["algorithms-sort", "functions-code"],
    check: [
      {
        id: "d1",
        question: "Why is merge sort O(n log n) rather than O(n²)?",
        answer:
          "It splits the input into log n levels and merges all n items once per level, so the work is about n multiplied by log n.",
        targets: ["algorithms-sort"],
      },
      {
        id: "d2",
        question: "What does a function's return value allow a caller to do?",
        answer:
          "It lets the caller use the result without knowing the function's internal steps, which is the basis of abstraction and decomposition.",
        targets: ["functions-code"],
      },
    ],
  },
  introduction: {
    hook:
      "Two programs find a name in a sorted list. The first checks every name from the top. The second opens the middle and keeps the half that may hold the name. On ten names the difference is a few checks. On a billion names the first may run for hours. The second needs about thirty comparisons.",
    why:
      "Complexity is not notation to memorise. It asks what happens when the input becomes real. A nested loop is easy to write and can be correct. It can still be unusable on a large data set. So count the steps on small inputs first. Then name the growth and decide. The data model often sets the cost before any code is written.",
  },
  explanation: [
    {
      heading: "Count the work before you name it",
      paragraphs: [
        "A list of twelve names is small enough to count by hand. Find one name by reading from the top. That is at most twelve looks, one per name. Now compare each name with every other name. Every one of the twelve is checked against all twelve. The work is twelve times twelve.",
        "Do the same count for larger lists. One pass over ten items takes ten looks. One pass over a hundred items takes a hundred looks. One pass over a thousand items takes a thousand looks. Each time the list grows ten times, the work grows ten times.",
        "The nested pair grows much faster. At ten items the work is ten times ten, which is one hundred looks. At a hundred items it is one hundred squared: ten thousand looks. At a thousand items it is one thousand squared: one million looks.",
        "The list grew a hundred times, from ten items to a thousand. The work grew ten thousand times, from a hundred looks to one million. Write those numbers down before you read any name for the growth. A name that arrives before the count is a label you cannot check.",
      ],
    },
    {
      heading: "Name the growth from the count",
      paragraphs: [
        "The growth class is the shape of the count, not a stopwatch. O(1) means the work stays the same as the list grows. O(n) means the work grows with the list. O(log n) means the work grows with the number of halvings. Read O(f(n)) as “grows no faster than a fixed multiple of f(n)”.",
        "One statement is O(1), because its cost does not depend on n. One pass over n items is O(n). A loop that halves n until one is O(log n). A loop inside a loop that both run n times is O(n²). These count the steps that grow, not the seconds.",
        "Work at each of log n levels gives O(n log n). An O(n) pass followed by an O(n²) pass is O(n²). The bigger term wins as n grows. Small terms still matter at small n. They are dropped only to describe the shape at large n. For 3n + 5, the slope soon matches n.",
      ],
    },
    {
      heading: "The input size decides what is acceptable",
      paragraphs: [
        "A nested pair on a hundred items is ten thousand steps, which is instant. On a million items it is a million × a million steps, which is not. The same code can suit a classroom and fail in production. Ask what the largest input is, and how often the code runs.",
        "Memory grows the same way. Storing every pair of items needs a table of n × n entries. A cache turns repeated work into one lookup. It also takes memory another part of the program may need. A claim should name the resource and the input. “O(n) time and O(1) extra space” says more than “efficient”.",
      ],
    },
    {
      heading: "Hide detail, but keep what changes the answer",
      paragraphs: [
        "A big problem is easier to solve in parts. A route planner has four steps. Read the map. Build a graph. Find the route. Draw it. Each part hides detail the next part does not need. The graph needs junctions and travel times. It does not need the colour of the buildings.",
        "Hiding detail is safe only when the hidden detail cannot change the answer. Keep what the question depends on. A graph of every junction pair needs a table of n × n entries. That table is built before any search starts. A graph of neighbours finds the same route with far less memory. The data model is part of the cost.",
      ],
    },
  ],

  representations: [
    {
      id: "r0",
      // A GRAPH BLOCK, not a trace: the picture IS the count, plotted from the
      // numbers in the paragraph above it. A trace block must record values in
      // code, and this block's job is the shape a learner can see before any
      // notation, so it says so with the drawing.
      kind: "maths.graph",
      body:
        "The dots plot steps counted by hand for lists of different sizes: one item needs one step, and eight items need sixty-four. The curve shows how work grows much faster than the list size.",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "items in the list",
          yLabel: "steps for the nested pair",
          xMin: 0,
          xMax: 10,
          yMin: 0,
          yMax: 70,
          points: [
            { x: 1, y: 1 },
            { x: 2, y: 4 },
            { x: 3, y: 9 },
            { x: 4, y: 16 },
            { x: 5, y: 25 },
            { x: 6, y: 36 },
            { x: 7, y: 49 },
            { x: 8, y: 64 },
          ],
        },
        caption:
          "Each dot is the count for a nested pair. At eight items it takes sixty-four steps. The dots bend upward. Doubling the items multiplies the steps by about four. A single pass over the same eight names takes only eight steps. Its line would stay near the bottom.",
      },
      caption:
        "Each dot is the number of steps counted by hand for a nested loop; at eight items it takes sixty-four steps. The curve bends upward, so doubling the items multiplies the steps by about four.",
    },
    {
      id: "r1",
      kind: "computing.code",
      body:
        "pair_count is the pair-count function; halving_steps is the halving function; n is the input number; i and j are index numbers; operations and steps are count numbers. The code compares pair operations with halving steps for input n.",
      notation:
        "def pair_count(n):\n    operations = 0\n    for i in range(n):\n        for j in range(n):\n            operations += 1\n    return operations\n\ndef halving_steps(n):\n    steps = 0\n    while n > 1:\n        n = n // 2\n        steps += 1\n    return steps\n\nprint(pair_count(4), halving_steps(16))",
      caption:
        "pair_count returns 16 for input 4, because 4 × 4 = 16 (4 squared). halving_steps returns 4 for input 16, because halving 16 four times reaches 1; this is a logarithm: the power of 2 that gives 16.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "comparisons is the number of probes made; log2 is the logarithm base 2, the power of 2 that gives a list size. The trace shows a search of eight items taking three comparisons, because log2(8) is 3.",
      notation:
        "search 23 in [2, 5, 8, 12, 16, 23, 38, 56]\nstep 1: mid = 12, 23 > 12 -> keep [16, 23, 38, 56]\nstep 2: mid = 38, 23 < 38 -> keep [16, 23]\nstep 3: mid = 23 -> found\ncomparisons = 3; list size = 8; log2(8) = 3",
      caption:
        "The remaining list halves at each step. This target needs three comparisons; a search that misses can need four comparisons for eight items, and both grow like a logarithm.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "pair_count and halving_steps are the two counting functions; the tests check their returned numbers for inputs 4, 10, 16, 1024 and 1. They show pair count growing by squaring while halving count grows by one.",
      notation:
        "assert pair_count(4) == 16\nassert pair_count(10) == 100\nassert halving_steps(16) == 4\nassert halving_steps(1024) == 10\nassert halving_steps(1) == 0",
      caption:
        "The pair count quadruples when the input doubles, while the halving count rises by one. The tests show the two growth patterns without timing anything, so a slow machine cannot change the result.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Classify a linear search through 8 items and count its worst-case comparisons.",
      steps: [
        {
          move: "The search checks one item per step until it finds the target. The work grows with n.",
          why:
            "There is one comparison per item in the worst case. That is a single pass, not a nested or halving structure.",
        },
        {
          move: "For 8 items the worst case is 8 comparisons. The class is O(n).",
          why:
            "The count is proportional to the input size. Doubling the list doubles the worst-case checks. That is the defining behaviour of linear growth.",
        },
      ],
      answer: "O(n), with 8 comparisons in the worst case for 8 items.",
    },
    {
      id: "w2",
      prompt: "Classify a binary search through 8 sorted items and count its worst-case comparisons.",
      steps: [
        {
          move: "Each comparison halves the remaining interval: 8, then 4, then 2, then 1.",
          why:
            "The search discards the half that cannot hold the target, because the list is ordered. The number of halvings is logarithmic.",
        },
        {
          move: "For 8 items the worst case is 4 comparisons. The class is O(log n).",
          why:
            "The interval sizes are 8, 4, 2 and 1, so four probes may be needed. log₂ 8 = 3 counts the halvings. The last one-item interval still needs a comparison. Doubling the list adds one comparison.",
        },
      ],
      answer: "O(log n), with 4 comparisons in the worst case for 8 items.",
    },
    {
      id: "w3",
      prompt: "A program has one O(n) pass followed by a nested O(n²) pass. What is the overall class?",
      steps: [
        {
          move: "Write the total as n + n² dominant operations.",
          why:
            "The two parts run one after the other, so their costs add rather than multiply.",
        },
        {
          move: "For large n, n² dominates n. Keep n² and drop the linear term.",
          why:
            "At n = 1,000 the quadratic term is 1,000,000. The linear term is 1,000. The smaller term does not change the growth shape.",
        },
      ],
      answer: "O(n²).",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "O(n²) means the program performs exactly n² operations.",
      whyItFails:
        "Big-O is an upper limit on growth, and it drops constants and smaller terms. A nested loop might do n²/2 comparisons. Another might do 3n² + 7n. Both are O(n²). The notation describes the shape, not an exact count.",
      correction:
        "Use Big-O to compare growth classes. Then count or measure operations when constants matter. State the input size and the operation you counted.",
      contrast: {
        wrong: "The loop is O(n²), so it runs in exactly 100 steps for n = 10.",
        right: "The loop grows quadratically; its exact count for n = 10 depends on the constants and comparisons.",
      },
    },
    {
      id: "m2",
      belief: "A faster computer makes an exponential algorithm practical.",
      whyItFails:
        "Exponential growth outruns hardware. Doubling the speed adds one to the largest n for a 2ⁿ algorithm. The shape does not change. Going from n = 30 to n = 31 doubles the work. A linear algorithm barely notices.",
      correction:
        "Change the algorithm or the model, not only the hardware. An unbounded input needs another strategy. Approximation, pruning or a polynomial-time reformulation can help.",
      contrast: {
        wrong: "Buy a faster server and the exponential search will scale.",
        right: "A faster server shifts the boundary by one input size; the exponential growth still dominates.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p0",
      prompt:
        "A single pass looks at each item once. A nested pair looks at every item once for every item. Work out the steps at 10, 100 and 1,000 items for both.",
      hint: "The single pass is just n. The nested pair is n × n, so square the list size.",
      answer:
        "Single pass: 10, 100 and 1,000 steps. Nested pair: 100, 10,000 and 1,000,000 steps.",
      feedback: {
        correct: "You counted both shapes at three sizes. That count is the evidence behind the class name.",
        incorrect:
          "Multiply the outer count by the inner count for the pair. At 100 items that is 100 × 100 = 10,000, not 200.",
      },
    },
    {
      id: "p1",
      prompt: "What is the complexity of a loop that halves n until it reaches 1?",
      hint: "Count how many times you can divide 16 by 2 before you reach 1.",
      answer: "O(log n), because the number of halvings is logarithmic in n.",
      feedback: {
        correct: "You connected repeated halving to the logarithm, not to a single pass.",
        incorrect:
          "The loop does not visit every item. It removes half the candidates each time, which is logarithmic growth.",
      },
    },
    {
      id: "p2",
      prompt: "A nested loop runs n times inside n times. What is its complexity, and what happens when n doubles?",
      hint: "Multiply the outer repetitions by the inner repetitions. Then compare n with 2n.",
      answer: "O(n²); doubling n roughly quadruples the inner work.",
      feedback: {
        correct: "You multiplied the loops and turned the square into a fourfold increase.",
        incorrect:
          "The inner loop runs in full for every outer step. The total is n × n. Doubling n therefore multiplies the work by about four.",
      },
    },
    {
      id: "p3",
      prompt:
        "Name one detail a bus-network graph can hide. Name one detail it must keep to answer a journey-time query.",
      hint: "Ask what changes the answer, and what only makes the map look realistic.",
      answer:
        "It can hide building colours, road names and bus liveries. It must keep stops, connections and travel times (or frequencies) because those change the journey time.",
      feedback: {
        correct: "You separated decorative detail from the information that changes the computed answer.",
        incorrect:
          "An abstraction may discard appearance. It must keep the entities and costs the question depends on. Those are stops, links and travel times.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "An algorithm compares each of n records with every other record once. What complexity class describes the number of comparisons, and what happens to that count when n doubles?",
      modelAnswer:
        "The count is about n²/2 comparisons, so the class is O(n²). When n doubles, (2n)² = 4n², so the comparison count roughly quadruples.",
      marking: [
        "Names O(n²) or quadratic growth.",
        "Explains that doubling n roughly quadruples the work, not merely doubles it.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A route planner uses a graph of junctions connected by roads. Name one real-world detail the graph can abstract away. Name one detail it must keep to answer a fastest-journey query. Explain why each choice is appropriate.",
      modelAnswer:
        "It can hide building colours, road names, speed-camera locations or the shape of every bend because those do not change the fastest travel time. It must keep the junctions, the connecting roads and the travel time or distance along each road, because a change to a connection or its cost can change the fastest route. The abstraction keeps exactly the entities and costs the query depends on.",
      marking: [
        "Names a detail that can be hidden because it does not affect the answer.",
        "Names junctions, connections or travel costs as information that must be kept.",
        "Explains the choice by what the query needs, not by realism alone.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A system must search 2,000,000 sorted records many times per second. Compare a linear scan with a binary search. State their growth classes. Choose one and justify it using the input size.",
      modelAnswer:
        "A linear scan checks up to 2,000,000 records, so its worst case is O(n); at this input size it is far too slow for many searches per second. A binary search halves the remaining interval each time, so it is O(log n); about 21 comparisons are enough for 2,000,000 sorted records. Choose binary search because the input is sorted and large, and the logarithmic growth keeps each lookup bounded. The linear scan would be reasonable only for a small or unsorted collection where sorting once is not worth it.",
      marking: [
        "States O(n) for the linear scan and O(log n) for binary search.",
        "Uses the large input size or the halving argument to justify the choice.",
        "Names the sorted precondition for binary search rather than treating it as always available.",
      ],
    },
    {
      id: "a4",
      kind: "code",
      prompt:
        "Complete total_work(n). It returns the dominant operation count for one O(n) pass and a nested O(n²) pass: n + n². Print the result for 3 and 10.",
      modelAnswer:
        "Return n + n * n. For n = 3 the result is 3 + 9 = 12; for n = 10 it is 10 + 100 = 110. The quadratic term dominates as n grows, so the class is O(n²).",
      marking: [
        "Adds the linear and quadratic terms rather than multiplying them.",
        "Prints 12 and 110 for the two stated inputs.",
        "Connects the n² term to the resulting O(n²) class.",
      ],
      code: {
        starterCode:
          "def total_work(n):\n    # Return the work for one linear pass plus a nested quadratic pass.\n    return 0\n\nprint(total_work(3))\nprint(total_work(10))\n",
        tests: [
          { name: "linear plus quadratic work for 3 and 10", expectedStdout: "12\n110" },
        ],
      },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "A loop halves n until it reaches 1. How many iterations does it run for n = 64?",
      modelAnswer: "6",
      marking: [
        "Counts the halvings: 64 → 32 → 16 → 8 → 4 → 2 → 1.",
        "States 6, matching log₂ 64, not 64 or 32.",
      ],
      check: { accepted: ["6", "six", "6 steps", "six steps", "6 iterations"] },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A delivery company can test every possible route through 25 stops, or use a heuristic that checks nearby stops first. Explain why the exhaustive approach is impractical. Name the complexity idea that applies. Say what the heuristic gives up.",
      whyItTransfers:
        "The lesson uses small loops and searches; the delivery problem is a different algorithmic structure with real stakes. The learner must recognise factorial or exponential growth, not force the problem into O(n²), and state the quality trade-off of a heuristic.",
      answer:
        "The number of routes grows factorially, far faster than any polynomial; 25 stops already produces an astronomical search space, so exhaustive testing is impractical. A heuristic can find a good route in polynomial time but gives up the guarantee of the optimal route. The choice depends on whether “good enough quickly” is acceptable.",
      marking: [
        "Recognises that the route count grows faster than polynomial (factorial or exponential).",
        "Explains why exhaustive search is impractical at the stated size.",
        "States that the heuristic trades optimality for tractable runtime.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What does O(1) mean?",
      answer:
        "The work does not grow with the input size; the operation takes a bounded number of steps regardless of n.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why does a single pass followed by a nested loop have complexity O(n²)?",
      answer:
        "The costs add as n + n², and the quadratic term dominates as n grows, so the smaller term is discarded.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Name one cost that Big-O time complexity does not describe.",
      answer:
        "Memory or space usage; an algorithm can be fast in time and still need quadratic extra storage.",
      when: "month-later",
    },
  ],
  summary: [
    "Splitting a problem into parts lets you check each part alone. Each part hides the detail the next part does not need.",
    "Count the steps first. Keep the term that grows fastest. Name the class from that count.",
    "Halving gives O(log n). A pass gives O(n). Nested passes give O(n²). Work at log n levels gives O(n log n).",
    "The right class depends on the largest input, the memory available and the delay a user accepts.",
  ],
});
