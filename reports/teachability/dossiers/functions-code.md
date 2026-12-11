# Functions & decomposition (`functions-code`)

- Subject: **computing**
- Genome stage: **1**
- Genome prereqs: `variables`, `conditionals`
- Curriculum: GCSE Computer Science, programming: functions, parameters and arguments, return values, local scope and decomposition
- Declared level: Key Stage 3 to GCSE
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 534
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Define a function with parameters and a return value, and trace the values bound during a call.**
   - Evidence of success: The learner traces total_area(3, 4, 5) through area(3, 4) to 60 and states which value each parameter holds.
2. **Distinguish printing a value inside a function from returning it to the caller.**
   - Evidence of success: The learner repairs a function that prints 60 and then returns None, and explains why the caller cannot use the printed value.
3. **Explain local scope and decompose a repeated calculation into smaller named functions.**
   - Evidence of success: The learner explains why a variable created inside a function is unavailable outside it, then writes a helper function used by a larger calculation.

## Declared prior knowledge and check

Concept ids: `variables`, `conditionals`

- **d1:** What does the assignment total = total + 5 do?
  - Expected answer: It reads the old value of total, adds five and stores the result back under the same name. The right-hand side is evaluated before the name is updated.
  - Targets: variables
- **d2:** When does the body of an if statement run?
  - Expected answer: Only when its condition evaluates to True. If the condition is False, the indented block is skipped.
  - Targets: conditionals

## Introduction

**Hook:** A school calculates the cost of a trip for every pupil. The same three steps happen each time: multiply the ticket price by the number of pupils, add the coach cost, then subtract any deposit already paid. Copying those steps into every button and every report guarantees that one copy will eventually use a different rule. A function gives the calculation one name, one place to edit and one result to test.

**Why it matters:** A function is a named block of code that runs when it is called. Its parameters are names for the inputs, and its arguments are the actual values supplied at the call. The body can create local variables, make decisions and call other functions. A return statement sends one value back to the caller and ends the function immediately. Printing is different: it displays a value for a human but does not hand it back to the program. Scope decides where a name exists, so a variable made inside a function is not available in the caller unless it is returned or stored somewhere the caller can read.

## Explanation

### A definition describes a job; a call performs it

The def keyword defines a function. The indented body does not run when Python reads the definition; it runs when a later line calls the function by name with parentheses. area(3, 4) is a call: Python binds 3 to width and 4 to height, executes the body, and uses the returned value in the expression where the call appeared. A definition with no call produces no calculation and no output.

A function should have one clear job. A name such as total_area says what the caller gets back; a name such as do_stuff forces the reader to inspect the body. The name is not checked by Python, but it is checked by every person who later has to change the program. Small functions with descriptive names also make tests specific: area can be tested independently of the trip calculation that uses it.

### Arguments bind to parameters in order

Parameters are the names in the definition; arguments are the values in the call. In def area(width, height), width and height are parameters. In area(3, 4), 3 is bound to width and 4 to height. The order matters when the values have different meanings: a call that swaps them may raise no error and still produce a plausible but wrong answer.

A function can return a value with return expression. The expression is evaluated, the function stops, and that value becomes the result of the call. Code after a return in the same branch does not run. A function with no explicit return returns None, which is a real value and can travel silently into later arithmetic. The caller must know what type and meaning it is receiving.

### A local name exists inside the call, not outside it

Variables assigned inside a function are local to that call. A local named subtotal is created when the function runs and disappears when it returns. The caller cannot read subtotal afterwards; doing so raises NameError. This is useful: the function can use a short internal name without colliding with the caller's variables, and a bug in one function is less likely to leak into another.

Parameters are local too. Rebinding a parameter inside the function does not change the caller's variable, because the parameter holds a value supplied to the call. For mutable objects such as lists, changing the object's contents is different from rebinding the name; that distinction becomes important later. In this lesson, keep the rule concrete: return the value the caller needs instead of expecting an internal name to survive.

### Decomposition makes a program testable one piece at a time

Decomposition means splitting a problem into named jobs. A trip cost can become ticket_cost, coach_cost and amount_due. Each function has a small contract: its parameters describe what it needs, and its return value describes what it produces. A larger function composes them. When the total is wrong, each piece can be called and checked separately instead of searching a long block of code.

