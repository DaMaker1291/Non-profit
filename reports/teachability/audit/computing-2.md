# Computing 2 — teachability audit

**Group:** computing-2  
**Reviewer:** OpenMind content audit (AI-assisted)  
**Method:** full dossier read; simulated first-time learner with the declared prerequisites; no teacher review, learner trial or learning outcome claimed.

## Result

Read **9** lessons. **8** require correction. **1** are internally audited. **0** are ready for qualified educator review.

The recurring defect is that the scored assessment often repeats the worked example or the representation. In this group that is exact: `recursion` a1 is a value recall, `complexity` a1/a2 repeat w2/w1 and a3 repeats r1, `binary-data` a2 is p2 (202), `networks` a3 is r1, `cybersecurity` a3 is r1, `databases-sql` a3 is a Python filter rather than SQL, `web-stack` a3 is r3, and `ai-basics` a3 is r1. The second recurring defect is a prerequisite check that tests the lesson's own target: `networks` d2 asks about IP addressing while the declared prerequisite is binary data.

## At a glance

| Concept | Stage | Total /51 | Essential below 2 | Status | Main defect |
| --- | ---: | ---: | --- | --- | --- |
| `recursion` | 3 | 43 | assessmentAlignment | correction-required | Assessment alignment: no scored item traces the stack (objective 1) or asks the learner to choose recursion versus iteration (objective 3); a1 is a value recall. |
| `complexity` | 3 | 41 | assessmentAlignment, stageAppropriateness | correction-required | Educational stage is misleading: GCSE/KS4 is claimed for formal Big-O classification and bounds, which belong to A-level/advanced study. |
| `binary-data` | 1 | 43 | assessmentAlignment | correction-required | Assessment alignment: a2 repeats p2, and no scored item asks the learner to add two bytes with carries; objective 2 is only partly tested by a3's overflow explanation. |
| `networks` | 2 | 42 | prerequisites, assessmentAlignment | correction-required | Prerequisite handling: d2 tests the lesson's target (what an IP address identifies) while only binary-data is declared. |
| `cybersecurity` | 2 | 43 | assessmentAlignment | correction-required | Assessment alignment: a3 repeats r1; objectives 1 and 3 have no scored item. |
| `databases-sql` | 3 | 43 | assessmentAlignment | correction-required | Assessment alignment: a3 is a Python filter, not SQL, and the assessment never asks for a SELECT query; the foreign-key and index objectives are unscored. |
| `web-stack` | 2 | 43 | assessmentAlignment | correction-required | Assessment alignment: a3 repeats r3; objectives 2 and 3 have no scored item. |
| `ai-basics` | 3 | 41 | accuracy, assessmentAlignment | correction-required | Subject accuracy: r3 says it tests a learned model but calls the rule-based classify from r1; no weights or training are present. |
| `statistics-data` | 2 | 44 | — | internally-audited | a3 repeats the summarise function from r1. |

A total is shown only for navigation. It is **not** a pass mark and does not average away a hard failure.

## recursion

