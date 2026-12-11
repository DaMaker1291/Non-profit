# AI & machine learning (`ai-basics`)

- Subject: **computing**
- Genome stage: **3**
- Genome prereqs: `complexity`, `statistics-data`
- Curriculum: GCSE Computer Science, artificial intelligence and machine learning
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 499
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Distinguish a rule-based program from a model that learns a rule from labelled examples, and name the evidence that shows which one is operating.**
   - Evidence of success: Given a spam filter, the learner identifies whether its decisions come from hand-written conditions or from weights fitted to examples, and points to the training data or rule list that supports the answer.
2. **Explain training data, features and labels, and why performance on the training examples is not evidence of performance on new examples.**
   - Evidence of success: The learner describes a train/test split and explains that a model can memorise its training set while failing on an unseen email.
3. **Identify a false positive and a false negative in a deployed classifier and explain how the cost of each depends on the situation.**
   - Evidence of success: For a medical screening model, the learner says a false negative is more dangerous than a false positive and justifies that judgement by the consequence, not by the overall accuracy.

## Declared prior knowledge and check

Concept ids: `complexity`, `statistics-data`

- **d1:** What does a loop with a nested loop inside it usually cost as the input grows?
  - Expected answer: The inner work happens for every outer step, so the number of operations grows with the square of the input size — O(n²) for a simple pair of loops.
  - Targets: complexity
- **d2:** Why can an average hide an important difference between two data sets?
  - Expected answer: Two sets can share the same mean while having very different spreads or clusters; the mean compresses the distribution into one number and can be pulled by an outlier.
  - Targets: statistics-data

## Introduction

**Hook:** A spam filter labels one hundred emails. Ninety are sorted correctly, but a hospital appointment reminder lands in spam and a fake invoice reaches the inbox. The overall score looks excellent; the two mistakes are the ones a person notices. The question is not whether the filter is “intelligent”, but what examples it learned from and which mistake its threshold makes more likely.

**Why it matters:** Machine learning is introduced as a mysterious box far too often. The useful idea is modest: instead of writing every rule by hand, give a program many examples of inputs and correct outputs, and let it adjust a rule so those examples are reproduced. That changes the engineering problem. The difficulty moves from imagining every case to collecting representative examples, measuring errors and deciding which error matters more.

## Explanation

### Rules and examples are two different programs

A classical program is written by a person who states the rule. A spam filter might say that a message is spam when it contains more than two links and the phrase “claim your prize”. The programmer can read that rule, test it on a message and change it. A learned filter is given messages already labelled spam or not spam; it adjusts numerical weights until its own labels match the examples well enough. Nobody writes the final boundary by hand, though somebody chose the features, the examples and the threshold.

Both approaches can produce the same output, so the output alone does not tell you which is running. The evidence is in how the system changes. A rule-based filter changes when a developer edits a condition. A learned filter changes when its training data or weights change, and it can produce a boundary no person wrote down. That is why questions about responsibility do not disappear when the model is learned; they move to the people who chose the data and the objective.

### Training is practice; testing is the exam

A model is fitted on a training set and then evaluated on examples it did not see. If it scores highly on the training set but poorly on the held-out set, it has memorised particular examples rather than learned a pattern that generalises. This is overfitting. A model that is too simple can instead underfit: it misses the pattern in both sets. The train/test split is therefore not administration; it is the experiment that asks whether the rule survives new cases.

Features are the measurements the model is allowed to use, such as the number of links, the sender's domain or the time of day. Labels are the correct answers supplied during training. A feature that is present when the label is assigned but absent when the model is used — the colour of a form, for example — creates leakage: the model learns a shortcut that cannot exist in production. Good evaluation asks whether the test data was collected in the same way as the data the model will meet.

### A model inherits the priorities in its data

If the training examples under-represent one group, the model has less evidence about that group and its errors can be concentrated there. If the labels were produced by a biased process, the model learns that bias and can reproduce it at scale. The problem is not that the algorithm is malicious; it is that “fit the examples” has no built-in instruction to be fair. Fairness has to be named as a requirement, measured separately and traded off explicitly against other errors.

The threshold is a decision, not a law of nature. Lowering a spam threshold catches more spam but also catches more genuine mail: more false positives. Raising it does the reverse. In medical screening, a false negative can delay treatment while a false positive causes an anxious follow-up test, so the two errors do not carry equal cost. A single accuracy percentage hides that difference; a confusion matrix and a stated cost make it visible.