Trace a call from the outside in. Write the arguments, bind them to the parameters, evaluate the body, then replace the call with its return value. For total_area(3, 4, 5), first area(3, 4) returns 12, then 12 × 5 returns 60. If a function prints instead of returning, the trace shows the printed line but the call's value is None, which is exactly the defect the caller will experience.

## Representations

### r1 — `computing.code`

This function is meant to return a discounted price, but it prints the answer and returns nothing. Run it and notice the extra None: the caller receives None, not the number that appeared on screen.

```text
def apply_discount(price, percent):
    print(price - price * percent / 100)

print(apply_discount(80, 25))
```

Caption: The screen shows 60.0 and then None. Printing is output for a person; returning is the value the program can use.

### r2 — `computing.trace`

Trace a nested call. The inner function runs first and its return value replaces the inner call in the outer expression.

```text
total_area(3, 4, 5) → bind width = 3, height = 4, count = 5 · area(3, 4) → 3 × 4 = 12 · 12 × count(5) = 60 · total_area returns 60
```

Caption: The outer function does not need to know how area works; it needs the contract area returns a number.

### r3 — `computing.test`

A function contract is tested at its boundaries. These calls check a normal value, a zero, and a value that should expose a missing return.

```text
apply_discount(80, 25) = 60.0 · apply_discount(80, 0) = 80.0 · apply_discount(80, 100) = 0.0 · a function that prints instead of returning gives None
```

Caption: Testing only the normal case would miss both the zero boundary and the difference between a printed value and a returned one.

### r4 — `computing.debug`

The function creates subtotal locally, then the caller tries to read it. The name does not exist outside the call, so Python raises NameError.

```text
def total(prices):
    subtotal = 0
    for price in prices:
        subtotal = subtotal + price
    return subtotal

print(total([4, 6]))  # 10
print(subtotal)       # NameError
```

Caption: Returning subtotal is what makes the value available. The caller should store the return value in a name it owns.

## Worked examples

### w1: Trace this program and state its output:
def add_ten(n):
    return n + 10

x = 3
y = add_ten(x)
print(add_ten(y))

1. **Move:** x is assigned 3 before any function is called.
   - **Why:** A function call can only use values that exist at the moment of the call. The assignment establishes the argument for the first call.
2. **Move:** add_ten(x) binds n = 3, evaluates 3 + 10 and returns 13; y becomes 13.
   - **Why:** The return value replaces the call in the assignment. The local n disappears after the call, but its returned value survives in y.
3. **Move:** add_ten(y) binds n = 13, evaluates 13 + 10 and returns 23.
   - **Why:** Each call creates a fresh local binding. The second call does not reuse the first call's n; it receives y's value, 13.
4. **Move:** print receives 23 and displays it.
   - **Why:** The outer call returns a value to print. If add_ten had only printed, print would receive None and display None.

**Answer:** The output is 23. The first call returns 13 to y, and the second call adds ten to 13.

### w2: This program is meant to print 15, but it prints 15 and then None:
def add_fee(price):
    print(price + 5)

print(add_fee(10))
Explain the two outputs and repair the function.

1. **Move:** Identify the first output as the function's print.
   - **Why:** The function displays the price with the fee added while it is running. That line is output, not a value handed back to the caller.
2. **Move:** Identify the second output as the caller printing the function's return value.
   - **Why:** A function with no return statement returns None. The outer print therefore displays None, even though the number appeared above it.
3. **Move:** Replace print inside the function with return.
   - **Why:** The caller needs the number for further work, not only for display. Returning it makes the call evaluate to 15.
4. **Move:** Keep one print in the caller, then check the output is only 15.
   - **Why:** The caller decides whether to display the result. Mixing display inside the function with display outside it creates two outputs for one calculation.

**Answer:** The function prints 15 and returns None, so the caller prints None. Change the inner line to return price + 5; the outer print then displays 15 once.

## Misconceptions taught

### m1

- **Belief:** Printing a value inside a function is the same as returning it.
- **Why it fails:** Print sends characters to the screen for a human. Return sends a value back to the caller and ends the function. A caller that tries to calculate with a printed value receives None, because printing does not become the call's result.
- **Correction:** Ask who needs the value. If the caller will use it, return it. If a human only needs to see it, the caller can print the returned value.
- **Contrast:** wrong: the function prints 60, so the caller can multiply it · right: the function returns 60; the caller stores or prints that returned value

### m2