**Stage 3.** Intended learner: A Key Stage 4 learner who can define and call functions and who has met the call stack in the functions lesson.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| accuracy | 3 | factorial(4) = 24, the unwind 1, 1, 2, 6 is correct, factorial(-1) is refused by the guard, and the directory walk distinguishes termination from stack depth. |
| objectives | 3 | Three measurable objectives: trace a recursive call stack, explain a reachable base case, and choose recursion or iteration with a reason. |
| prerequisites | 2 | Declares functions-code; d1 checks return values and d2 checks the call stack that the lesson then uses. No separate bridge is offered if d2 fails. |
| explanation | 3 | The Russian-doll hook and the pending-multiplication account explain why recursion works, not only what it is; the stack is introduced as the reason the result can return. |
| depth | 3 | Connects base cases, termination, stack depth, tail-call caution and the iteration trade-off. |
| workedExamples | 3 | w1 unwinds factorial(3) move by move; w2 separates logical termination from stack exhaustion in a directory tree. |
| guidedPractice | 3 | p1-p3 move from an empty-list base case to a negative guard to a 10,000-folder tree, with specific feedback. |
| independentPractice | 2 | a3 is a real code task, but a1 only asks for factorial(5) and no scored item asks the learner to trace a stack. |
| feedback | 2 | Guided feedback names the exact error; the short-answer assessment gives only a model answer, with no wrong-answer explanation. |
| misconceptions | 3 | m1 separates a self-call from a valid recursion; m2 gives a balanced recursion-versus-iteration choice. |
| assessmentAlignment | 1 | a1 asks for a value, a2 asks the name of the stopping case and a3 writes factorial; no scored item traces factorial(4) (objective 1) or chooses recursion versus iteration (objective 3). |
| transfer | 3 | The nested-bracket parser is a different structure and asks for a base case and an unsafe input. |
| retrieval | 3 | Three spaced items cover the base case, the stack and iteration. |
| stageAppropriateness | 3 | KS4 recursion, call stack and depth are appropriate; the Python is readable at this stage. |
| accessibility | 2 | Declares screen-reader, motor and dyslexia alternatives; no assistive-technology test is recorded. |
| teacherUsability | 1 | Objectives, answers and misconceptions are usable, but there is no suggested lesson structure, questions to ask or differentiation. |
| offline | 3 | All teaching, code and tests are local; no external resource. |

**Hard failures**

- Assessment alignment: no scored item traces the stack (objective 1) or asks the learner to choose recursion versus iteration (objective 3); a1 is a value recall.

**Strengths**

- The stack is taught through pending work, not as a definition.
- The parser transfer requires the same structure in a new setting.

**Defects**

- The scored assessment does not test the trace objective.
- The scored assessment does not test the recursion-versus-iteration objective.
- Short-answer feedback is model-answer only.
- No teacher guidance or assistive-technology test.

**Required fixes**

- Replace a1 with a factorial(4) trace that records the stack and the unwind.
- Add a scored choice between recursion and iteration for a deep linear task, with a reason.
- Add specific wrong-answer feedback to the short-answer items.
- Add teacher questions and a screen-reader test record.

**Simulated first-time learner walkthrough:** The dolls and the factorial trace make the stack visible. The first loss is the assessment: it asks for a value and a name, never for the trace the lesson taught, so a learner can pass without demonstrating the main objective.

## complexity

**Stage 3.** Intended learner: A Key Stage 4 learner who can trace loops and has met merge sort and functions; formal Big-O is new.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| accuracy | 3 | pair_count(4) = 16, halving_steps(16) = 4, the binary-search trace finds 23 in three comparisons, and n + n² is correctly reduced to O(n²). |
| objectives | 3 | Three measurable objectives: classify growth, use decomposition and abstraction, and choose an algorithm at a stated input size. |
| prerequisites | 2 | Declares algorithms-sort and functions-code; d1 checks the merge-sort n log n argument and d2 checks a return value. |
| explanation | 3 | Explains decomposition, abstraction, counting dominant operations and why the input range decides the acceptable class. |
| depth | 3 | Connects data-model cost, time and space, constants at small n and the limits of Big-O. |
| workedExamples | 3 | w1 and w2 count linear and binary search; w3 adds n + n² and keeps the dominant term. |
| guidedPractice | 3 | p1-p3 cover halving, nested loops and an abstraction choice with specific feedback. |
| independentPractice | 2 | a1 and a2 repeat w2 and w1; a3 repeats r1; no independent item asks for decomposition or an algorithm choice. |
| feedback | 2 | Guided feedback is specific; the short-answer assessment gives model answers only, with no wrong-answer explanation. |
| misconceptions | 3 | m1 corrects 'O(n²) means exactly n² operations'; m2 explains why hardware cannot rescue exponential growth. |
| assessmentAlignment | 1 | a1 and a2 repeat w2 and w1; a3 repeats r1; objective 2 (decomposition/abstraction) and objective 3 (choose an algorithm at a stated size) have no scored item. |
| transfer | 3 | The 25-stop delivery problem requires recognising factorial growth and the optimality trade-off. |
| retrieval | 3 | Three spaced items cover O(1), adding passes and space cost. |
| stageAppropriateness | 1 | The lesson declares GCSE/KS4 but teaches formal Big-O classes and bounds. That is A-level/advanced content, so the stage claim is misleading. |
| accessibility | 2 | Declares generic screen-reader, motor and dyslexia alternatives; no assistive-technology test. |
| teacherUsability | 1 | No suggested structure, questions, expected responses or differentiation. |
| offline | 3 | All code and teaching are local. |