## Representations

### r1 — `computing.code`

A rule-based classifier is readable line by line. This program does not learn; every decision is an explicit condition a person can inspect and change.

```text
def classify(links, subject):
    if links > 2 and "prize" in subject.lower():
        return "spam"
    return "ham"

for email in emails:
    print(email["id"], classify(email["links"], email["subject"]))
```

Caption: The function is the complete rule. If a genuine newsletter is misclassified, a developer edits the condition rather than retraining a model.

### r2 — `computing.trace`

A learned model is followed through one example. The score is a weighted sum, and the threshold turns that number into a label. The trace records the value at each step so a prediction can be checked rather than guessed.

```text
links = 3        -> weight 0.4 × 3 = 1.2
prize = True     -> weight 0.5 × 1 = 0.5
known_sender = 0 -> weight -0.3 × 0 = 0.0
score = 1.7; threshold = 1.0; label = spam
```

Caption: The score is not a probability unless the model has been calibrated. It is a number compared with a chosen threshold, and moving the threshold changes which mistakes the system makes.

### r3 — `computing.test`

A learned model is evaluated through its weighted score and threshold, not through a hand-written condition. The weights below are treated as values fitted on training data; the test set is independent of those weights.

```text
def learned_score(links, prize, known_sender):
    return 0.4 * links + 0.5 * prize - 0.3 * known_sender

def label(score, threshold=1.0):
    return "spam" if score >= threshold else "ham"

assert label(learned_score(0, False, False)) == "ham"
assert label(learned_score(4, True, False)) == "spam"
assert label(learned_score(1, True, True)) == "ham"
assert label(learned_score(3, False, False)) == "spam"
# The last case is the hard one: three links score above the threshold even without the prize word.
```

Caption: The labels come from a weighted score compared with a threshold. A test that reuses the training examples measures memory; these held-out cases show where the fitted boundary succeeds and where a link-heavy genuine message is still misclassified.

## Worked examples

### w1: A school writes a rule: a message is urgent when it contains “today” and comes from a teacher. Classify “Music rehearsal today” from a teacher and “Trip forms today” from the office.

1. **Move:** Check the sender condition first: the music message comes from a teacher, while the office message does not.
   - **Why:** The rule uses “and”, so both conditions must be true. Checking one condition at a time keeps the failure visible instead of collapsing the rule into a guess.
2. **Move:** Check the word condition for the music message: it contains “today”, so both parts are true and the label is urgent.
   - **Why:** The message satisfies the complete conjunction. A rule-based label is justified by the conditions, not by whether the message feels urgent to a reader.
3. **Move:** The office message contains “today” but fails the sender condition, so it is not urgent under this rule.
   - **Why:** One false part is enough to make an “and” false. The example also shows a limitation: a genuinely urgent office message is missed because the rule only trusts teachers.

**Answer:** The music message is urgent; the office message is not urgent under this rule.

### w2: Four labelled examples have scores 0.2, 0.4, 0.6 and 0.8, with labels ham, ham, spam, spam. Choose a threshold between the two groups and classify a new message scoring 0.55.

1. **Move:** Put the examples in score order: 0.2 ham, 0.4 ham, 0.6 spam, 0.8 spam.
   - **Why:** A threshold can separate the classes only if the ordering agrees with the labels. Sorting makes any overlap visible before a number is chosen.
2. **Move:** Place the threshold at 0.5, halfway between the highest ham and the lowest spam.
   - **Why:** Any value between 0.4 and 0.6 would separate these four examples; 0.5 is a simple choice, not a discovered truth. The midpoint is a decision about this sample.
3. **Move:** The new score 0.55 is above 0.5, so the model predicts spam.
   - **Why:** The threshold converts a continuous score into a discrete label. A score close to the boundary is exactly where a small change in weights can flip the answer.

**Answer:** A threshold of 0.5 classifies the new score 0.55 as spam.

## Misconceptions taught

### m1