- **Belief:** A function runs as soon as Python reads its def line.
- **Why it fails:** A definition creates a name for a block of code; it does not execute the body. The body runs when a call supplies arguments and Python enters the function. A program with a definition and no call does no work beyond creating the function.
- **Correction:** Separate definition from invocation. Read def as 'here is the recipe' and read name(...) as 'make it now with these inputs'.
- **Contrast:** wrong: def area(width, height): is the calculation · right: area(3, 4) is the call that performs the calculation

### m3

- **Belief:** A variable created inside a function can be read anywhere after the function runs.
- **Why it fails:** Local variables belong to one call. When the function returns, its local names are gone. The caller cannot read them, even if the function was called on the previous line. The returned value is the supported way to pass a result out.
- **Correction:** Return the value and store it in a caller-owned name. If a name must be shared, pass it in as a parameter or use an explicit structure rather than relying on a local leaking out.
- **Contrast:** wrong: print(subtotal) works because total() created subtotal · right: result = total(prices); print(result) uses the returned value

## Guided practice

### p1

- **Prompt:** What is printed?
def add_two(n):
    return n + 2

print(add_two(add_two(3)))
- **Hint:** Evaluate the inner call first. Its return value becomes the argument to the outer call.
- **Answer:** The inner add_two(3) returns 5, then add_two(5) returns 7, so the program prints 7.
- **Feedback:** correct: You traced from the inner call outward and replaced each call with its return value. · incorrect: The inner call is not skipped. add_two(3) returns 5, and that 5 is passed to the outer call.

### p2

- **Prompt:** What is printed, and why?
def add_five(n):
    n + 5

print(add_five(10))
- **Hint:** Trace the function to its end. What value does a function return when it has no return statement?
- **Answer:** It prints None. The function calculates 10 + 5 but never returns it, so the call's value is None; the outer print displays that None.
- **Feedback:** correct: You noticed the missing return rather than assuming the expression's value escapes the function. · incorrect: The expression's result is not automatically returned. Without return, the function returns None.

### p3

- **Prompt:** This function is called with the arguments reversed from the intended calculation:
def subtract(first, second):
    return first - second

print(subtract(10, 4))
What does it print, what would subtract(4, 10) print, and which call gives 4 - 10?
- **Hint:** Bind the first argument to first and the second to second. Do not reorder the parameters to fit this one call.
- **Answer:** It prints 6, because first = 10 and second = 4. subtract(4, 10) prints -6, which is 4 - 10. The argument order must match the parameter meanings.
- **Feedback:** correct: You bound the arguments in order and separated the intended calculation from the call that produced it. · incorrect: The call subtract(10, 4) means first 10 and second 4, so it is 6. The call for 4 - 10 is subtract(4, 10), which prints -6.

## Assessment

### a1 — `code`

- **Prompt:** Repair this function so it returns the discounted price instead of printing it. Run the program; it should print only 60.0.
- **Model answer:** def apply_discount(price, percent):
    return price - price * percent / 100

print(apply_discount(80, 25))
- **Marking criteria:** Replaces print inside the function with return. · Returns the calculated value rather than a string or a stored global. · Leaves one print in the caller, so the output is 60.0 once rather than 60.0 followed by None. · Explains that the caller can now use the returned value in another calculation.
- **Code exercise:** 1 tests

### a2 — `short-answer`

- **Prompt:** Trace this program and state the three printed values: def double(n): n = n * 2; return n. Then x = 5; y = double(x); z = double(y); print(x); print(y); print(z).
- **Model answer:** The first call binds n to 5, doubles the local n to 10 and returns 10, so y is 10. The second call binds n to 10, doubles it to 20 and returns 20, so z is 20. The caller's x is unchanged at 5. The output is 5, 10 and 20 on separate lines.
- **Marking criteria:** Binds the argument to the parameter at each call. · Shows that reassigning the local n does not change the caller's x. · Gives the three outputs 5, 10 and 20 in order.
- **Accepted answers:** 5
10
20 · 5 10 20 · 5, 10, 20

### a3 — `short-answer`

- **Prompt:** Explain why a variable assigned inside a function cannot be read by the caller after the function returns. What should the function do instead?
- **Model answer:** The variable is local to that call and stops existing when the function returns, so the caller has no name to read. The function should return the value; the caller can then store that return value in a variable it owns.
- **Marking criteria:** Names local scope or explains that the name belongs to the call. · States that the local name is unavailable after return. · Recommends returning the value and storing it in the caller.

