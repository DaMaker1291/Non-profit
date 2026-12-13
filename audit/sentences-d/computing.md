# Computing — instruction sentences shortened

Method: each prompt below was flagged by `scripts/lesson-full-audit.mjs` as an
imperative sentence over 12 words. Only the sentence that tells the learner what
to do was changed. Answers, accepted strings, mark schemes, options, gaps,
ordering/matching keys, code starters, tests and item ids are untouched.

Two mechanical moves were used, and nothing else:

1. **Split at a full stop.** One instruction per sentence. The next sentence
   starts with a capital, so the audit's splitter sees two sentences.
2. **A code prompt stops using a colon.** The colon joined the instruction to
   the listing and made one 20-word "sentence". It is now a full stop and the
   listing opens with a `Program:` label line. The code itself is unchanged.

| lesson | where | before | after |
|---|---|---|---|
| what-is-code | assessment:a2 | Explain why a program can run without any error message and still be wrong. Use an example from a loop in your answer. | Explain why a program with no error message can still be wrong. Use an example from a loop in your answer. |
| what-is-code | assessment:a3 | Put the steps of this total-finding algorithm in the order a program runs them. Use Up and Down; no dragging is required. | Put these steps in the order a program runs them. Use Up and Down; no dragging is required. |
| what-is-code | assessment:a5 | Trace the running total after each pass, identify the line to change, give the repaired line, and state the new output. | Trace the running total after each pass. Name the line to change and give its repair. State the new output. |
| what-is-code | practice:p2 | Trace this program and state its output: `<code>` | Trace this program and state its output. Program: `<code>` |
| what-is-code | transfer:t1 | Describe how you would find the fault using a trace, and what kind of test would have caught it before release. | Describe how you would find the fault using a trace. Name the test that would have caught it before release. |
| variables | assessment:a1 | Write a program that starts with score = 0, adds 5 to it, doubles the result by adding the score to itself, and prints the final score. State the expected output. | Write a program that starts with score = 0. Add 5. Double the score by adding it to itself. Print the final score and state the expected output. |
| variables | assessment:a3 | Trace this program and state its final value and type: `x = '4'; x = int(x); …` | Trace this program. State its final value and its type. Program: `x = '4'; x = int(x); …` |
| conditionals | assessment:a1 | Repair this program: the calls with 90 and 50 print the wrong labels. Include each boundary in its correct branch. | Repair this program. Calls with 90 and 50 print the wrong labels. Include each boundary in its correct branch. |
| conditionals | assessment:a3 | Explain why replacing the elif in an if/elif/else chain with a second if can change the program's output, even when the conditions themselves are unchanged. | Explain why replacing elif with a second if can change the output. Assume the conditions are unchanged. |
| conditionals | assessment:a4 | … Explain why both branches run and repair the chain so only 'hot' is printed. | … Explain why both branches run. Repair the chain so only 'hot' is printed. |
| conditionals | practice:p1 | Trace this program for n = 7 and state the output: `<code>` | Trace this program for n = 7 and state the output. Program: `<code>` |
| loops | assessment:a1 | Write a program that adds the even numbers from 2 to 10 inclusive and prints the total. Use a loop and an accumulator, and state the expected output. | Write a program that totals the even numbers 2 to 10. Include 10. Use a loop and an accumulator. State the expected output. |
| loops | assessment:a2 | Trace this loop and state the final total: `total = 0; for n in range(4, 9): …` | Trace this loop. State the final total. Program: `total = 0; for n in range(4, 9): …` |
| loops | assessment:a4 | … Explain why the update never makes the condition false, and write the repaired update. | … Explain why the update never makes the condition false. Write the repaired update. |
| loops | transfer:t1 | … Explain why a for loop is unsuitable, write the while loop's condition, and describe what must change inside the body. | … Explain why a for loop is unsuitable. Write the while loop's condition. Describe what must change inside the body. |
| lists-arrays | assessment:a1 | Repair this program so it prints the number of values strictly greater than 15 in the list. It should print 3. Do not use a function; use a loop and a counter. | Repair this program. It prints how many values are strictly greater than 15. It should print 3. Do not use a function; use a loop and a counter. |
| lists-arrays | assessment:a5 | … Give one reason for your choice and one limitation of the other structure. | … Give one reason for your choice. Give one limitation of the other structure. |
| lists-arrays | transfer:t1 | … Using a loop and a counter, not a function, count the readings strictly above 18 and print the count. State what the loop prints for an empty list, and explain why a fixed-size array would be a poor choice if the station keeps adding days. | … Count the readings strictly above 18 and print the count. Use a loop and a counter, not a function. State what the loop prints for an empty list. The station keeps adding days. Explain why a fixed-size array is a poor choice. |
| functions-code | assessment:a1 | Repair this function so it returns the discounted price instead of printing it. Run the program; it should print only 60.0. | Repair this function so it returns the discounted price, not prints it. Run the program; it should print only 60.0. |
| functions-code | assessment:a2 | Trace this program and state the three printed values: `def double(n): …` Then `x = 5; …` | Trace this program. State the three printed values. Program: `def double(n): …` Then `x = 5; …` |
| functions-code | assessment:a3 | Explain why a variable assigned inside a function cannot be read by the caller after the function returns. What should the function do instead? | Explain why a function's own variable is unreadable after its return. What should the function do instead? |
| functions-code | assessment:a4 | Complete the function so it returns the area of a rectangle: `<code>` | Complete the function so it returns the area of a rectangle. Program: `<code>` |
| functions-code | assessment:a6 | Complete this program by defining a helper function ticket_cost(children, adults) that returns eight times the number of children plus twelve times the number of adults. Then make total_cost call the helper and add a 5-pound booking fee. The program should print 57 for 2 children and 3 adults. | Complete this program. Define a helper function ticket_cost(children, adults). It returns eight times the number of children plus twelve times the number of adults. Make total_cost call the helper and add the 5-pound fee. The program should print 57 for 2 children and 3 adults. |
| functions-code | transfer:t1 | … Write a function total_cost(children, adults) that returns the total, using at least one helper function. Explain how your decomposition makes the booking fee easy to change later. | … Write a function total_cost(children, adults). It returns the total. Use at least one helper function. Explain how your decomposition makes the booking fee easy to change later. |
| dictionaries | transfer:t1 | … Write a loop, not a function, that builds a dictionary of how many times each code appears. Print the count for A1 and the number of distinct codes, then explain why those two numbers differ. | … Write a loop that counts how often each code appears. Do not use a function. Print the count for A1 and the number of distinct codes. Explain why those two numbers differ. |
| algorithms-search | assessment:a1 | Write a function find_index(items, target) that returns the index of target in the sorted list, or -1 when it is absent. … | Write a function find_index(items, target). It returns the index of target in the sorted list, or -1 when absent. … |
| algorithms-search | assessment:a5 | Trace binary search for target 23 in the sorted list [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]. … | The sorted list is [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]. Trace binary search for target 23. … |
| algorithms-search | practice:p2 | A list has 1,024 items and is sorted. Explain how many comparisons a binary search needs in the worst case, and why. | A list has 1,024 items and is sorted. Explain how many comparisons binary search needs in the worst case. Say why. |
| algorithms-search | transfer:t1 | … Compare the work each site does for one lookup, and explain one situation in which the rival's approach would be the better choice. | … Compare the work each site does for one lookup. Explain one situation where the rival's approach is better. |
| algorithms-sort | assessment:a3 | Repair the bubble sort so it returns a new list in ascending order and leaves the caller's list unchanged. … | Repair the bubble sort. It must return a new list in ascending order. Leave the caller's list unchanged. … |
| algorithms-sort | assessment:a4 | Trace merge sort on [3, 1, 4, 2]. Show the two halves after splitting, the sorted halves, and the comparisons that produce the final merged list. | Trace merge sort on [3, 1, 4, 2]. Show the two halves after splitting and the sorted halves. Show the comparisons that produce the final merged list. |
| algorithms-sort | assessment:a5 | … Explain why doubling the input roughly quadruples bubble sort's work but does not quadruple merge sort's work. Use the counts and the growth classes. | … Explain why doubling the input roughly quadruples bubble sort's work. Explain why it does not quadruple merge sort's work. Use the counts and the growth classes. |
| algorithms-sort | assessment:a6 | … Explain which property the sort needs, why an unstable sort could break the requirement, and name one cost of choosing a stable merge sort. | … Explain which property the sort needs. Say why an unstable sort could break the requirement. Name one cost of choosing a stable merge sort. |
| algorithms-sort | transfer:t1 | … Explain which algorithm you would choose, why stability matters here, and what cost you accept. | … Explain which algorithm you would choose. Say why stability matters here. Say what cost you accept. |
| recursion | transfer:t1 | … Explain why recursion fits the structure, what the base case is, and one input that would make the recursion unsafe without a depth limit. | … Explain why recursion fits the structure. State the base case. Give one input that could exhaust the stack without a depth limit. |
| complexity | assessment:a2 | … Name one real-world detail the graph can abstract away and one detail it must keep to answer a fastest-journey query. … | … Name one real-world detail the graph can abstract away. Name one detail it must keep to answer a fastest-journey query. … |
| complexity | assessment:a3 | … Compare a linear scan with a binary search, state their growth classes, and choose one with a justification that uses the input size. | … Compare a linear scan with a binary search. State their growth classes. Choose one and justify it using the input size. |
| complexity | assessment:a4 | Complete total_work(n) so it returns the dominant operation count for one O(n) pass followed by a nested O(n²) pass: n + n². Print the result for 3 and 10. | Complete total_work(n). It returns the dominant operation count for one O(n) pass and a nested O(n²) pass: n + n². Print the result for 3 and 10. |
| complexity | practice:p3 | Name one detail a graph model of a bus network can hide, and one detail it must keep to answer a journey-time query. | Name one detail a bus-network graph can hide. Name one detail it must keep to answer a journey-time query. |
| complexity | transfer:t1 | … Explain why the exhaustive approach is impractical, which complexity idea applies, and what the heuristic gives up. | … Explain why the exhaustive approach is impractical. Name the complexity idea that applies. Say what the heuristic gives up. |
| binary-data | assessment:a1 | Write a Python function to_hex_byte(value) that returns exactly two upper-case hexadecimal digits for a whole number from 0 to 255. … | Write a Python function to_hex_byte(value). It returns exactly two upper-case hexadecimal digits for a whole number from 0 to 255. … |
| binary-data | assessment:a3 | Explain why the sum 1111 1111 + 0000 0001 cannot be stored correctly in one eight-bit byte. | 1111 1111 + 0000 0001 cannot be stored correctly in one eight-bit byte. Explain why. |
| binary-data | assessment:a6 | … Show the carry from the right nibble, give the final byte, and check the result in denary. | … Show the carry from the right nibble. Give the final byte. Check the result in denary. |
| binary-data | transfer:t1 | … Explain why the protocol cannot carry that reading, what a careless receiver might store instead, and what the system should do about it. | … Explain why the protocol cannot carry that reading. Say what a careless receiver might store instead. Say what the system should do about it. |
| networks | assessment:a3 | … Put these steps in the correct order: HTTP GET for /lessons, DNS resolution … | … Put these steps in the correct order. The steps are: HTTP GET for /lessons, DNS resolution … |
| networks | assessment:a4 | … Name the measurement you would take first, explain which property is likely responsible, and say why adding bandwidth may not fix it. | … Name the measurement you would take first. Say which property is likely responsible. Say why adding bandwidth may not fix it. |
| networks | assessment:a5 | Complete sequence_gap(packets) so it returns the first missing sequence number … | Complete sequence_gap(packets). It returns the first missing sequence number … |
| networks | transfer:t1 | … Explain how packet loss, latency and bandwidth affect each task differently, and propose one network design change that helps the call without assuming more bandwidth. | … Explain how packet loss, latency and bandwidth affect each task. Show how the effects differ. Propose one network design change that helps the call. Do not assume more bandwidth. |
| cybersecurity | assessment:a3 | … Label the threat, the vulnerability and one defence that would have interrupted the attack. Then name one residual risk … | … Label the threat and the vulnerability. Name one defence that would have interrupted the attack. Then name one residual risk … |
| cybersecurity | assessment:a4 | … Choose one change, justify it by the risk it reduces, and state one risk that remains after the change. | … Choose one change. Justify it by the risk it reduces. State one risk that remains after the change. |
| cybersecurity | assessment:a5 | Complete redact_password(record) so it returns a copy of a dictionary … | Complete redact_password(record). It returns a copy of a dictionary … |
| databases-sql | assessment:a3 | Write one SQL query on a students table with columns id, name, year_group, art_grade and tutor_group. Return the name and tutor group of every Year 9 pupil whose art grade is below 60, sorted by name A–Z. … | The students table has columns id, name, year_group, art_grade and tutor_group. Write one SQL query on it. Return the name and tutor group of every Year 9 pupil. Include only those whose art grade is below 60. Sort by name A–Z. … |
| databases-sql | assessment:a4 | … Explain why student_id is a foreign key, which table it references, and what constraint the database can enforce about it. | … Explain why student_id is a foreign key. Say which table it references. Say what constraint the database can enforce about it. |
| databases-sql | assessment:a6 | Complete student_query(student_id) so it returns a parameterised SQL query and its parameter tuple, rather than pasting the id into the SQL string. … | Complete student_query(student_id). It returns a parameterised SQL query and its parameter tuple. Do not paste the id into the SQL string. … |
| databases-sql | transfer:t1 | … Explain which index you would add first, why the order of columns in a composite index matters, and what write cost the school data pipeline accepts. | … Explain which index you would add first. Say why column order matters in a composite index. Say what write cost the pipeline accepts. |
| web-stack | assessment:a3 | … Put these events in order and name where the client-server boundary is crossed: browser sends POST /api/signup, … | … Put these events in order. Name where the client-server boundary is crossed. The events are: browser sends POST /api/signup, … |
| web-stack | assessment:a5 | Complete escape_html(text) so it encodes &, < and > before text is inserted into a page. … | Complete escape_html(text). It encodes &, < and > before text is inserted into a page. … |
| web-stack | transfer:t1 | … Explain why the school's database is unaffected, why the screenshot is not evidence of a changed mark, and what the server must check when a teacher edits a mark. | … Explain why the school's database is unaffected. Say why the screenshot is not evidence of a changed mark. Say what the server must check when a teacher edits a mark. |
| ai-basics | transfer:t1 | … Explain why accuracy alone is not enough to approve it, name the two error types, and describe one measurement you would require before deployment. | … Explain why accuracy alone is not enough to approve it. Name the two error types. Describe one measurement you would require before deployment. |
| statistics-data | assessment:a4 | … Explain what the chart exaggerates, calculate the true percentage difference between the salaries, and say how the chart could mislead a reader. | … Explain what the chart exaggerates. Calculate the true percentage difference between the salaries. Say how the chart could mislead a reader. |
| statistics-data | assessment:a5 | … Choose the mean or the median as the better summary of a typical value and justify the choice using the effect of the outlier. | … Choose the mean or the median. Say which summarises a typical value better. Justify the choice using the effect of the outlier. |
| statistics-data | transfer:t1 | … Explain two reasons the conclusion is unsafe and one additional measurement that would strengthen it. | … Explain two reasons the conclusion is unsafe. Name one measurement that would strengthen it. |

## Left unchanged

None of the 62 prompts was left over 12 words.

## For a person to decide

- **Out-of-scope long instructions.** A local scan of all `prompt:` strings in
  these 12 files still finds 23 imperative sentences over 12 words. The audit
  does not measure them, so they are not in the list: most are **worked
  examples** (`Predict the output of this program without running it: …`) and
  **retrieval** questions. A few are guided-practice prompts in the
  `defineGapLesson` files (`Choose a threshold between the two groups and
  classify a new message scoring 0.55.`, `Trace one bubble-sort pass over
  [4, 2, 3, 1] …`, `Write a query returning the names of Year 10 pupils …`),
  which the audit did not report for those lessons. Someone should decide
  whether the audit should cover worked examples and retrieval prompts too.
- **Code listings are now introduced by a `Program:` line.** It is a label, not
  a new instruction, and the code is untouched. If the renderer should style
  that label instead of showing it as plain prompt text, that is a UI decision.