- **Belief:** A machine-learning model understands the task in the way a person does.
- **Why it fails:** The model has learned statistical associations between the features it was given and the labels it was trained on. It has no model of the meaning of a word, the purpose of an email or the consequence of a mistake. It can reproduce a pattern while being fooled by a small change that a person would immediately notice.
- **Correction:** Describe what the system actually does: it computes a score from features and compares it with a threshold or decision rule. Then ask separately whether that score is a good proxy for the outcome we care about.
- **Contrast:** wrong: The filter knows that this invoice is fake. · right: The filter has learned that invoices with these features were labelled fake in its training data.

### m2

- **Belief:** Collecting more data always makes a model better.
- **Why it fails:** More of the same biased or unrepresentative data makes the model more confident about the same narrow pattern. If the new examples all come from one school, one region or one labelling process, they add volume without adding the cases the model is failing. Data quality and coverage matter before quantity.
- **Correction:** Ask what the new data adds: which groups, edge cases or error types it represents. Measure performance on a held-out set that includes those cases rather than assuming a larger row count is progress.
- **Contrast:** wrong: We doubled the training set, so the model must be twice as reliable. · right: We added examples from the groups the model was failing, so the held-out error for those groups can now be measured.

## Guided practice

### p1

- **Prompt:** A photo app labels every picture of a dog as “pet”. Is that a rule-based program or a learned model? What evidence would you ask for?
- **Hint:** Look for where the decision boundary lives. Is it a written condition, or a set of weights fitted to labelled photos?
- **Answer:** The label alone does not decide. Ask whether a developer wrote breed or shape conditions, or whether the app was trained on labelled photos and stores weights. The presence of training data and a held-out evaluation points to a learned model.
- **Feedback:** correct: You separated the output from the mechanism and asked for the evidence that would distinguish them. · incorrect: A correct-looking label can come from either approach. The distinguishing evidence is how the rule was produced: written by a person or fitted to examples.

### p2

- **Prompt:** A model scores 99% on its training set and 62% on new emails. What is the most likely problem, and what would you change first?
- **Hint:** Compare the two numbers. A large gap between memorised examples and unseen examples has a name.
- **Answer:** The model is overfitting. Check for leakage, reduce model complexity, add regularization, and evaluate on a properly held-out set that matches the messages it will meet.
- **Feedback:** correct: You named the gap as overfitting and proposed an evaluation and complexity fix rather than simply adding more rows. · incorrect: The 99% is not the achievement; the 62% is the result that matters. The gap points to memorisation or leakage, so inspect the split before celebrating the training score.

### p3

- **Prompt:** A screening model misses 8 cancers in 1,000 patients and flags 40 healthy patients for further tests. Which error is a false negative, and why might the threshold be lowered?
- **Hint:** A false negative is the case the model labelled healthy when the patient was not. Lowering the threshold makes it easier to flag someone.
- **Answer:** The 8 missed cancers are false negatives. Lowering the threshold flags more patients, which can catch more cancers but also increases false positives and follow-up tests; the trade-off depends on the harm and capacity of each error.
- **Feedback:** correct: You identified the dangerous error and explained the cost on the other side of the trade-off. · incorrect: A false negative is a missed true case, so the eight cancers are the false negatives. Lowering the threshold usually catches more of them while also flagging more healthy people.

## Assessment

### a1 — `short-answer`

- **Prompt:** What name is given to the labelled examples a model is fitted to?
- **Model answer:** training data
- **Marking criteria:** Names the examples used to fit the model. · Distinguishes them from the held-out examples used to evaluate it.
- **Accepted answers:** training data · training set · the training data

### a2 — `short-answer`

- **Prompt:** A model labels a genuine hospital reminder as spam. What kind of error is this: a false positive or a false negative?
- **Model answer:** false positive
- **Marking criteria:** Recognises that the model predicted the positive class (spam) when the true label was negative. · Uses the direction of the error, not the emotional word “positive”, to decide.
- **Accepted answers:** false positive · false-positive

### a3 — `short-answer`

- **Prompt:** Two spam filters are described. Filter A changes only when a developer edits an if-statement. Filter B changes when its training data changes and stores a set of weights. Identify which is rule-based and which is learned, and name two pieces of evidence you would ask for to confirm Filter B is genuinely learning rather than following a hidden rule.
- **Model answer:** Filter A is rule-based: its decision boundary is a condition a person wrote. Filter B is presented as learned because the boundary is produced by weights fitted to examples. To confirm this, ask for the training data and labels, the held-out test results, and the stored weights or model parameters. Also ask whether changing the data changes the boundary without a code edit. A system that only looks learned but contains a fixed condition is still rule-based.
- **Marking criteria:** Correctly identifies A as rule-based and B as learned. · Names training data/labels or fitted weights as evidence of learning. · Names a held-out evaluation or a data-change experiment, not only the output label.