### a4 — `short-answer`

- **Prompt:** Complete the function so it returns the area of a rectangle:
def rectangle_area(width, height):
    # your line here

What should rectangle_area(6, 4) return?
- **Model answer:** 24
- **Marking criteria:** Uses a return statement, not print. · Returns width * height, giving 24 for 6 and 4.
- **Accepted answers:** 24 · twenty four · twenty-four

### a5 — `short-answer`

- **Prompt:** This program prints 10 and then raises NameError: total(prices) builds subtotal and returns it, but the caller then runs print(subtotal). Identify the fault, explain why subtotal does not exist outside the call, and write the repair.
- **Model answer:** subtotal is a local variable. It is created when total is called and discarded when the call returns, so the caller has no name subtotal to read; the returned value is the only thing that crosses the boundary. Store the return value: answer = total([4, 6]) then print(answer). If the caller needs the subtotal later, the function must return it rather than relying on a local name.
- **Marking criteria:** Identifies subtotal as local to the function call. · Explains that the local name is gone when the function returns, so the caller cannot read it. · Repairs the caller by storing and printing the returned value.

### a6 — `code`

- **Prompt:** Complete this program by defining a helper function ticket_cost(children, adults) that returns children * 8 + adults * 12. Then make total_cost call the helper and add a 5-pound booking fee. The program should print 57 for 2 children and 3 adults.
- **Model answer:** def ticket_cost(children, adults):
    return children * 8 + adults * 12

def total_cost(children, adults):
    return ticket_cost(children, adults) + 5

print(total_cost(2, 3))
- **Marking criteria:** Defines a helper with parameters for children and adults. · The helper returns the ticket subtotal instead of printing it. · total_cost calls the helper and adds the booking fee to its return value. · The program prints 57, showing that the two functions compose.
- **Code exercise:** 1 tests

## Transfer

### t1

- **Prompt:** A cinema charges £8 per child and £12 per adult, then adds a £5 booking fee. Write a function total_cost(children, adults) that returns the total, using at least one helper function. Explain how your decomposition makes the booking fee easy to change later.
- **Why it transfers:** The lesson repairs a single discount function. Here the learner must compose two prices and a fixed fee, choose a helper boundary, and explain a maintenance consequence rather than only return a number. The unfamiliar part is the design of the decomposition, not the arithmetic.
- **Answer:** def ticket_cost(children, adults):
    return children * 8 + adults * 12

def total_cost(children, adults):
    return ticket_cost(children, adults) + 5

print(total_cost(2, 3))  # 57

The booking fee appears once, in total_cost. Changing it to £6 requires one edit and leaves ticket_cost untouched, so every caller gets the new rule without copies drifting apart.
- **Marking:** Defines a helper that returns a ticket subtotal, with parameters for both groups. · Defines total_cost that calls the helper and adds the booking fee. · Returns values rather than printing inside the helper. · Explains that one named fee removes duplicated constants and makes the change local.

## Retrieval

- **x1 (next-day):** What is the difference between a parameter and an argument? — answer: A parameter is the name in the function definition; an argument is the actual value supplied by a call.
- **x2 (week-later):** Why does a function that only prints return None? — answer: Printing displays a value but does not supply a return value. Without an explicit return, Python returns None.
- **x3 (month-later):** What does local scope mean for a variable assigned inside a function? — answer: It exists only during that call. The caller cannot read it after the function returns; the function must return any value the caller needs.

## Summary

- A function is defined once and called with arguments; the arguments bind to parameters in order.
- return hands a value back to the caller, while print only displays it. A function without return gives None.
- Variables assigned inside a function are local to that call and cannot be read by the caller without being returned.
- Decomposition gives each calculation a named, testable job; the caller composes the returned values.

## Accessibility alternatives

- **screen-reader:** Every code block is short enough to be read line by line, and the trace names the parameter, argument and returned value in words.
- **dyslexia:** The lesson uses one statement per line and repeats the function name at each call, so the reader does not have to track an abbreviation.
- **colour-vision:** Return values, printed output and local names are labelled in text; no step depends on syntax highlighting or colour.
- **motor:** The code lab requires typing, not dragging or timed clicking; the starter program can be copied and run again after a timeout.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- gcse-computing-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