**Hard failures**

- Educational stage is misleading: GCSE/KS4 is claimed for formal Big-O classification and bounds, which belong to A-level/advanced study.
- Assessment alignment: a1/a2 repeat w2/w1 and a3 repeats r1; objective 2 and objective 3 have no scored item.

**Strengths**

- The opening search comparison makes growth tangible before notation.
- The input-size argument links complexity to an engineering decision.

**Defects**

- The stage claim is too low for the formal notation.
- The assessment repeats all three worked/represented tasks.
- Decomposition and algorithm choice are taught but unscored.
- No teacher guidance or assistive-technology test.

**Required fixes**

- Relabel as A-level, or rewrite the objective as a qualitative GCSE comparison without formal Big-O.
- Replace the repeated assessment items and add a decomposition task and an algorithm-choice task.
- Add wrong-answer feedback and teacher guidance.

**Simulated first-time learner walkthrough:** The two search programs make the growth difference concrete. A GCSE learner then meets O(n log n) and asymptotics without the notation being taught, and the assessment repeats the examples rather than checking the decomposition and choice objectives.

## binary-data

**Stage 1.** Intended learner: A Key Stage 3 to GCSE learner who knows denary place value and powers of ten but is new to binary and hexadecimal.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| accuracy | 3 | 156 = 1001 1100, 202 = 1100 1010, 1011 0110 + 0010 1101 = 1110 0011 (227), 9C, 2^8 = 256 and the byte range 0–255 are correct. |
| objectives | 3 | Three measurable objectives: convert between binary and denary, add with carries and explain overflow, and explain hexadecimal and encoding. |
| prerequisites | 2 | Declares number-bases; d1 checks denary place value and d2 checks 10^3, both used by the lesson. |
| explanation | 3 | Builds bit, byte, place value, carries, overflow and encoding from the pattern, and keeps pattern, value and meaning separate. |
| depth | 3 | Covers conversion both ways, binary addition, overflow, hexadecimal and character/image/sound encoding. |
| workedExamples | 3 | w1 converts 156 and checks it; w2 adds 182 + 45 and explains each carry and the denary check. |
| guidedPractice | 3 | p1-p3 cover conversion, 202 and a four-bit overflow, with specific feedback. |
| independentPractice | 2 | a1, a3 and a5 are substantial, but a2 repeats p2 exactly (202) and no scored item asks for a full binary addition with carries. |
| feedback | 2 | Guided feedback names the column error; short-answer assessment gives model answers only. |
| misconceptions | 3 | m1 binary 10, m2 hexadecimal storage and m3 the byte range; each explains why the belief fails. |
| assessmentAlignment | 1 | a2 repeats p2; objective 2's addition procedure is not scored (a3 only explains overflow); conversion and hexadecimal are covered. |
| transfer | 3 | The 300 sensor reading asks for the low byte, the incorrect 44 and a safe response. |
| retrieval | 3 | Three spaced items cover place values, two hexadecimal digits and the byte range. |
| stageAppropriateness | 3 | KS3-GCSE and the pace fit the declared stage. |
| accessibility | 2 | Four alternatives include screen-reader, dyslexia, colour-vision and motor; no assistive-technology test. |
| teacherUsability | 1 | No lesson structure, questions to ask or differentiation. |
| offline | 3 | All code and teaching are local. |

