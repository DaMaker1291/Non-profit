# number-bases — after

## Objectives
- Convert a number from base 2 or base 16 to base 10 using place value.
- Convert a base-10 number to another base by repeated division, reading remainders in reverse.
- Explain why hexadecimal is compact notation for binary. Convert between the two in groups of four bits.
## Why this builds on what you know
- **What does the 3 in 3,405 represent?**
  Three thousands, because its place value is 10³ = 1000.
- **Why does a base-10 number use only the digits 0 to 9?**
  A place holds at most nine units. At ten it regroups into the next place. Ten is the base.
## Where it starts
A computer stores the number 11 as 1011. Those four digits are not a count of ones. Each one marks a place value: 8, 4, 2 and 1. The 8, the 2 and the 1 are switched on. The 4 is switched off. A base is the size of the group you count in. Base 10 uses groups of ten. Hexadecimal uses groups of sixteen. It packs the same bits into fewer symbols. That is why colour codes look like #2A5CFF.
A number base is place value with a different multiplier. Once that is clear, conversion is not a set of tricks. Going one way, you expand the number in powers of the base. Going the other way, you divide again and again and keep the remainders. Binary is base 2. Hexadecimal is base 16. Computers use both. One hex digit covers four bits, because 16 = 2⁴. This lesson builds both directions and the bridge between them.
## The idea
### Every base is place value
In base b, the places are powers of b. They are b⁰, b¹, b² and so on, from right to left. The digits you may use run from 0 to b − 1. Base 2 allows only 0 and 1. Base 5 allows 0 to 4. Base 16 allows 0 to 15. There the letters A to F stand for 10 to 15. A digit is one symbol in a numeral. The value is each digit times its place value, added up.
Take 1011₂. The small 2 is a subscript. It names the base. The places from the right are 1, 2, 4 and 8. The places switched on are 8, 2 and 1. Their total is 11. The zero in the fours place adds nothing. The leading 1 carries the largest place value. It is the most significant digit. Do not read the numeral left to right as a decimal number. That ignores every place value. It is the usual first error.
### Expanding goes one way. Division goes the other
To convert into base 10, expand the numeral in powers of its base. Then add. For 2A₁₆, A is 10. So the value is 2 × 16 + 10 = 42. For 132₅, the value is 1 × 25 + 3 × 5 + 2. That gives 42. Two different numerals can name the same number. The base changed, not the quantity. To convert means to rewrite a number in another base.
To convert out of base 10, divide again and again by the target base. Write down each remainder. A remainder is what is left after the division. The remainders, read from the last to the first, are the digits. Take 42 into base 2. 42 ÷ 2 = 21 remainder 0. 21 ÷ 2 = 10 remainder 1. 10 ÷ 2 = 5 remainder 0. 5 ÷ 2 = 2 remainder 1. 2 ÷ 2 = 1 remainder 0. 1 ÷ 2 = 0 remainder 1. Read upward: 101010.
### Hexadecimal is shorthand for four bits
16 = 2⁴. So each hexadecimal digit covers exactly four binary digits. A binary digit is one bit. Group the binary number into fours, starting at the right. Pad the leftmost group with leading zeros if you need to. Then convert each group on its own. 1010 1010 becomes A A, which is AA. Eight bits make one byte. So two hex digits name one byte. That is why hex is used for colours, memory addresses and byte values.
The grouping must start at the right, not at the left. The least significant bits are the ones at the right. They define the ones place. Padding on the left keeps the value the same. Padding on the right multiplies it by a power of two. A leading zero in a group does not change the value. It still matters, because it keeps the groups lined up.
## See it
**maths.expression**
A base-2 numeral is a sum of powers of two. Only the positions with a 1 contribute.
_The places from the right are 1, 2, 4 and 8. The zero in the fours place means that power is not used._
**maths.expression**
A base-16 numeral uses A to F for ten to fifteen. Each digit is multiplied by a power of sixteen.
_The symbol A stands for ten. The numeral is not “twenty-A”; it is a place-value expression._
**maths.expression**
Repeated division by the target base gives the digits. Each digit is a remainder. Read them from last to first.
_The first remainder is the least significant digit. Reading the remainders in the order produced would reverse the number._
**maths.expression**
Every hexadecimal digit is one four-bit pattern. The table below joins the two notations. In a group of four, the leading zeros are part of the pattern. They are not decoration. A group of four bits is called a nibble.
_Group binary digits in fours from the right. Then replace each group with its hex digit. 1010 1100 becomes AC. C3 becomes 1100 0011. Two hex digits make one byte. That is because 2 × 4 = 8 bits._
## Worked examples
**Convert 1011₂ to base 10.**
- Write the place values from the right: 1, 2, 4, 8. Base 2 uses powers of two. The rightmost place is 2⁰ = 1. Each place to the left doubles.
- Multiply each digit by its place value: 1×8 + 0×4 + 1×2 + 1×1. Only the positions with a 1 contribute. The 0 in the fours place means no four is added.
- Add: 8 + 0 + 2 + 1 = 11. The sum is the base-10 value. The numeral 1011 is not one thousand and eleven in base 2.
Answer: 1011₂ = 11.
**Convert 42 to base 2 and to base 5.**
- Divide 42 by 2 again and again. 42 gives 21, remainder 0. 21 gives 10, remainder 1. 10 gives 5, remainder 0. 5 gives 2, remainder 1. 2 gives 1, remainder 0. 1 gives 0, remainder 1. Each remainder is the digit in the current place. Dividing by the base strips off the least significant digit each time.
- Read the remainders from last to first: 101010. The first remainder is the ones digit. So you must reverse the order to write the numeral.
- For base 5, divide by 5. 42 gives 8, remainder 2. 8 gives 1, remainder 3. 1 gives 0, remainder 1. Read upward: 132. The same division method works for any base. Check it: 1×25 + 3×5 + 2 = 42.
Answer: 42 = 101010₂ = 132₅.
## Wrong moves
**"1011₂ means one thousand and eleven."**
The subscript 2 says the places are powers of two, not powers of ten. Reading the digits as a decimal number ignores the base. The correct value is 11. It is much smaller, because the highest place is 8, not 1000.
Fix: Write the place values above the digits before converting. In base 2, the fourth place from the right is 8, not 1000.
**"When converting from base 10, read the remainders in the order they appear."**
The first division gives the least significant digit. That is the remainder after the higher powers go. Reading in that order reverses the number. For 42, the first remainder is 0, the ones digit. Starting with it would put a zero in the most significant place.
Fix: Write the remainders in a column and read from the bottom to the top. Check by expanding the result back to base 10.
## Keep this
- In base b, the places are powers of b. The digits run from 0 to b − 1.
- Expanding in powers of the base converts to base 10.
- Repeated division with remainders read upward converts from base 10.
- Hexadecimal groups four bits per digit because 16 = 2⁴.