### a4 — `short-answer`

- **Prompt:** A screening model misses 8 cancers in 1,000 patients and flags 40 healthy patients for further tests. Identify the false negatives and the false positives, and explain why lowering the threshold is a trade-off rather than a pure improvement.
- **Model answer:** The 8 missed cancers are false negatives because the model labelled them healthy when disease was present. The 40 healthy patients flagged for tests are false positives. Lowering the threshold makes the model flag more cases, which can catch more cancers (fewer false negatives) but also flags more healthy people (more false positives), increasing anxiety, cost and demand on clinic capacity. The choice depends on the relative harm and available follow-up capacity, not on accuracy alone.
- **Marking criteria:** Identifies the 8 missed cancers as false negatives and the 40 flagged healthy patients as false positives. · Explains that lowering the threshold usually reduces false negatives while increasing false positives. · Connects the trade-off to harm or capacity rather than claiming one error is always worse.

### a5 — `code`

- **Prompt:** Complete count_errors(predictions, labels) so it returns a tuple (false_positives, false_negatives). A prediction of spam when the label is ham is a false positive; a prediction of ham when the label is spam is a false negative. Print the counts for predictions [spam, ham, spam] and labels [ham, spam, spam].
- **Model answer:** Compare each prediction with its label. The first pair is spam/ham, a false positive; the second is ham/spam, a false negative; the third is spam/spam, correct. Return (1, 1), not an overall accuracy.
- **Marking criteria:** Counts a predicted spam against a true ham as a false positive. · Counts a predicted ham against a true spam as a false negative. · Returns (1, 1) for the stated lists rather than a single accuracy number.
- **Code exercise:** 1 tests

## Transfer

### t1

- **Prompt:** A clinic deploys a model that predicts whether a patient needs an urgent appointment. The model is 92% accurate. Explain why accuracy alone is not enough to approve it, name the two error types, and describe one measurement you would require before deployment.
- **Why it transfers:** The spam example makes threshold errors visible in a low-cost setting. A clinic changes the cost of each error and adds a duty of care, so the learner must carry the confusion-matrix idea into a setting where a false negative can harm a person.
- **Answer:** Accuracy hides the split between false positives and false negatives. In a clinic, a false negative sends a sick patient home while a false positive uses a scarce appointment. Require the confusion matrix, sensitivity for the urgent class, performance across patient groups, and a stated review threshold; then compare those numbers with the clinic's capacity and the harm of each error.
- **Marking:** Names false positives and false negatives and explains that their costs differ. · Requires a measurement beyond overall accuracy, such as sensitivity or group-level error. · Connects the threshold to the clinic's capacity and the harm of a missed case.

## Retrieval

- **x1 (next-day):** What is the difference between a feature and a label? — answer: A feature is an input measurement the model may use; a label is the correct output supplied during training.
- **x2 (week-later):** Why is a train/test split necessary? — answer: It measures whether the learned rule generalises to examples that were not used to fit it; training performance alone can reward memorisation.
- **x3 (month-later):** Give one reason a model can be biased even when its code is correct. — answer: Its training examples or labels can under-represent a group or encode a past decision, so the fitted pattern reproduces that disadvantage.

## Summary

- A rule-based program encodes conditions a person wrote; a learned model fits weights to labelled examples.
- Training data teaches, a held-out test set evaluates, and a large gap between them is overfitting.
- Features, labels and the threshold are human choices, and they determine which errors the system makes.
- False positives and false negatives have different costs, so accuracy alone cannot decide whether a model is fit to deploy.

## Accessibility alternatives

- **screen-reader:** Every expression, table and trace is also stated in words, so a reader who cannot see the layout still hears what each part represents.
- **motor:** Answers are typed into ordinary fields or selected with standard buttons; no dragging, drawing or timed pointer movement is required.
- **dyslexia:** Working is split into short labelled lines, and a new term is defined where it first appears rather than in a separate glossary.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- curriculum-citation: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