**Hard failures**

- Assessment alignment: a2 repeats p2, and no scored item asks the learner to add two bytes with carries; objective 2 is only partly tested by a3's overflow explanation.

**Strengths**

- The pattern, value and meaning separation is explicit and sustained.
- The binary-addition worked example checks the result in denary.

**Defects**

- a2 is the same 202 conversion as p2.
- The addition objective lacks a scored addition task.
- Short-answer feedback is model-answer only.
- No teacher guidance or assistive-technology test.

**Required fixes**

- Replace a2 with a new conversion and add a full binary-addition item with carries, including one overflow.
- Add wrong-answer feedback to the short answers.
- Add teacher questions and differentiation, and an accessibility test record.

**Simulated first-time learner walkthrough:** The place-value and carry explanations are followable. The first loss is the assessment: it repeats 202 and never asks for the addition the lesson taught, so a learner can pass without performing the carry procedure.

## networks

**Stage 2.** Intended learner: A Key Stage 4 learner who knows binary data and is new to packets, DNS, HTTP and latency.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| accuracy | 3 | Packets, IP best effort, TCP ordering, DNS hierarchy, latency/jitter/bandwidth and the DNS → TCP → TLS → HTTP trace are correct. |
| objectives | 3 | Three measurable objectives: packet addressing/reassembly, latency versus bandwidth, and a DNS/HTTP trace. |
| prerequisites | 1 | Declares binary-data, but d2 asks what an IP address identifies. That is the networks lesson's target, not binary data, so the check cannot serve as a prerequisite route. |
| explanation | 3 | Separates packet addressing, transport reliability, DNS and latency/bandwidth with concrete symptoms. |
| depth | 3 | Covers IP/TCP/UDP, DNS caching, jitter and the diagnostic order. |
| workedExamples | 3 | w1 identifies sequence positions and TCP recovery; w2 distinguishes latency from bandwidth with a measured decision. |
| guidedPractice | 3 | p1-p3 cover DNS, reordering and a 1 Gbit/s call, with specific feedback. |
| independentPractice | 2 | a1 and a2 are definitions; a3 repeats r1 exactly; no independent item traces a request or diagnoses latency. |
| feedback | 2 | Guided feedback is specific; short-answer assessment gives model answers only. |
| misconceptions | 3 | m1 fixed route and m2 more bandwidth; both explain why the belief fails. |
| assessmentAlignment | 1 | a1 DNS and a2 packet; a3 repeats r1; objective 2 (latency/bandwidth) and objective 3 (DNS/HTTP trace) have no scored item. |
| transfer | 3 | The rural clinic separates a bulk record from a live call and asks for a routing/priority change. |
| retrieval | 3 | Three spaced items cover IP, TCP sequence numbers and latency versus bandwidth. |
| stageAppropriateness | 3 | KS4 networks and the packet/TCP model are appropriate. |
| accessibility | 2 | Generic screen-reader, motor and dyslexia alternatives; no assistive-technology test. |
| teacherUsability | 1 | No suggested structure, questions or differentiation. |
| offline | 3 | All code and teaching are local. |

**Hard failures**

- Prerequisite handling: d2 tests the lesson's target (what an IP address identifies) while only binary-data is declared.
- Assessment alignment: a3 repeats r1, and objectives 2 and 3 have no scored item.

**Strengths**

- The packet and layer model explains symptoms rather than listing terms.
- Latency and bandwidth are separated with a real diagnostic decision.

**Defects**

- d2 is a target check, not a prerequisite check.
- a3 is the same packetize/reassemble code as r1.
- Latency, bandwidth and the HTTP trace are unscored.
- No teacher guidance or assistive-technology test.

