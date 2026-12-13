# number-bases — before

## Objectives
- Convert a number from base 2 or base 16 to base 10 using place value.
- Convert a base-10 number to another base by repeated division, reading remainders in reverse.
- Explain why hexadecimal is a compact notation for binary and convert between the two in groups of four bits.
## Why this builds on what you know
- **What does the 3 in 3,405 represent?**
  Three thousands, because its place value is 10³ = 1000.
- **Why does a base-10 number use only the digits 0 to 9?**
  A place can hold at most nine units before it regroups into the next place; ten is the base.
## Where it starts
A computer stores the number 11 as 1011. The digits look like a count of ones, but they are place values: 8, 4, 2 and 1. Only the 8, 2 and 1 places are switched on. Hexadecimal compresses the same bits into fewer symbols, which is why colour codes look like #2A5CFF. Base 10 is a convention, not a law of arithmetic.
Number bases are place value with a different multiplier. Once that is clear, conversion is not a set of tricks: it is expanding a number into powers of the base, or repeatedly dividing and collecting remainders. Binary and hexadecimal matter because computers use them, and the grouping of four bits per hex digit is a direct consequence of 16 = 2⁴. This lesson builds both directions and the bridge between the two.
## The idea
### Every base is place value
In base b, the places are powers of b: b⁰, b¹, b², and so on from right to left. The digits allowed are 0 to b − 1. In base 2, only 0 and 1 are allowed; in base 5, 0 to 4; in base 16, 0 to 15, with A to F standing for 10 to 15. The value of a numeral is the sum of each digit times its place value.
For 1011₂, the places from the right are 1, 2, 4, 8. The digits contribute 1 × 1 + 1 × 2 + 0 × 4 + 1 × 8 = 11. The leading 1 is the most significant digit because it carries the largest place value. Reading the numeral left to right as a decimal number ignores the place values and is the usual first error.
### Converting to base 10 is expansion; from base 10 is division
To convert to base 10, expand the numeral in powers of its base and add. For 2A₁₆, A is 10, so the value is 2 × 16 + 10 = 42. For 132₅, the value is 1 × 25 + 3 × 5 + 2 = 42. Different numerals can represent the same number because the base changes, not the quantity.
To convert from base 10, divide repeatedly by the target base and record the remainders. The remainders, read from the last to the first, are the digits. For 42 in base 2: 42 ÷ 2 = 21 remainder 0; 21 ÷ 2 = 10 remainder 1; 10 ÷ 2 = 5 remainder 0; 5 ÷ 2 = 2 remainder 1; 2 ÷ 2 = 1 remainder 0; 1 ÷ 2 = 0 remainder 1. Reading upward gives 101010.
### Hexadecimal is shorthand for four bits
Because 16 = 2⁴, each hexadecimal digit corresponds to exactly four binary digits. Group the binary number into fours from the right, pad the leftmost group with leading zeros if needed, and convert each group. 1010 1010 becomes A A, or AA. This is why hex is used for colours, memory addresses and byte values: two hex digits represent one byte.
The grouping must start at the right, not the left, because the least significant bits define the ones place. Padding on the left preserves the value; padding on the right multiplies it by a power of two. A leading zero in a group is meaningful for the grouping even though it does not change the value.
## See it
**maths.expression**
A base-2 numeral is a sum of powers of two. Only the positions with a 1 contribute.
_The places from the right are 1, 2, 4 and 8. The zero in the fours place means that power is not used._
**maths.expression**
A base-16 numeral uses A to F for ten to fifteen. Each digit is multiplied by a power of sixteen.
_The symbol A stands for ten. The numeral is not “twenty-A”; it is a place-value expression._
**maths.expression**
Repeated division by the target base produces the digits as remainders, read from last to first.
_The first remainder is the least significant digit. Reading the remainders in the order produced would reverse the number._
**maths.expression**
Every hexadecimal digit is exactly one four-bit pattern. The table below is the bridge between the two notations; the leading zeros in a nibble are part of the pattern, not decoration.
_Group binary digits in fours from the right, then replace each group with its hex digit. 1010 1100 becomes AC; C3 becomes 1100 0011. Two hex digits make one byte because 2 × 4 = 8 bits._
## Worked examples
**Convert 1011₂ to base 10.**
- Write the place values from the right: 1, 2, 4, 8. Base 2 uses powers of two. The rightmost place is 2⁰ = 1 and each place to the left doubles.
- Multiply each digit by its place value: 1×8 + 0×4 + 1×2 + 1×1. Only the positions with a 1 contribute. The 0 in the fours place means no four is added.
- Add: 8 + 0 + 2 + 1 = 11. The sum is the base-10 value. The numeral 1011 is not one thousand and eleven in base 2.
Answer: 1011₂ = 11.
**Convert 42 to base 2 and to base 5.**
- Divide 42 repeatedly by 2: 42→21 rem 0; 21→10 rem 1; 10→5 rem 0; 5→2 rem 1; 2→1 rem 0; 1→0 rem 1. Each remainder is the digit in the current place. Dividing by the base strips off the least significant digit each time.
- Read the remainders from last to first: 101010. The first remainder is the ones digit, so the order must be reversed to write the numeral left to right.
- For base 5, divide by 5: 42 = 8 rem 2; 8 = 1 rem 3; 1 = 0 rem 1. Read upward: 132. The same division method works for any base. Check: 1×25 + 3×5 + 2 = 42.
Answer: 42 = 101010₂ = 132₅.
## Wrong moves
**"1011₂ means one thousand and eleven."**
The subscript 2 says the places are powers of two, not powers of ten. Reading the digits as a decimal number ignores the base. The correct value is 11, which is much smaller because the highest place is 8, not 1000.
Fix: Write the place values above the digits before converting. In base 2, the fourth place from the right is 8, not 1000.
**"When converting from base 10, read the remainders in the order they appear."**
The first division produces the least significant digit, because it is the remainder after removing all higher powers. Reading in that order reverses the number. For 42, the first remainder is 0 (the ones digit), so starting with it would put a zero in the most significant place.
Fix: Write the remainders in a column and read from the bottom to the top. Check by expanding the result back to base 10.
## Keep this
- In base b, places are powers of b and digits run from 0 to b − 1.
- Expanding in powers of the base converts to base 10.
- Repeated division with remainders read upward converts from base 10.
- Hexadecimal groups four bits per digit because 16 = 2⁴.
