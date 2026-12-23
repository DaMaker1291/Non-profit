import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 2: computing and early maths items. */
export const ASSESSMENT_FEEDBACK_2: Record<string, FeedbackPair> = {
  "what-is-code:a5": [
    "range(2, 8, 2) gives 2, 4 and 6, so the running total is 2, 6, 12. The upper bound is exclusive: change it to range(2, 10, 2) to include 8, which gives 20.",
    "The stop value in range is not included, so range(2, 8, 2) stops at 6. Change the stop to 10: range(2, 10, 2) produces 2, 4, 6, 8 and totals 20. Changing the start value or adding 8 outside the loop does not fix the bound.",
  ],
  "place-value:a1": [
    "3,040 has four digits with a zero in the hundreds column: 3040. The 4 stays in the tens column.",
    "The comma marks thousands, so 3,040 is 3 thousands, 0 hundreds, 4 tens and 0 ones: 3040. Dropping the zero gives 340, which moves the 4 into the hundreds column.",
  ],
  "decimals:a1": [
    "Multiply the digits: 3 × 2 = 6. Each factor has one decimal place, so the answer has two: 0.06.",
    "0.3 × 0.2 multiplies to 6 with two decimal places in total, one from each factor, so the answer is 0.06. Giving 0.6 uses only one decimal place; giving 6 ignores the decimal point.",
  ],
  "addition:a1": [
    "6 + 8 = 14, so write 4 and carry 1 ten. The tens are 7 + 4 + 1 = 12, so carry 1 hundred: 124.",
    "Add the ones first: 6 + 8 = 14 ones, which is 1 ten and 4 ones. Add the tens 7 + 4 + 1 = 12 tens, carrying 1 hundred, which gives 124. Forgetting the carry gives 114, which is too small.",
  ],
  "subtraction:a1": [
    "400 − 86 exchanges a hundred and a ten, then subtracts: 400 − 86 = 314. The answer is below 400, as taking away must be.",
    "Regroup 400 as 3 hundreds, 9 tens and 10 ones, then subtract 86: 314. Subtracting the smaller digit from the larger in each column gives 386, which is wrong because 6 is bigger than 0 in the ones column.",
  ],
  "rounding:a1": [
    "The third decimal place is 9, so round the hundredths up: 0.649 becomes 0.65, with exactly two decimal places.",
    "Look at the third decimal place, 9, so round the hundredths digit 4 up to 5: 0.65. Truncating to 0.64 is too small; writing 0.650 has three decimal places even though the value is the same.",
  ],
  "multiplication:a1": [
    "36 × 17 = 36 × 10 + 36 × 7 = 360 + 252 = 612. The tens digit gives 360, not 36.",
    "Split 17 into 10 and 7: 36 × 10 = 360 and 36 × 7 = 252, then add to get 612. Writing 36 for the tens row forgets its place value, which gives 288, far too small.",
  ],
  "multiplication:a4": [
    "27 × 43 = 27 × 40 + 27 × 3 = 1,080 + 81 = 1,161.",
    "Split 43 into 40 and 3: 27 × 40 = 1,080 and 27 × 3 = 81. Adding gives 1,161. Using 27 × 4 = 108 for the tens row forgets the zero, giving 189, which is too small.",
  ],
  "division:a1": [
    "252 ÷ 7: 25 tens shared in 7s gives 3 tens and remainder 4 tens; 42 ones ÷ 7 = 6, so 36.",
    "Share the hundreds and tens first: 252 ÷ 7 = 36 with no remainder. Check 36 × 7 = 252. Dropping the remainder from the tens column or stopping at the tens gives a wrong quotient.",
  ],
  "division:a4": [
    "263 ÷ 6 gives 43 remainder 5, because 43 × 6 + 5 = 258 + 5 = 263.",
    "263 ÷ 6 is 43 remainder 5. Check by multiplying back: 43 × 6 = 258 and 263 − 258 = 5, which is less than 6. A remainder of 5 is right; a remainder larger than the divisor means the quotient needs to be increased.",
  ],
  "negatives:a1": [
    "Start at −6 on the number line and move 9 places to the right: −6 + 9 = 3.",
    "Adding 9 moves right on the number line from −6: −6 → −5 → … → 3. The answer is 3, not −15; adding the sizes and keeping a minus sign treats the move as a subtraction.",
  ],
  "negatives:a6": [
    "On the number line −9 is furthest left, then −4, then 0, then 2: −9, −4, 0, 2.",
    "Negative numbers get smaller as their size grows: −9 is less than −4. The full order is −9, −4, 0, 2. Listing −4 before −9 because 4 is smaller than 9 ignores the minus sign.",
  ],
  "fraction-ops:a1": [
    "Use a common denominator of 10: 2/5 = 4/10 and 1/2 = 5/10, so 4/10 + 5/10 = 9/10.",
    "Rewrite both fractions with denominator 10: 4/10 + 5/10 = 9/10. Adding the numerators and the denominators to get 3/7 is the classic slip: the denominators are units and must match before adding.",
  ],
  "fraction-ops:a3": [
    "Change to improper fractions: 21/5 = 84/20 and 11/4 = 55/20. Subtract to get 29/20 = 1 9/20.",
    "Convert both mixed numbers to improper fractions (21/5 and 11/4), use denominator 20: 84/20 − 55/20 = 29/20 = 1 9/20. Subtracting whole numbers and fractions separately without borrowing gives 2 − 1/2, which is not the difference.",
  ],
  "factors-primes:a1": [
    "36 = 4 × 9 = 2 × 2 × 3 × 3, and every factor is prime. The product is 36.",
    "Break 36 into prime factors only: 36 = 2 × 2 × 3 × 3. Leaving 4 or 9 as a factor is not finished because both are composite; the four factors must multiply to 36 and all be prime.",
  ],
  "factors-primes:a2": [
    "36 = 2 × 2 × 3 × 3, which repeats 2 twice and 3 twice: 2² × 3².",
    "Write the repeated primes with indices: 2² × 3². Writing 2 × 2 × 3 × 3 is correct in value but not index form; writing 4 × 9 uses composite factors and is not prime factorisation.",
  ],
  "factors-primes:a4": [
    "The factors of 9 are 1, 3, 9 and those of 12 are 1, 2, 3, 4, 6, 12. The common ones are 1 and 3.",
    "List both factor lists and keep the numbers in both: 1 and 3. Including 9 or 12 gives a number that does not divide the other; leaving out 1 misses a factor of every whole number.",
  ],
  "percentages:a1": [
    "18% of 50 is 0.18 × 50 = 9.",
    "Convert 18% to a decimal, 0.18, and multiply by 50: 0.18 × 50 = 9. Multiplying 50 by 18 gives 900, which has not been divided by 100; adding 18 to 50 answers the wrong question.",
  ],
  "percentages:a4": [
    "£68 is 85% of the original price, so the original is 68 ÷ 0.85 = £80. Check: 80 × 0.85 = 68.",
    "After a 15% discount the price is 85% of the original. Divide by 0.85: 68 ÷ 0.85 = £80. Adding 15% to £68 gives £78.20, which applies the discount to the wrong amount.",
  ],
  "completing-square:a1": [
    "Halve the coefficient of x, 12 ÷ 2 = 6, and square the half: 6² = 36.",
    "To complete the square for x² + 12x, halve 12 to get 6 and square it to get 36, so you add and subtract 36. Using 12² = 144 forgets to halve the coefficient first.",
  ],
};