**Required fixes**

- Replace d2 with a binary-data prerequisite and add a short IP-addressing bridge.
- Add a latency/bandwidth diagnosis and a DNS/HTTP order item; replace a3 with a new reassembly case.
- Add wrong-answer feedback and teacher guidance.

**Simulated first-time learner walkthrough:** The packet and layer explanations are clear. The first loss is d2, which asks the learner to define the IP address the lesson has not taught, and the assessment then repeats the code instead of testing the two diagnostic objectives.

## cybersecurity

**Stage 2.** Intended learner: A Key Stage 4 learner who knows how DNS resolves a name and how an AND condition works.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| accuracy | 3 | Threat/vulnerability/defence, salted slow hashes versus encryption, parameterised SQL and residual risk are correct. |
| objectives | 3 | Three measurable objectives: distinguish threat, vulnerability and defence; hash versus encryption; and choose a proportionate defence with residual risk. |
| prerequisites | 2 | Declares networks and logic-maths; d1 checks DNS and d2 checks AND, both used. |
| explanation | 3 | Builds the attack path, the hashing/encryption distinction and the input trust boundary; residual risk is explicit. |
| depth | 3 | Covers threat modelling, salts, slow hashes, injection, least privilege and layered controls. |
| workedExamples | 3 | w1 justifies salted slow hashing; w2 explains SQL injection and parameterisation. |
| guidedPractice | 3 | p1-p3 cover password reuse, salts and a disproportionate email block, with specific feedback. |
| independentPractice | 2 | a1 and a2 are definitions; a3 repeats r1 exactly; no independent item asks for a proportionate defence or residual risk. |
| feedback | 2 | Guided feedback is specific; short-answer assessment gives model answers only. |
| misconceptions | 3 | m1 hash/encryption and m2 firewall-only; both explain why the belief fails. |
| assessmentAlignment | 1 | a1 hashing and a2 phishing; a3 repeats r1; objective 1 (classify threat/vulnerability/defence) and objective 3 (proportionate defence/residual risk) are not scored. |
| transfer | 3 | The charity laptop asks for ranked controls and the residual risk after both. |
| retrieval | 3 | Three spaced items cover threat/vulnerability, salting and parameterised SQL. |
| stageAppropriateness | 3 | KS4 security concepts are appropriate. |
| accessibility | 2 | Generic screen-reader, motor and dyslexia alternatives; no assistive-technology test. |
| teacherUsability | 1 | No suggested structure, questions or differentiation. |
| offline | 3 | All code and teaching are local. |

**Hard failures**

- Assessment alignment: a3 repeats r1; objectives 1 and 3 have no scored item.

**Strengths**

- The attack-path model replaces a glossary with a causal chain.
- Residual risk is named in every control discussion.

**Defects**

- a3 is the same password_problem function as r1.
- Threat/vulnerability/defence classification is unscored.
- Proportionate defence and residual risk are unscored.
- No teacher guidance or assistive-technology test.

**Required fixes**

- Add a scenario that asks the learner to label threat, vulnerability and defence, and a second that chooses a control and names residual risk.
- Replace a3 with a new security function or a parameterised-query task.
- Add wrong-answer feedback and teacher guidance.

**Simulated first-time learner walkthrough:** The phishing hook and hash/encryption explanation are clear. The first loss is the assessment, which tests names and repeats the policy function rather than the risk judgement the objectives name.

## databases-sql

