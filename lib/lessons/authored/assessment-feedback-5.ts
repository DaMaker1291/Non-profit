import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 5: computing and algebra items. */
export const ASSESSMENT_FEEDBACK_5: Record<string, FeedbackPair> = {
  "conditionals:a4": [
    "Two separate if statements are independent tests, and at 35 both conditions are true, so both bodies run. Chain them with the most specific first: if temperature >= 30 print hot; elif temperature >= 20 print warm; else print cool.",
    "Both if statements run because each one is tested on its own; 35 satisfies both. Use one if/elif/else chain, and test the higher threshold first so 35 prints only hot and the elif is skipped. Putting the milder condition first would print warm and skip hot.",
  ],
  "binary-data:a2": [
    "1001 0111 has ones in the 128, 16, 4, 2 and 1 columns: 128 + 16 + 4 + 2 + 1 = 151.",
    "Add the place values of the 1 bits: 128 + 16 + 4 + 2 + 1 = 151. Splitting the pattern into 1001 and 0111 and adding 9 + 7 = 16 treats each nibble as denary and ignores the bit positions.",
  ],
  "binary-data:a3": [
    "1111 1111 is 255; adding 1 gives 256, which is 1 0000 0000 and needs a ninth bit. One byte has no ninth column, so the carry is lost and the stored byte reads 0000 0000 (0). This is overflow.",
    "The sum 255 + 1 = 256 needs nine bits. In eight bits the carry out of the most significant column is discarded, leaving 0000 0000 (0). Call this overflow. Saying the answer is 256 in the byte ignores that the byte cannot hold it.",
  ],
  "binary-data:a4": [
    "Split 202 into nibbles: 1100 is C and 1010 is A, so 202 = CA in hex.",
    "Each hex digit is one nibble: 202 = 12 × 16 + 10, and 12 is C, 10 is A, so CA. Writing 202 as 2, 0, 2 copies denary digits; giving AC swaps the nibble order.",
  ],
  "binary-data:a5": [
    "hex(15) is '0xf'; slicing off '0x' leaves 'f', which is not padded to two digits. Use format(value, '02X'): 15 becomes 0F and 156 stays 9C.",
    "The slice removes only the '0x' prefix, so a one-nibble value keeps one digit ('f'). Format with a width of two and zero padding: format(value, '02X') or f'{value:02X}'. That gives 0F for 15 and 9C for 156; adding '0' by hand only fixes one case.",
  ],
  "binary-data:a6": [
    "Right nibble: 1100 + 0110 = 12 + 6 = 18 = 1 0010, write 0010 and carry 1. Left nibble: 0101 + 0011 + 1 = 5 + 3 + 1 = 9 = 1001, so the byte is 1001 0010. Check: 92 + 54 = 146 = 128 + 16 + 2.",
    "Do the right nibble first: 12 + 6 = 18, which is 10010, so keep 0010 and carry 1 left. Then 5 + 3 + 1 = 9 = 1001, giving 1001 0010. Forgetting the carry gives 1000 0010 (130), which fails the denary check 92 + 54 = 146.",
  ],
  "lists-arrays:a2": [
    "values[0] is 3. append puts a copy of 3 at the end, so the printed list is [3, 8, 5, 3].",
    "values[0] reads the first item, 3, before append runs. append adds it at the end, giving four items: [3, 8, 5, 3]. Thinking append replaces the first item, or drops the first 3, confuses adding at the end with assignment.",
  ],
  "lists-arrays:a3": [
    "Indexing starts at 0, so a three-item list has valid indices 0, 1 and 2. items[3] is past the end and raises IndexError; the last valid index is 2.",
    "Indices run from 0 to length − 1. For three items that is 0, 1, 2, so items[3] does not exist and raises IndexError. Saying the last index is 3 confuses the length with the last position.",
  ],
  "lists-arrays:a4": [
    "The loop adds 2, then 4, then 6: the running total is 2, 6, 12, so the print gives 12.",
    "Add each item to the running total: 0 + 2 = 2, + 4 = 6, + 6 = 12. Printing 6 reports the last item instead of the final sum.",
  ],
  "lists-arrays:a5": [
    "Use a list: the number of readings grows each day and append can add to it without a fixed size. A fixed-size array cannot grow, so it would need a new allocation or would reject a reading.",
    "The deciding fact is that the count is not known in advance. A Python list grows with append, while a fixed-size array has a declared length and must be replaced or enlarged to hold more. Choosing an array ignores the changing number of days.",
  ],
  "functions-code:a2": [
    "x stays 5, the first call returns 10 so y is 10, and the second call returns 20 so z is 20. The three prints are 5, 10 and 20.",
    "Only the return value crosses back to the caller; rebinding the local n does not change x. Trace: y = double(5) = 10, z = double(10) = 20, x is still 5. Printing 10 for x, or 10, 10, 20, assumes the local assignment changes the caller's variable.",
  ],
  "functions-code:a3": [
    "A variable created inside a function is local to that call and disappears when the function returns. Return the value instead, and store it in a caller's variable.",
    "Local scope means the name exists only while the call runs; after return there is no name for the caller to read. The function should return the value and the caller should assign it (result = fn()). Trying to read the local name raises NameError.",
  ],
  "functions-code:a4": [
    "The function must return width * height, so rectangle_area(6, 4) returns 24.",
    "Use return width * height, not print, inside the function. 6 × 4 = 24 is the value the caller receives. Printing inside the function shows 24 but returns None, so the caller cannot store the area.",
  ],
  "functions-code:a5": [
    "subtotal is local to the call, so after return the caller cannot use that name. Store the returned value: answer = total([4, 6]); print(answer).",
    "A function's local names are gone after return; only the return value survives. Assign it to a name the caller owns: answer = total([4, 6]) then print(answer). Printing subtotal in the caller raises NameError because that local variable does not exist there.",
  ],
  "dictionaries:a2": [
    "scores['Sam'] is the stored 0, scores.get('Kai', 0) returns the default 0, and len(scores) is 3, so the output is 0, 0, 3.",
    "A stored 0 is still a value, so scores['Sam'] prints 0. get('Kai', 0) returns the default 0 for a missing key without adding it, so the dictionary still has three keys. Expecting Kai to be added, or treating 0 as missing, prints the wrong count.",
  ],
  "dictionaries:a3": [
    "The first print gives 0 because ink exists with value 0; the default 5 is only for missing keys. The second gives 5 because pen is absent, and get does not add it.",
    "get uses the default only when the key is absent. ink is present with value 0, so the first line prints 0, not 5. pen is absent, so the second prints 5. Confusing a stored zero with a missing key is the usual mistake.",
  ],
  "dictionaries:a4": [
    "Use a dictionary keyed by product code: each scan updates one entry by key, with no search. Its limitation is that keys must be unique and immutable, and it has no positional order.",
    "A dictionary maps each code directly to its count, so repeat codes update one entry. A limit is that keys must be unique and immutable, and order is not accessed by position. Saying a list is better because it is ordered misses that counting by code is a key lookup, not a sequence.",
  ],
  "dictionaries:a5": [
    "stock['pens'] = 5 replaces the old value 3; it does not add. Read the old value and add: stock['pens'] = stock['pens'] + 5, or stock['pens'] += 5, giving 8.",
    "Assignment stores the right-hand value and discards the old one, so 3 is replaced by 5. To add, read the old value first: stock['pens'] = stock['pens'] + 5, or += 5, giving 8. Assuming assignment means addition is the fault.",
  ],
  "algebra-expressions:a2": [
    "Collect like terms separately: 8x − 3x = 5x and 5 + 2 = 7, so 5x + 7.",
    "Keep x terms and constants in separate families: 8x − 3x = 5x and 5 + 2 = 7. Writing 11x + 7 adds 8 and 3 instead of subtracting; writing 5x + 5 + 2 stops before simplifying the constants.",
  ],
  "algebra-expressions:a3": [
    "Multiply each term inside the bracket by 4: 4 × 2x = 8x and 4 × (−3) = −12, so 8x − 12.",
    "The 4 multiplies both terms in the bracket: 4 × 2x = 8x and 4 × (−3) = −12. Writing 8x − 3 multiplies only the first term; writing 8x + 12 drops the negative sign.",
  ],
};
