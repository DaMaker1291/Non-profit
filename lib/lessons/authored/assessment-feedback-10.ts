import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 10: statistics, AI, algorithms, complexity, security and SQL items. */
export const ASSESSMENT_FEEDBACK_10: Record<string, FeedbackPair> = {
  "scatter-correlation:a5": [
    "r = −0.9 is a strong negative correlation: the negative sign means the variables fall together, and 0.9 is close to −1, so the relationship is strong.",
    "The sign gives direction (negative = as one rises the other falls) and the size gives strength (0.9 is close to 1, so strong). Calling it weak because 0.9 is not 0, or ignoring the minus sign, misreads r.",
  ],
  "ai-basics:a1": [
    "The examples used to fit the model are the training data.",
    "Training data are the labelled examples the model learns from. Test or validation data are held back to check the model, so naming them confuses learning with evaluation.",
  ],
  "ai-basics:a2": [
    "The model predicted spam (positive) for a message whose true label is not spam (negative), so this is a false positive.",
    "A false positive is a positive prediction that is wrong: the model said spam, the truth is genuine. A false negative would predict not spam for real spam. Decide by the direction of the error, not by the pleasant or unpleasant word 'positive'.",
  ],
  "ai-basics:a3": [
    "Filter A is rule-based (a developer-written if-statement). Filter B is presented as learned (weights fitted to training data). To confirm B, ask for the training data and labels, held-out test results, the stored weights, and whether changing the data changes the boundary with no code edit.",
    "Rule-based means a person wrote the decision condition; learned means the boundary comes from weights fitted to examples. Evidence for B: training data and labels, held-out test results, stored weights, and a data-change experiment without editing code. Accepting 'it looks clever' or only its output labels does not confirm learning.",
  ],
  "ai-basics:a4": [
    "The 8 missed cancers are false negatives; the 40 healthy patients flagged are false positives. Lowering the threshold flags more people: it can catch more cancers (fewer false negatives) but adds false positives, with more anxiety, cost and clinic demand.",
    "False negative = disease missed (8); false positive = healthy person flagged (40). A lower threshold increases predictions of disease, so false negatives tend to fall while false positives rise. Calling it a pure improvement ignores this trade-off between harm and follow-up capacity.",
  ],
  "algorithms-sort:a1": [
    "Pass 1 compares 3 with 1 and 3 with 2 (two comparisons), pass 2 compares 1 with 2 (one comparison) and makes no swap, so early exit stops it: 3 comparisons in total.",
    "Count comparisons pass by pass: [3, 1, 2] → [1, 2, 3] takes 2 comparisons, then a clean pass takes 1, and the early exit stops before a third pass: 3 total. Counting the third pass (3 more) ignores early exit; counting swaps gives fewer.",
  ],
  "algorithms-sort:a2": [
    "The largest value, 5, is swapped right across the pass and ends fixed at the end of the list.",
    "Bubble sort moves the largest unsorted value to the end on each pass: 5 swaps past 1, 4 and 2 to finish at the end. Naming 1 or 2 picks the smaller values; the fixed item after pass 1 is the maximum.",
  ],
  "algorithms-sort:a7": [
    "One pass, three comparisons (1–2, 2–3, 3–4). No swaps occur, so the early-exit flag stops the algorithm. Without the flag it would run three passes and 6 comparisons on the already-sorted list.",
    "With early exit the sorted list takes one clean pass of n − 1 = 3 comparisons and stops. Without the flag it always runs n − 1 = 3 passes, total 3 + 2 + 1 = 6 comparisons. Saying it needs no passes ignores that the flag is only set after a pass finishes.",
  ],
  "algorithms-sort:a4": [
    "Split [3, 1, 4, 2] into [3, 1] and [4, 2], then into single items. Merge to [1, 3] and [2, 4]. Final merge compares fronts: 1 then 2 then 3, append 4, giving [1, 2, 3, 4].",
    "Divide down to single items, merge pairs in order ([1, 3], [2, 4]), then merge the sorted halves by always taking the smaller front value: 1, 2, 3, 4. Merging the halves without comparing the fronts, or concatenating them, leaves [1, 3, 2, 4] unsorted.",
  ],
  "algorithms-sort:a5": [
    "Bubble sort is O(n²): n(n − 1)/2 comparisons, so doubling n multiplies work by about 4 (6 → 28 is about 4.7×). Merge sort is O(n log n): doubling n roughly doubles n and adds one level, so the factor is below 4 at small n (5 → 17 is 3.4×) and approaches 2 at large n.",
    "Use the growth classes: bubble sort's n(n − 1)/2 is quadratic, so doubling n multiplies the count by about (2n)²/n² = 4. Merge sort's n log₂ n doubles n and adds one merge level, so the factor is 2(1 + 1/log₂ n), between 2 and 4 at these sizes. Saying merge sort always doubles, or ignoring the counts, misses why the factors differ from 4.",
  ],
  "algorithms-sort:a6": [
    "The sort must be stable: it must keep the original relative order of equal surnames. An unstable sort can swap same-surname pupils and change their year-group order. A stable merge sort costs extra memory for the merge array.",
    "Stability preserves the input order of records with equal keys, so same-surname pupils keep their year-group order. An unstable sort such as quicksort can reorder them. The cost of a stable merge sort is O(n) extra space. Claiming stability is about speed, or naming memory as a benefit, confuses the property with its trade-off.",
  ],
  "complexity:a1": [
    "Comparing every pair once is about n(n − 1)/2 ≈ n²/2 comparisons, so the class is O(n²). Doubling n gives (2n)² = 4n², roughly quadrupling the count.",
    "A pairwise comparison is quadratic: n(n − 1)/2, so O(n²), and doubling n multiplies the work by about 4. Saying the count doubles confuses linear growth with quadratic growth.",
  ],
  "complexity:a2": [
    "It can hide details such as building colours, road names or bend shapes because they do not change travel time. It must keep junctions, roads and travel times or distances, because the fastest-route query depends on them.",
    "Keep what the query needs (junctions, connections, costs) and hide what it does not (colours, names, scenery). Dropping travel times or connections changes the answer; keeping every detail defeats the abstraction.",
  ],
  "complexity:a3": [
    "Linear scan is O(n): up to 2,000,000 checks. Binary search is O(log n): about 21 comparisons for 2,000,000 sorted records. Choose binary search because the data are sorted and large; the linear scan suits only small or unsorted data.",
    "State the classes (O(n) and O(log n)) and use the input size: 2,000,000 sorted records means binary search takes about log₂(2,000,000) ≈ 21 comparisons against up to 2,000,000 for a scan. Forgetting the sorted precondition, or saying the scan is fine at this size, breaks the justification.",
  ],
  "complexity:a5": [
    "Halve until 1: 64 → 32 → 16 → 8 → 4 → 2 → 1, which is 6 iterations (log₂ 64 = 6).",
    "Count the halvings: 64, 32, 16, 8, 4, 2, then 1. That is 6 steps, equal to log₂ 64. Answering 64, 32 or 7 confuses the input with the number of halvings or counts the starting value twice.",
  ],
  "cybersecurity:a1": [
    "Hashing is the one-way process that stores a fingerprint of a password. (Encryption is reversible with a key.)",
    "A hash is one-way: used to check a password, not to recover it. Encryption can be reversed with a key, so naming it describes the wrong process; storing the plain password is not a fingerprint at all.",
  ],
  "cybersecurity:a2": [
    "Phishing tricks a person into entering credentials on a fake page.",
    "Phishing targets the human with a fake page or message. Malware or a worm is a software exploit, not deception, so naming those misses that the victim is fooled into typing the credentials.",
  ],
  "cybersecurity:a3": [
    "Threat: the attacker or credential-stuffing campaign. Vulnerability: password reuse on an account with access to pupil records. Defence: unique passwords plus MFA. Residual risk remains: MFA can be phished or a session stolen, and the account may have excess access.",
    "Separate the three: the threat is the attacker (or credential stuffing), the vulnerability is reused passwords plus that account's access, and the defence interrupts the route (unique passwords and MFA). Name a risk left after the defence, such as phished MFA or excess access. Claiming complete security or listing defences without the route loses marks.",
  ],
  "cybersecurity:a4": [
    "Pick one change tied to its route, e.g. patch the accounting software if the known flaw is exposed (a known hole is easier to exploit than guessing passwords); or add a password manager and MFA if the software is offline. State a remaining risk: unpatched software still allows phishing or a stolen laptop.",
    "Justify the change by the risk it reduces for a stated attacker route, not by cost or habit. Then name what remains: patching does not stop phishing or a stolen laptop, and MFA does not fix the unpatched flaw. Listing controls without linking them to a route, or claiming no risk remains, is not enough.",
  ],
  "databases-sql:a1": [
    "WHERE filters individual rows before grouping or returning them. (HAVING filters groups after GROUP BY.)",
    "WHERE runs on rows before grouping; HAVING runs on groups after aggregation. Picking HAVING, or naming ORDER BY, puts the filter at the wrong stage.",
  ],
  "databases-sql:a2": [
    "A primary key uniquely identifies each row in its own table. A foreign key references another table's primary key.",
    "The primary key is the table's own unique row identifier. A foreign key is a reference to another table, so naming it, or a column that only happens to be unique, misses the role.",
  ],
  "databases-sql:a3": [
    "SELECT name, tutor_group FROM students WHERE year_group = 9 AND art_grade < 60 ORDER BY name ASC;",
    "Project only the requested columns, filter with WHERE year_group = 9 AND art_grade < 60 (strict <, since 'below 60'), and sort by name. Using SELECT *, <= 60, or filtering in ORDER BY gives the wrong rows or columns.",
  ],
  "databases-sql:a4": [
    "student_id is a foreign key because it stores a primary key value of the students table (students.id). The database enforces referential integrity, rejecting an enrolment whose student_id does not exist in students.",
    "A foreign key is a column that references another table's primary key: student_id → students.id. Referential integrity means the database will not accept an enrolment pointing to a missing pupil. Calling it the primary key of enrolments confuses identity with reference.",
  ],
  "databases-sql:a5": [
    "Create a composite index on (customer_id, created_at): it narrows rows by customer first, then supplies created_at order for those rows, avoiding a scan and sort. Cost: every insert and update must also write or maintain the index, using extra time and storage.",
    "The index should match the filter column first and the sort column second: (customer_id, created_at). Name the read benefit (fewer rows scanned, order supplied) and the write cost (each insert or update maintains the index, plus storage). A single-column index on created_at does not narrow by customer, and ignoring the write cost misses the trade-off.",
  ],
};