**Stage 3.** Intended learner: A Key Stage 4 learner who knows key-value lookup and unique identifiers and is new to relational tables and SQL.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| accuracy | 3 | SELECT/WHERE/ORDER BY, primary and foreign keys, inner versus left join and index selectivity/write cost are correct. |
| objectives | 3 | Three measurable objectives: write a SELECT with filtering and projection, explain primary/foreign keys, and choose an index with the read/write trade-off. |
| prerequisites | 2 | Declares dictionaries; d1 checks key-value lookup and d2 checks unique identifiers, both used. |
| explanation | 3 | Explains tables and keys, logical query order, join types and index write cost. |
| depth | 3 | Covers normalisation, joins, filtering, indexes and selectivity. |
| workedExamples | 3 | w1 writes and orders a query; w2 explains why an enrolment stores a foreign key. |
| guidedPractice | 3 | p1-p3 cover WHERE versus HAVING, left join and low selectivity. |
| independentPractice | 2 | a1 and a2 are definitions; a3 is a Python filter, not a SQL query; no item asks for a SELECT, join or index. |
| feedback | 2 | Guided feedback is specific; short-answer assessment gives model answers only. |
| misconceptions | 3 | m1 SELECT * and m2 primary/foreign key; both explain why the belief fails. |
| assessmentAlignment | 1 | a1 names WHERE and a2 names primary key; a3 is a Python filter and does not test SQL; objective 1 (write a SELECT), the foreign-key explanation and the index choice are not scored. |
| transfer | 3 | The 40-million-record report asks for a composite index and the write cost. |
| retrieval | 3 | Three spaced items cover WHERE, foreign keys and index write cost. |
| stageAppropriateness | 3 | KS4 SQL and relational concepts are appropriate. |
| accessibility | 2 | Generic screen-reader, motor and dyslexia alternatives; no assistive-technology test. |
| teacherUsability | 1 | No suggested structure, questions or differentiation. |
| offline | 3 | All SQL and teaching are local. |

**Hard failures**

- Assessment alignment: a3 is a Python filter, not SQL, and the assessment never asks for a SELECT query; the foreign-key and index objectives are unscored.

**Strengths**

- The logical query order is separated from the written order.
- Indexes are taught as a read/write trade-off, not a free speed-up.

**Defects**

- No scored SQL query is written.
- a3 assesses a Python filter instead of SQL.
- Foreign keys and indexes are taught but unscored.
- No teacher guidance or assistive-technology test.

**Required fixes**

- Add a written SELECT with WHERE and ORDER BY, a primary/foreign-key explanation and an index choice.
- Replace a3 with a SQL or query-plan task; do not assess a Python filter as SQL.
- Add wrong-answer feedback and teacher guidance.

**Simulated first-time learner walkthrough:** The schema and query-order explanations are clear. The first loss is the assessment, which never asks the learner to write the SELECT the lesson taught and instead marks a Python filter as if it were SQL.

## web-stack

**Stage 2.** Intended learner: A Key Stage 4 learner who knows what a network request is and is new to HTML, CSS, JavaScript, HTTP and the client-server boundary.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| accuracy | 3 | HTML/CSS/JavaScript roles, the DOM, HTTP methods and statuses, the client-server trust boundary and server validation are correct. |
| objectives | 3 | Three measurable objectives: separate structure, presentation and behaviour; trace an HTTP request/response; and explain client versus server validation. |
| prerequisites | 2 | Declares networks; d1 asks what an HTTP request travels over and what the server returns, which the networks lesson covers in its HTTP trace; d2 checks IP/DNS. |
| explanation | 3 | Separates the three languages, the request message, the trust boundary and server authority. |
| depth | 3 | Covers the DOM, methods and statuses, caching/rendering and the security consequence of client validation. |
| workedExamples | 3 | w1 traces GET /topics; w2 explains why client validation is not enough. |
| guidedPractice | 3 | p1-p3 cover HTML, 404 and native button semantics. |
| independentPractice | 2 | a1 and a2 are definitions; a3 repeats r3 exactly; no independent request trace or validation item. |
| feedback | 2 | Guided feedback is specific; short-answer assessment gives model answers only. |
| misconceptions | 3 | m1 language roles and m2 client validation; both explain why the belief fails. |
| assessmentAlignment | 1 | a1 HTML and a2 server; a3 repeats r3; objective 2 (HTTP request/response trace) and objective 3 (client versus server validation) have no scored item. |
| transfer | 3 | The edited screenshot/results page asks about server authority and audit. |
| retrieval | 3 | Three spaced items cover the DOM, server validation and 401. |
| stageAppropriateness | 3 | KS4 web concepts are appropriate. |
| accessibility | 2 | Generic screen-reader, motor and dyslexia alternatives; no assistive-technology test. |
| teacherUsability | 1 | No suggested structure, questions or differentiation. |
| offline | 3 | All code and teaching are local. |

**Hard failures**

- Assessment alignment: a3 repeats r3; objectives 2 and 3 have no scored item.

**Strengths**

- The button hook makes the three languages one interaction.
- The client-server boundary is framed as a trust boundary, not a diagram.

**Defects**

- a3 is the same render_rows function as r3.
- The HTTP trace is taught but unscored.
- Client versus server validation is taught but unscored.
- No teacher guidance or assistive-technology test.

**Required fixes**

- Add a request/response ordering item and a client/server validation scenario; replace a3 with a new render or fetch case.
- Add wrong-answer feedback and teacher guidance.

**Simulated first-time learner walkthrough:** The button/DOM hook and trust-boundary explanation are clear. The first loss is the assessment, which repeats the render function and never tests the HTTP or validation objectives.

## ai-basics

**Stage 3.** Intended learner: A Key Stage 4 learner who can reason about nested loops and averages and is new to machine learning.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| accuracy | 1 | The prose on rules versus learned models, train/test, leakage and error costs is correct, but r3 labels itself a test set for a learned model and calls classify(links, subject), the hand-written rule from r1. There are no weights or training, so the representation teaches a false equivalence. |
| objectives | 3 | Three measurable objectives: distinguish a rule from a learned model; explain training data, features, labels and generalisation; and identify false positives and negatives with their costs. |
| prerequisites | 2 | Declares complexity and statistics; d1 checks nested-loop growth and d2 checks averages, both used. |
| explanation | 3 | Explains the shift from written rules to fitted weights, overfitting, leakage, bias and threshold costs. |
| depth | 3 | Covers training/test, features and labels, leakage, bias, confusion-matrix costs and deployment judgement. |
| workedExamples | 3 | w1 applies a rule-based urgency classifier; w2 chooses a threshold from labelled scores and classifies 0.55. |
| guidedPractice | 3 | p1-p3 cover rule versus learned, overfitting and false negatives, with specific feedback. |
| independentPractice | 2 | a1 and a2 are definitions; a3 repeats r1's rule-based classifier; no item tests a learned model, threshold or error cost. |
| feedback | 2 | Guided feedback is specific; short-answer assessment gives model answers only. |
| misconceptions | 3 | m1 anthropomorphism and m2 more data always helps; both explain why the belief fails. |
| assessmentAlignment | 1 | a1 training data and a2 false positive; a3 repeats r1; objective 1 (distinguish rule versus learned) and objective 3 (cost of both errors) are not scored. |
| transfer | 3 | The clinic's 92% model asks for confusion-matrix costs and a deployment measurement. |
| retrieval | 3 | Three spaced items cover feature/label, train/test and bias. |
| stageAppropriateness | 3 | KS4 AI concepts are appropriate; the lesson avoids claiming the model understands. |
| accessibility | 2 | Generic screen-reader, motor and dyslexia alternatives; no assistive-technology test. |
| teacherUsability | 1 | No suggested structure, questions or differentiation. |
| offline | 3 | All code and teaching are local. |

**Hard failures**

- Subject accuracy: r3 says it tests a learned model but calls the rule-based classify from r1; no weights or training are present.
- Assessment alignment: a3 repeats r1, and objectives 1 and 3 have no scored item.

**Strengths**

- The spam hook makes the cost of different errors concrete.
- Threshold, leakage and bias are explained as human decisions.

**Defects**

- r3's 'test set' runs the hand-written rule, not a learned model.
- a3 repeats the rule-based classifier.
- Rule versus learned and error costs are unscored.
- No teacher guidance or assistive-technology test.

**Required fixes**

- Replace r3 with a learned-model test using a weight/threshold function, or relabel it as a rule test and add a separate learned-model trace.
- Add an item distinguishing rule from learned and an item costing a false positive versus a false negative; replace a3.
- Add wrong-answer feedback and teacher guidance.

**Simulated first-time learner walkthrough:** The spam hook and overfitting explanation are clear. The first loss is r3: the 'test set' runs the hand-written rule, so a beginner would learn that a rule is a model and would not see what a learned boundary is.

## statistics-data

**Stage 2.** Intended learner: A Key Stage 4 learner who can compute a mean and traverse a list and is learning to analyse data critically.

**Status:** `internally-audited`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| accuracy | 3 | Mean 7 and median 7 for 4, 6, 8, 10; mean 29.6, median 12 and range 90 for 10, 12, 12, 14, 100; the 16.7% chart difference and empty-list handling are correct. |
| objectives | 3 | Three measurable objectives: compute and interpret summaries, write a summarising program, and identify a sampling bias or misleading chart. |
| prerequisites | 2 | Declares averages and lists; d1 checks the mean/empty case and d2 checks traversal, both used. |
| explanation | 3 | Explains mean, median and range, shape, outliers, sampling and correlation versus causation. |
| depth | 3 | Covers summary choice, chart distortion, outliers and the limits of sampling and causal claims. |
| workedExamples | 3 | w1 computes mean and median 7; w2 compares 29.6 and 12 and investigates the 100. |
| guidedPractice | 3 | p1-p3 cover an even median, a mean/median gap and a truncated axis. |
| independentPractice | 2 | a1, a2 and a4 are independent, but a3 repeats r1's summarise function exactly; the code is copied rather than newly written. |
| feedback | 2 | Guided feedback is specific; short-answer assessment gives model answers only. |
| misconceptions | 3 | m1 mean always best and m2 large sample; both explain why the belief fails. |
| assessmentAlignment | 2 | a1 mean, a2 range, a3 code mean/median and a4 chart bias cover the three objectives; a3 repeats r1, so it is not independent. |
| transfer | 3 | The app's self-selected 78% asks for selection/survivor bias and a comparison group. |
| retrieval | 3 | Three spaced items cover median choice, range and sample bias. |
| stageAppropriateness | 3 | KS4 data analysis is appropriate. |
| accessibility | 2 | Generic screen-reader, motor and dyslexia alternatives; no assistive-technology test. |
| teacherUsability | 1 | No suggested structure, questions or differentiation. |
| offline | 3 | All code and teaching are local. |

**Hard failures**

- None.

**Strengths**

- The two-classes hook makes the mean's lost shape visible.
- The outlier is investigated rather than silently deleted.

**Defects**

- a3 repeats the summarise function from r1.
- Short-answer feedback is model-answer only.
- No teacher guidance or assistive-technology test.

**Required fixes**

- Replace a3 with a new dataset or require an additional measure such as the range and a written interpretation.
- Add wrong-answer feedback and teacher guidance.
- Record an assistive-technology test before claiming accessibility.

**Simulated first-time learner walkthrough:** The two-classes hook and the 100 outlier make the mean/median distinction concrete. The first loss is a3, which asks the learner to copy the representation's function, so it does not show that the learner can apply the summary to a new dataset.

## What this is, and is not

This is an AI-assisted desk audit of the actual teaching text. It is not a teacher review, a learner trial, or evidence that pupils learn. No lesson has an educator review or learner-testing record. The `internally-audited` status means every dimension was scored with no hard failure; it does not mean the lesson is approved or finished.

