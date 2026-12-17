import { c, q } from "./taught";
import type { TaughtLesson } from "./taught";

export const MATHS_TAUGHT: Record<string, TaughtLesson> = {
  fractions: {
    hook:
      "Two friends order the same size pizza. One cuts hers into four equal slices and eats one. The other cuts his into eight equal slices and eats one. Both ate one slice. Did they eat the same amount of pizza?",
    why:
      "A fraction carries two separate jobs in two numbers. The bottom number sets the size of each piece. The top number counts how many pieces you have. Swapping those jobs causes most fraction errors. Seeing fractions as points on a number line also connects them to decimals and percentages.",
    sections: [
      {
        heading: "A fraction counts pieces of one size",
        paragraphs: [
          "A fraction is written as two whole numbers with a line between them. The denominator is the bottom number. It tells you how many equal pieces one whole was cut into. The numerator is the top number. It counts how many of those pieces you take. In 3/8 the whole is cut into eight equal pieces and you take three of them.",
          "A unit fraction has a numerator of 1, such as 1/5 or 1/8. The denominator sets the size of one piece, so a larger denominator makes each piece smaller. Cutting one cake into five parts gives larger pieces than cutting it into eight. Each piece is smaller when the same whole is shared more ways.",
        ],
        keyTerms: ["numerator", "denominator", "unit fraction"],
        question: "A pizza is cut into 8 equal slices and you eat 3. Which fraction of the pizza did you eat?",
        choices: [
          c("3/8", true, "The denominator 8 counts the equal slices in the whole, and the numerator 3 counts the slices you ate."),
          c("8/3", false, "This reverses the jobs. Eight is the number of equal slices in the whole, not the number eaten."),
          c("3/5", false, "The bottom number must count all 8 equal slices, not the 5 slices left behind."),
          c("5/8", false, "This counts the 5 slices you did not eat. The numerator must count the 3 slices you ate."),
        ],
        why: "The denominator counts all equal pieces in the whole and the numerator counts the pieces taken.",
        rule: "A fraction names a count of equal pieces: the denominator sets the piece size and the numerator counts the pieces.",
        formula: {
          notation: "3/8: numerator 3, denominator 8\n1/8 is a unit fraction\n1/5 > 1/8",
          meaning: "The whole is cut into 8 equal eighths, and 3 of them are taken. A fifth is larger than an eighth because fifths are larger pieces.",
          example: "1/5 is one piece from a whole cut into 5 parts. 1/8 is one piece from the same whole cut into 8 parts, so 1/5 is larger.",
        },
        quickGo: q("Which is larger: one quarter or one sixth?", [
          c("One quarter", true, "Quarters are larger pieces than sixths because the same whole is cut into fewer parts."),
          c("One sixth", false, "The denominator 6 is larger, so each sixth is smaller than a quarter. A larger denominator makes smaller pieces."),
          c("They are equal", false, "One quarter is 3/12 and one sixth is 2/12, so they are not equal."),
          c("It cannot be decided", false, "Both are unit fractions, so comparing the denominators settles it: 4 < 6 means quarters are larger."),
        ]),
      },
      {
        heading: "One amount, many names",
        paragraphs: [
          "Multiplying the numerator and the denominator by the same non-zero number makes an equivalent fraction. The pieces get smaller and there are more of them, so the total amount stays the same. Multiplying 2/3 top and bottom by 5 gives 10/15. You renamed the pieces without changing the value.",
          "To compare fractions with different denominators, rewrite them with a common denominator. Thirds and quarters both become twelfths: 2/3 = 8/12 and 3/4 = 9/12, so 3/4 is larger. To simplify a fraction, divide top and bottom by a common factor until no factor above 1 remains. Dividing 12/18 by 6 gives 2/3.",
        ],
        keyTerms: ["equivalent fraction", "common denominator", "simplify", "common factor"],
        question: "Which fraction is equivalent to 2/3?",
        choices: [
          c("4/6", true, "Multiplying the numerator 2 and the denominator 3 by 2 gives 4/6, which is the same amount."),
          c("4/5", false, "The numerator was doubled but the denominator was increased by 2 instead of being doubled."),
          c("2/6", false, "Only the denominator was multiplied by 2, so this fraction is half as large as 2/3."),
          c("3/4", false, "3/4 is larger than 2/3. It is not equal: 2/3 = 8/12 and 3/4 = 9/12."),
        ],
        why: "Multiplying the top and bottom by the same number keeps the fraction equivalent.",
        rule: "Multiplying or dividing the numerator and denominator by the same non-zero number renames a fraction without changing its value.",
        formula: {
          notation: "2/3 = (2 × 5)/(3 × 5) = 10/15\n3/4 = 9/12 and 2/3 = 8/12\nso 3/4 > 2/3\n12/18 = (12 ÷ 6)/(18 ÷ 6) = 2/3",
          meaning: "The first line makes an equivalent fraction. The middle lines use a common denominator of 12 to compare. The last line simplifies by a common factor of 6.",
          example: "Equal pieces make counts comparable. Nine twelfths is one twelfth more than eight twelfths, so three quarters is larger than two thirds.",
        },
        quickGo: q("Which is larger, 3/5 or 5/8?", [
          c("5/8", true, "In fortieths, 3/5 = 24/40 and 5/8 = 25/40. Twenty-five fortieths is larger."),
          c("3/5", false, "This only looks larger because its denominator 5 is smaller. In fortieths it is 24/40 against 25/40."),
          c("They are equal", false, "The fractions differ by 1/40: 5/8 = 25/40 and 3/5 = 24/40."),
          c("Neither can be compared", false, "Any two fractions can be compared after rewriting them with a common denominator."),
        ]),
      },
      {
        heading: "A fraction is one number on a line",
        paragraphs: [
          "Every fraction sits at one point on the number line. The point 3/4 is between 0 and 1, nearer to 1. A fraction with a numerator larger than its denominator is an improper fraction. Seven quarters is improper and sits beyond 1. Writing it as one whole and three quarters gives a mixed number.",
          "To test a fraction against one half, double the numerator and compare the result with the denominator. For 3/8, doubling 3 gives 6, which is less than 8, so 3/8 is below one half. This works when the denominator is positive, and it gives a quick check before converting fractions to compare them.",
        ],
        keyTerms: ["improper fraction", "mixed number", "number line"],
        question: "Which mixed number is equal to 7/4?",
        choices: [
          c("1 3/4", true, "7/4 is 4/4 and 3/4, so it is one whole and three quarters."),
          c("3 1/4", false, "This would be 13/4. It reverses the whole and the fractional part."),
          c("7 1/4", false, "This would be 29/4. Seven is the numerator of the improper fraction, not the number of wholes."),
          c("4 3/4", false, "This would be 19/4. Four is the denominator, which says each piece is a quarter."),
        ],
        why: "Seven quarters groups into one group of four quarters and three quarters left over.",
        rule: "An improper fraction and a mixed number name the same point on the number line, and a fraction is below one half when its doubled numerator is less than its denominator.",
        formula: {
          notation: "7/4 = 4/4 + 3/4 = 1 3/4\n3/8: 2 × 3 = 6 < 8, so 3/8 < 1/2\n5/8: 2 × 5 = 10 > 8, so 5/8 > 1/2",
          meaning: "Grouping fourths turns the improper fraction into a mixed number. Doubling the numerator gives a quick comparison with one half.",
          example: "Seven quarters is one full whole of four quarters plus three more quarters, one and three quarters on the number line.",
        },
        quickGo: q("Is 5/12 greater than or less than one half?", [
          c("Less than one half", true, "Double the numerator: 2 × 5 = 10, which is less than 12, so 5/12 is below one half."),
          c("Greater than one half", false, "This would need twice 5 to be more than 12. Ten is less than twelve."),
          c("Equal to one half", false, "One half of 12 is 6, and 5/12 is one twelfth smaller than 6/12."),
          c("It cannot be compared with one half", false, "Doubling the numerator compares any positive fraction with one half directly."),
        ]),
      },
      {
        heading: "Decimals and percentages name the same number",
        paragraphs: [
          "A fraction, a decimal and a percentage are three notations for one value. Three quarters, 0.75 and 75% all sit at the same point. The decimal point separates the ones column from the tenths column. Converting a fraction to a decimal divides the numerator by the denominator.",
          "A percentage is a share out of 100, so converting a decimal to a percentage multiplies by 100. Changing the notation never changes the amount. Seeing the same value in all three forms makes percentage questions easier because the decimal is often the quickest way to calculate.",
        ],
        keyTerms: ["decimal", "percentage", "decimal point"],
        question: "Which pair shows the same value as 3/4?",
        choices: [
          c("0.75 and 75%", true, "Three divided by four is 0.75, and multiplying 0.75 by 100 gives 75%."),
          c("0.34 and 34%", false, "This treats the digits of 3 and 4 as a decimal. Divide 3 by 4 to get 0.75."),
          c("0.75 and 34%", false, "0.75 is right, but 0.75 as a percentage is 75%, not 34%."),
          c("7.5 and 75%", false, "The decimal point is one place too far right. Three quarters is less than one."),
        ],
        why: "Divide the numerator by the denominator for the decimal, then multiply by 100 for the percentage.",
        rule: "A fraction, a decimal and a percentage can all name the same number: divide for the decimal and multiply by 100 for the percentage.",
        formula: {
          notation: "3/4 = 3 ÷ 4 = 0.75\n0.75 × 100 = 75%\n1/5 = 0.20 = 20%",
          meaning: "Dividing the numerator by the denominator gives the decimal. A percentage is that decimal multiplied by 100.",
          example: "Three quarters is nought point seven five. Multiply by 100 and it is seventy-five per cent. The value did not change.",
        },
        quickGo: q("Write 0.6 as a percentage.", [
          c("60%", true, "Multiply 0.6 by 100 to get 60%. A percentage counts hundredths, so 0.6 is sixty hundredths."),
          c("6%", false, "This multiplied by 10 instead of 100. Six per cent is 0.06, ten times smaller."),
          c("0.6%", false, "This is 0.006 as a decimal. Moving from a decimal to a percentage multiplies by 100."),
          c("600%", false, "This multiplied by 1000. Six hundred per cent is 6, not 0.6."),
        ]),
      },
    ],
    summary: [
      "Can you name the numerator and the denominator and say what each one counts?",
      "Can you make an equivalent fraction and compare two fractions with a common denominator?",
      "Can you move between an improper fraction, a mixed number and a point on the number line?",
      "Can you write one value as a fraction, a decimal and a percentage?",
    ],
  },

  "place-value": {
    hook:
      "A shop assistant reads a price tag as forty-five, not four and five. The two digits are the same shapes as the digits 4 and 5 alone. What difference does their position make?",
    why:
      "A written number is not a list of digits. Each column has its own fixed value, and the digit in it says how many of that column there are. This one rule lets ten symbols write every number, and explains why carrying, decimals and comparing numbers all work.",
    sections: [
      {
        heading: "Every column has its own value",
        paragraphs: [
          "Each digit in a number stands for a count of its column. In 4,782 the 4 means four thousands, the 7 means seven hundreds, the 8 means eight tens and the 2 means two ones. Add those amounts and you get the number itself. Moving a digit to another column changes its value.",
          "To partition a number is to split it into its column amounts. For example, 4,782 = 4,000 + 700 + 80 + 2. Read each column aloud before saying the whole number, so the place value of every digit stays clear.",
        ],
        keyTerms: ["place value", "partition", "digit", "column"],
        question: "In the number 4,782, what is the 7 worth?",
        choices: [
          c("700", true, "The 7 sits in the hundreds column, so it counts seven hundreds."),
          c("7", false, "Seven is the digit itself. Its column makes it worth seven hundreds."),
          c("70", false, "That is the tens column, where the 8 sits. The 7 is one column farther left."),
          c("7,000", false, "That is the thousands column, where the 4 sits."),
        ],
        why: "The value of a digit comes from its column. Eight is tens, seven is hundreds, four is thousands.",
        rule: "A digit's value is its digit multiplied by the value of its column.",
        formula: {
          notation: "4,782 = 4,000 + 700 + 80 + 2\n605 = 600 + 5\n4 thousands, 7 hundreds, 8 tens, 2 ones",
          meaning: "Expanded form writes the value of each column. A zero column adds nothing to the sum, but it still holds its place in the written number.",
          example: "In 4,782 the 7 counts 700 because it sits third from the right, in the hundreds column.",
        },
        quickGo: q("In 2,940, what is the 9 worth?", [
          c("900", true, "The 9 sits in the hundreds column, so its value is nine hundreds."),
          c("90", false, "That would be the tens column, where the 4 sits."),
          c("9", false, "The digit 9 sits three columns from the right, so it is worth much more than nine ones."),
          c("9,000", false, "That is the thousands column, where the 2 sits."),
        ]),
      },
      {
        heading: "Each column is ten of the one on its right",
        paragraphs: [
          "Every column is worth ten copies of the column on its right. Ten ones make one ten, ten tens make one hundred, and ten hundreds make one thousand. Moving a digit one column left multiplies its value by 10. Moving one column right divides its value by 10.",
          "The pattern continues to the right of the decimal point. The first column after the point counts tenths, the next counts hundredths, and each is one tenth of the column to its left. The decimal point marks where the ones column stops. It is not a wall between two separate numbers.",
        ],
        keyTerms: ["tenths", "hundredths", "decimal point", "column"],
        question: "How many tens are in one hundred?",
        choices: [
          c("10", true, "One hundred is ten groups of ten ones, so ten tens make one hundred."),
          c("100", false, "This is the number of ones in one hundred, not the number of tens."),
          c("1", false, "One ten is only 10. One hundred holds ten of them."),
          c("1,000", false, "One thousand is ten hundreds, which is a hundred tens."),
        ],
        why: "Each column is ten of the column on its right, so one hundred is ten tens.",
        rule: "Moving one column left multiplies a digit's value by ten, and moving one column right divides it by ten.",
        formula: {
          notation: "1 hundred = 10 tens = 100 ones\n3.5 = 3 ones + 5 tenths = 3.50\n7.04 = 7 ones + 0 tenths + 4 hundredths",
          meaning: "Place value continues past the decimal point: tenths then hundredths. A trailing zero adds no value.",
          example: "The 5 in 3.5 counts five tenths, because it sits in the first column after the decimal point.",
        },
        quickGo: q("What is the value of the 6 in 1.268?", [
          c("6 hundredths", true, "The 6 is in the second column after the decimal point, so it counts six hundredths, or 0.06."),
          c("6 tenths", false, "The tenths column is the first place after the point and holds the 2."),
          c("6 ones", false, "The ones column is to the left of the decimal point and holds the 1."),
          c("6 thousandths", false, "The thousandths column is one place farther right and holds the 8."),
        ]),
      },
      {
        heading: "A zero holds a column open",
        paragraphs: [
          "A zero in the middle of a number keeps the other digits in their proper columns. It is a placeholder, not an amount. In 3,040 the zero holds the hundreds column open. Remove it and every digit to its left shifts right: 3,040 becomes 340, a very different number.",
          "Do not decide which number is larger by counting digits. Find the leftmost column where the numbers differ and compare there. That column is worth more than all the columns to its right together. Only if the digits match do you move one column right.",
        ],
        keyTerms: ["placeholder", "column", "digit"],
        question: "Which number is three thousand and forty?",
        choices: [
          c("3,040", true, "The 3 is in thousands, the 0 holds the hundreds column, and the 4 is in tens."),
          c("340", false, "This has no thousands column. The digits shifted right when the zero was removed."),
          c("3,004", false, "Here the 0 is in tens and the 4 is in ones, which reads three thousand and four."),
          c("30,040", false, "This has a 3 in ten-thousands, which is thirty thousand and forty."),
        ],
        why: "The zero in the hundreds column keeps the 3 in thousands and the 4 in tens.",
        rule: "A zero holds a column open, and the leftmost column that differs decides which number is larger.",
        formula: {
          notation: "3,040 = 3,000 + 40\n3,400 = 3,000 + 400\nso 3,040 < 3,400\n4,099 < 4,100 (hundreds: 0 < 1)",
          meaning: "Expanded form shows how the zero holds the hundreds column. Comparing from the left finds the first difference that decides.",
          example: "Both 4,099 and 4,100 have four thousands. The hundreds column has 0 against 1, so 4,100 is larger.",
        },
        quickGo: q("Which is larger: 5,099 or 5,100?", [
          c("5,100", true, "The thousands match. In the hundreds column 1 is more than 0, so 5,100 is larger."),
          c("5,099", false, "The 99 looks large, but those are tens and ones. The hundreds column decides first."),
          c("They are equal", false, "They differ by 1. The hundreds column is 0 in 5,099 and 1 in 5,100."),
          c("It cannot be decided", false, "Compare columns from the left. The first difference is in the hundreds column."),
        ]),
      },
    ],
    summary: [
      "Can you name the value of any digit from its column?",
      "Can you explain why moving one column left multiplies a value by ten?",
      "Can you use a zero as a placeholder and compare numbers column by column?",
    ],
  },

  decimals: {
    hook:
      "Two runners' times are printed as 10.9 seconds and 10.45 seconds. Which time is faster? The one with more digits is not automatically the larger or smaller number.",
    why:
      "A decimal is the same row of columns you already use, carried past the ones. The decimal point marks where the ones column stops. Once you see that, comparing decimals means comparing columns, multiplying them means counting decimal places, and recurring decimals can be turned back into fractions.",
    sections: [
      {
        heading: "The point marks where the ones stop",
        paragraphs: [
          "Left of the decimal point the columns count ones, tens and hundreds. Right of it they count tenths, hundredths and thousandths. Each column is one tenth of the column on its left. The decimal point simply separates the ones column from the tenths column.",
          "That is why 0.27 is two tenths and seven hundredths, which is 27/100. A decimal is one row of columns, not two numbers joined by a dot. To compare decimals, give both the same number of decimal places and compare from the left. For 0.1 and 0.09, write 0.10 and 0.09: the tenths column reads 1 against 0, so 0.1 is larger.",
        ],
        keyTerms: ["decimal point", "tenths", "hundredths", "decimal places"],
        question: "What does the 7 mean in 0.27?",
        choices: [
          c("7 hundredths", true, "The 7 is in the second column after the decimal point, which counts hundredths."),
          c("7 tenths", false, "The tenths column is the first place after the point and holds the 2."),
          c("7 ones", false, "The ones column is to the left of the decimal point and holds the 0."),
          c("7 tens", false, "The tens column is two places to the left of the point. No digit sits there."),
        ],
        why: "The place of the digit after the decimal point gives its value: first tenths, second hundredths.",
        rule: "Columns to the right of the decimal point count tenths, hundredths and so on, each one tenth of the column before it.",
        formula: {
          notation: "0.27 = 2 tenths + 7 hundredths = 27/100\n0.3 = 3/10 = 0.30\n0.1 = 0.10 > 0.09\n0.05 = 5/100",
          meaning: "The column of the last digit sets the denominator. Giving both numbers the same number of decimal places lines up their columns for comparison.",
          example: "Comparing 0.1 with 0.09 as 0.10 and 0.09, the tenths column has 1 against 0, so 0.1 is larger.",
        },
        quickGo: q("Which is larger, 0.4 or 0.38?", [
          c("0.4", true, "Write 0.4 as 0.40. The tenths column has 4 against 3, so 0.4 is larger."),
          c("0.38", false, "Thirty-eight looks larger than four, but the digits sit in different columns. The tenths column decides."),
          c("They are equal", false, "0.4 = 0.40, which is two hundredths larger than 0.38."),
          c("Neither can be compared", false, "Line up the decimal places, then compare from the left."),
        ]),
      },
      {
        heading: "A zero at the end is silent",
        paragraphs: [
          "A trailing zero at the end of a decimal counts zero of a column and changes nothing. So 2.7, 2.70 and 2.700 are the same number. The extra zeros are useful when you need two numbers to show the same number of decimal places, such as before adding or subtracting.",
          "A zero just after the decimal point is different. It is a placeholder that holds a column open. In 0.05 the zero fills the tenths column and the 5 counts hundredths, so 0.05 is five hundredths. In 0.5 the 5 counts tenths, which is ten times larger.",
        ],
        keyTerms: ["trailing zero", "placeholder", "decimal places"],
        question: "Which has the same value as 2.7?",
        choices: [
          c("2.70", true, "The extra zero is in the hundredths column and counts zero hundredths, so the value is unchanged."),
          c("2.07", false, "Here the zero is in the tenths column. It is a placeholder, so the 7 counts hundredths and the value is much smaller."),
          c("27.0", false, "This moves the decimal point one place right, making the number ten times larger."),
          c("0.27", false, "This is twenty-seven hundredths, which is far smaller than 2.7."),
        ],
        why: "A zero at the end of a decimal adds no value; a zero just after the point holds an empty column.",
        rule: "A trailing zero in a decimal does not change its value, while a zero just after the decimal point holds a column open.",
        formula: {
          notation: "2.7 = 2.70 = 2.700\n0.05 = 5/100\n0.5 = 5/10 = 10 × 0.05\n4.2 = 4.20",
          meaning: "Trailing zeros show empty places and can be added or removed freely. An inner zero cannot be removed because it sets the value of the next digit.",
          example: "Writing 4.2 as 4.20 lines up the hundredths column before subtracting 1.65, so the columns match.",
        },
        quickGo: q("Which is larger, 0.08 or 0.8?", [
          c("0.8", true, "Write them as 0.80 and 0.08. The tenths column has 8 against 0, so 0.8 is larger."),
          c("0.08", false, "Eight hundredths is smaller than eight tenths. The extra zero does not make 0.08 larger."),
          c("They are equal", false, "0.8 = 0.80 = 80/100, while 0.08 = 8/100. They differ by a factor of ten."),
          c("Neither can be compared", false, "Give both two decimal places, then compare the tenths column first."),
        ]),
      },
      {
        heading: "Multiply the digits, then count the columns",
        paragraphs: [
          "To multiply two decimals, first multiply the digits as if the points were not there. Then count the total number of decimal places in the two factors. The product has that many decimal places. One tenth times one tenth gives one hundredth, so two tenths times three tenths is six hundredths, 0.06.",
          "Check the size of the product as well as the digits. Multiplying by a number below 1 takes a part of the amount, so the product is smaller than the other factor. Multiplying by a number above 1 makes it larger. This size check catches a decimal point placed in the wrong column.",
        ],
        keyTerms: ["decimal places", "product", "factor"],
        question: "What is 0.3 × 0.2?",
        choices: [
          c("0.06", true, "3 × 2 = 6. Both factors have one decimal place, so the answer has two: 0.06."),
          c("0.6", false, "This has only one decimal place. Tenths times tenths gives hundredths, so two places are needed."),
          c("6", false, "This ignores the decimal places entirely. Both factors are below one, so the product is below one."),
          c("0.006", false, "This has three decimal places. There are only two decimal places in total in the factors."),
        ],
        why: "Multiply the digits, then add the decimal places of both factors.",
        rule: "To multiply decimals, multiply the digits and place the decimal point so the product has the total number of decimal places in both factors.",
        formula: {
          notation: "0.4 × 0.3:\n4 × 3 = 12\n1 + 1 = 2 decimal places\n0.4 × 0.3 = 0.12\n0.5 × 0.6 = 0.30 = 0.3",
          meaning: "The digits are multiplied as whole numbers. The decimal places of the factors add to give the decimal places of the product.",
          example: "Nought point four times nought point three is 0.12. It is smaller than 0.4, as taking three tenths of an amount must be.",
        },
        quickGo: q("What is 0.2 × 0.4?", [
          c("0.08", true, "2 × 4 = 8, and there are two decimal places in total, so the answer is 0.08."),
          c("0.8", false, "This has only one decimal place. Two factors each with one place give two places in the product."),
          c("0.008", false, "This has three decimal places, one too many."),
          c("8", false, "Both factors are below one, so their product must be smaller than either of them."),
        ]),
      },
      {
        heading: "Some fractions do not terminate",
        paragraphs: [
          "A decimal that stops is terminating. For example, 3/8 = 0.375 terminates. Divide 1 by 3 and the remainder is 1 at every step, so the digit 3 repeats for ever: 1/3 = 0.333... A decimal that repeats a block for ever is recurring. One sixth is 0.1666... and one seventh is 0.142857142857..., where the block 142857 repeats.",
          "Whether a fraction terminates depends on its denominator after simplifying. A terminating decimal can be written over 10, 100 or 1000, and those numbers are built only from the prime factors 2 and 5. So a fraction in simplest form terminates only when its denominator has no prime factor other than 2 or 5. The denominator 12 has a factor 3, so 5/12 recurs.",
        ],
        keyTerms: ["terminating", "recurring", "prime factor", "denominator"],
        question: "Which fraction has a terminating decimal?",
        choices: [
          c("3/8", true, "8 = 2 × 2 × 2 has only the prime factor 2, so 3/8 terminates: it is 0.375."),
          c("1/3", false, "The denominator 3 is not built from 2s and 5s. One third is 0.333... and recurs."),
          c("5/12", false, "12 = 2 × 2 × 3 contains a factor 3, so the division never reaches remainder zero."),
          c("2/7", false, "The denominator 7 is neither 2 nor 5, so its decimal repeats the block 285714."),
        ],
        why: "A fraction in simplest form terminates only if its denominator has no prime factors except 2 and 5.",
        rule: "A fraction terminates as a decimal only when its simplified denominator contains no prime factor except 2 and 5; otherwise it recurs.",
        formula: {
          notation: "3/8 = 0.375  (8 = 2^3)\n5/12 = 0.41666...  (12 = 2^2 × 3)\n1/7 = 0.142857142857...",
          meaning: "The prime factors of the denominator decide whether the decimal stops. A factor other than 2 or 5 forces the digits to cycle.",
          example: "Eight is built only from 2s, so 3/8 stops after three decimal places. Twelve has a factor 3, so 5/12 repeats the digit 6.",
        },
        quickGo: q("Which fraction recurs as a decimal?", [
          c("2/9", true, "9 = 3 × 3 has a prime factor other than 2 or 5, so the decimal repeats: 0.222..."),
          c("1/4", false, "4 = 2 × 2, so 1/4 terminates at 0.25."),
          c("7/20", false, "20 = 2 × 2 × 5, so 7/20 terminates at 0.35."),
          c("3/16", false, "16 = 2 × 2 × 2 × 2, so 3/16 terminates at 0.1875."),
        ]),
      },
      {
        heading: "A recurring decimal can become a fraction",
        paragraphs: [
          "A recurring decimal is still a rational number, which means it can be written as one integer divided by another. Let x = 0.272727... The repeating block has two digits, so multiply by 100 to move the point past one block: 100x = 27.272727... Subtracting x removes the repeating tail: 99x = 27, so x = 27/99 = 3/11.",
          "The multiplier is 10 raised to the length of the repeating block. When only part of the decimal repeats, shift by the block length and by the non-repeating part, then subtract. For 0.41666..., 100x − 10x = 90x = 37.5, so the fraction has numerator 375 and denominator 900, which simplifies to 5/12. The same argument shows that 0.999... equals 1 exactly.",
        ],
        keyTerms: ["recurring decimal", "rational", "numerator"],
        question: "What is 0.444... as a fraction in simplest form?",
        choices: [
          c("4/9", true, "Let x = 0.444... Then 10x − x = 9x = 4, so x = 4/9."),
          c("4/10", false, "4/10 = 0.4 stops after one digit. It does not include the endless 4s."),
          c("44/100", false, "44/100 = 0.44 also stops. The recurring decimal never terminates."),
          c("4/99", false, "This comes from 99x = 4, which uses 100x. A one-digit block is removed by multiplying by 10, so the denominator is 9."),
        ],
        why: "Multiplying by 10 lines up the repeating tail, so subtracting removes it and leaves 9x = 4.",
        rule: "Multiply a recurring decimal by 10 raised to the repeating block length, subtract the original, and solve for the fraction.",
        formula: {
          notation: "x = 0.272727...\n100x = 27.272727...\n99x = 27\nx = 27/99 = 3/11\n0.999...: 10x − x = 9x = 9, so x = 1",
          meaning: "The two copies have the same repeating tail after the decimal point, so subtraction removes it. The block length sets the power of ten.",
          example: "For 0.41666..., 100x − 10x = 90x = 37.5, so x = 375/900 = 5/12. It is less than one and close to 0.4.",
        },
        quickGo: q("Write 0.181818... as a fraction in simplest form.", [
          c("2/11", true, "The block 18 has two digits, so 100x − x = 99x = 18. Thus x = 18/99 = 2/11."),
          c("18/100", false, "This is 0.18 and stops. The repeating decimal needs denominator 99."),
          c("9/50", false, "This equals 18/100 = 0.18, which stops and is not the recurring value."),
          c("18/999", false, "This has three 9s, which would fit a three-digit repeating block. Here the block has two digits, so the denominator is 99."),
        ]),
      },
    ],
    summary: [
      "Can you read and compare decimal columns on both sides of the point?",
      "Can you explain why a trailing zero is silent but an inner zero is not?",
      "Can you multiply decimals and check the size of the answer?",
      "Can you tell whether a fraction terminates from its denominator?",
      "Can you explain what makes a decimal recur?",
      "Can you turn a recurring decimal into a fraction?",
    ],
  },

  addition: {
    hook:
      "A stadium turnstile counts 47 people through one gate and 25 through another. The queues are counted as amounts: forty-seven and twenty-five. Adding the digits 4, 7, 2 and 5 in a row would not describe either queue. How should the two amounts be combined?",
    why:
      "Addition combines two amounts of the same kind. The written method keeps the kinds apart: ones with ones, tens with tens. When a column reaches ten, ten of them are exchanged for one in the next column. Seeing carrying as an exchange makes the method reliable and easy to check.",
    sections: [
      {
        heading: "You can only add things of the same kind",
        paragraphs: [
          "Adding combines counts of the same size. Ones must be added to ones, tens to tens, and hundreds to hundreds. This is why written sums line up by place value, with the digits in matching columns. The digit carries its value with it, so a column never changes what it counts by itself.",
          "Lining up the columns is not tidiness. It is the rule that makes the answer describe a real amount. If a ones digit is added to a tens digit, the sum joins unlike quantities. Adding 52 and 31 means five tens plus three tens and two ones plus one one, giving eight tens and three ones.",
        ],
        keyTerms: ["place value", "column", "digit"],
        question: "Why must 47 + 25 be written with the ones digits under each other?",
        choices: [
          c("So ones are added to ones and tens to tens", true, "Each column holds one place value, so matching columns add counts of the same size."),
          c("Only to keep the page tidy", false, "The alignment is not decoration. Misaligned columns add digits of different place values together."),
          c("Because the larger number must go on top", false, "Either order gives the same total. The important thing is that place-value columns line up."),
          c("Because carrying needs an empty row above", false, "Carrying marks an exchange inside the columns. It does not decide how the digits are aligned."),
        ],
        why: "Columns are counts of the same size, so digits must sit under digits with the same place value.",
        rule: "Only amounts of the same place value can be added, so align the columns before adding.",
        formula: {
          notation: "47 + 25\n= (4 tens + 7 ones) + (2 tens + 5 ones)\n= 6 tens + 12 ones\n= 72",
          meaning: "Aligning tens with tens and ones with ones keeps each column a count of one size. Twelve ones is then exchanged for one ten and two ones.",
          example: "53 + 24 adds 50 + 20 = 70 and 3 + 4 = 7 to get 77. No exchange is needed because the ones total is below ten.",
        },
        quickGo: q("What is 52 + 31?", [
          c("83", true, "5 tens + 3 tens = 8 tens and 2 ones + 1 one = 3 ones, giving 83."),
          c("82", false, "This has the tens right but the ones wrong: 2 + 1 = 3, not 2."),
          c("93", false, "This has an extra ten. Five tens plus three tens is eight tens, giving 83."),
          c("73", false, "This uses 50 + 20 for the tens instead of 50 + 30. The tens total 80, giving 83."),
        ]),
      },
      {
        heading: "Carrying is an exchange, not a trick",
        paragraphs: [
          "In a column that reaches ten or more, ten units are exchanged for one unit in the next column left. In 47 + 25 the ones add to 12. Twelve ones is one ten and two ones, so write 2 in the ones column and carry the ten to the tens column. The amount has not changed; only its written form has.",
          "The carry must then be added with the other tens. Leaving it out loses exactly ten while the working still looks finished. A quick estimate catches that kind of error: 47 + 25 is about 50 + 30 = 80, so 72 has the right size while a missing-ten answer does not.",
        ],
        keyTerms: ["carry", "exchange", "estimate"],
        question: "When 7 + 5 ones make 12 in the ones column, what do you do?",
        choices: [
          c("Write 2 ones and carry 1 ten", true, "Ten of the twelve ones are exchanged for one ten, leaving two ones in the ones column."),
          c("Write 12 in the ones column", false, "A column holds one digit. Writing 12 there would claim twelve ones and no tens."),
          c("Write 1 one and carry 2 tens", false, "The exchange is ten ones for one ten, not one one for two tens. Twelve ones is one ten and two ones."),
          c("Carry all 12 ones to the tens column", false, "Only the full group of ten is exchanged. Two ones stay behind in the ones column."),
        ],
        why: "Ten ones make one ten, so twelve ones is two ones plus a carried ten.",
        rule: "When a column reaches ten or more, keep the ones digit there and carry each group of ten into the next column left.",
        formula: {
          notation: "47 + 25:\nones: 7 + 5 = 12 = 1 ten + 2 ones\nwrite 2, carry 1 ten\ntens: 4 + 2 + 1 = 7\n47 + 25 = 72",
          meaning: "The exchange of ten ones for one ten keeps the total unchanged. The carried ten joins the tens column.",
          example: "For 68 + 27, the ones make 15: write 5 and carry 1 ten. Then 6 + 2 + 1 = 9 tens, giving 95.",
        },
        quickGo: q("Work out 58 + 36.", [
          c("94", true, "8 + 6 = 14, so write 4 and carry 1 ten. Then 5 + 3 + 1 = 9 tens, giving 94."),
          c("84", false, "This forgets the carried ten. The tens are 5 + 3 + 1 = 9, not 8."),
          c("814", false, "This writes the two column totals side by side without exchanging the ten."),
          c("96", false, "Check the ones: 8 + 6 = 14, so the ones digit is 4, not 6."),
        ]),
      },
      {
        heading: "Order does not change the total, and that is useful",
        paragraphs: [
          "Addition is commutative: 47 + 25 and 25 + 47 give the same total. It is also associative, which means grouping three numbers differently leaves the total alone. These properties let you rearrange a sum into an easier order without changing the answer.",
          "One useful strategy is to adjust numbers close to a round value. Replace 198 with 200 − 2 and 203 with 200 + 3, add the round parts, then combine the small adjustments. An estimate works the same way: round first, add, and use the result to judge the size of the exact answer.",
        ],
        keyTerms: ["commutative", "associative", "estimate"],
        question: "Which adjusted calculation works out 198 + 203 most easily?",
        choices: [
          c("(200 − 2) + (200 + 3)", true, "Both numbers are close to 200, so the adjustment only needs −2 + 3 = 1."),
          c("(190 − 2) + (200 + 3)", false, "190 is not as close to 198 as 200 is, so the adjustment is larger and harder."),
          c("(200 − 2) + (200 − 3)", false, "203 is 3 more than 200, not 3 less, so the sign of the adjustment is wrong."),
          c("400 + 2 + 3", false, "This adds the adjustments without keeping the −2. The total would be five too large."),
        ],
        why: "Rounding each number to 200 leaves adjustments that are easy to combine in the head.",
        rule: "Addition can be reordered or regrouped without changing the total, and numbers near a round value can be adjusted before adding.",
        formula: {
          notation: "198 + 203\n= (200 − 2) + (200 + 3)\n= 400 + 1\n= 401\n47 + 25 = 25 + 47 = 72",
          meaning: "The commutative and associative properties allow a simpler grouping. Adjusting near a round number keeps the arithmetic small.",
          example: "For 203 + 198, the adjustments +3 and −2 combine to +1, so 400 + 1 = 401.",
        },
        quickGo: q("Work out 297 + 305 by adjusting to 300.", [
          c("602", true, "297 = 300 − 3 and 305 = 300 + 5. Then 600 − 3 + 5 = 602."),
          c("592", false, "This subtracts both adjustments. The second number is 5 above 300, so its adjustment is +5."),
          c("612", false, "This adds both adjustments as positive. The first number is 3 below 300, so its adjustment is −3."),
          c("605", false, "This keeps +5 but leaves out the −3 adjustment."),
        ]),
      },
    ],
    summary: [
      "Can you explain why digits must be lined up by place value before adding?",
      "Can you carry a ten as an exchange and show where it goes?",
      "Can you use an easy order or a round-number adjustment to add mentally?",
    ],
  },

  subtraction: {
    hook:
      "A jar holds 63 marbles: 40 red and 23 blue. One question asks how many marbles are not blue. Another asks how many more red marbles than blue there are. Both questions use subtraction, but what you start with and what the answer means are different.",
    why:
      "Subtraction reverses addition, so adding the answer back checks the work. The written method is the column method with one new move: when a column cannot lose its digit, exchange one from the next column for ten ones. Naming the two amounts first tells you which reading of the calculation you need.",
    sections: [
      {
        heading: "Two questions, one calculation",
        paragraphs: [
          "Subtraction answers two questions with the same minus sign. A take-away question starts with a whole and removes a part: 52 people on a bus, 19 get off, and 52 − 19 = 33 remain. A difference question compares two amounts and finds the gap: 52 pounds saved against 19 pounds saved is 52 − 19 = 33 pounds more.",
          "The numbers can be the same while the meaning changes. In a take-away question the starting number is the whole. In a difference question the starting number is the larger part. Read the words around the numbers and name what is being removed or compared before calculating.",
        ],
        keyTerms: ["subtraction", "difference", "whole"],
        question: "A bus carries 52 people and 19 get off. Which calculation finds how many are left?",
        choices: [
          c("52 − 19", true, "Starting with the whole 52 and removing 19 leaves 33 people on the bus."),
          c("52 + 19", false, "Adding would increase the number of people. The 19 got off, so they must be removed."),
          c("19 − 52", false, "This subtracts the whole from the part and gives a negative number. The whole 52 comes first."),
          c("52 ÷ 19", false, "Division shares or groups an amount. This question removes a part from a whole."),
        ],
        why: "A take-away question subtracts the part from the whole; a gap question subtracts the smaller amount from the larger.",
        rule: "Subtraction finds what remains after a part is removed or the difference between two amounts, and the wording tells you which one is wanted.",
        formula: {
          notation: "take away: 52 − 19 = 33 left\ndifference: 52 − 19 = 33 more\n52 people on the bus, 19 get off\nSam has £19, Tom has £52: £33 gap",
          meaning: "One subtraction serves both readings. In the take-away reading the whole comes first; in the difference reading the larger amount comes first.",
          example: "Tom has saved £52 and Sam £19. The gap is £52 − £19 = £33, so Tom has £33 more.",
        },
        quickGo: q("A jar has 63 marbles, 23 of them blue. Which calculation gives how many are not blue?", [
          c("63 − 23", true, "The whole is 63 and the blue part is 23, so the part that is not blue is 63 − 23 = 40."),
          c("23 − 63", false, "This subtracts the whole from the part. The whole 63 must come first."),
          c("63 + 23", false, "Adding gives a total larger than the jar. The non-blue marbles are the remaining part, so subtract."),
          c("63 ÷ 23", false, "This asks how many groups of 23 fit in 63, not how many marbles remain."),
        ]),
      },
      {
        heading: "Exchanging is the reverse of carrying",
        paragraphs: [
          "Write larger numbers in columns by place value and start with the ones. In 63 − 28 the ones column cannot take 8 from 3. Exchange one ten from the tens column for ten ones. The tens column drops from 6 to 5 and the ones column rises from 3 to 13. Now 13 − 8 = 5 ones and 5 − 2 = 3 tens, giving 35.",
          "An exchange keeps the value the same because one ten equals ten ones. It is the inverse of the carrying move used in addition. When a column is zero, look one place further left: in 300 − 47, turn one hundred into ten tens, then one ten into ten ones, giving 253. Decimals use the same columns after lining up the decimal points, so 4.20 − 1.65 = 2.55.",
        ],
        keyTerms: ["exchange", "inverse", "column"],
        question: "In 63 − 28, why must you exchange before subtracting?",
        choices: [
          c("The ones column cannot take 8 from 3", true, "One ten is exchanged for ten ones, so the ones become 13 and 13 − 8 can be done."),
          c("Because the tens digit is larger", false, "The tens are fine. The problem is in the ones column, where 3 is less than 8."),
          c("To make the answer bigger", false, "The exchange does not change the value of 63. It only changes the written form to 5 tens and 13 ones."),
          c("Because subtraction always starts with the larger digit", false, "Taking the smaller digit from the larger one gives the wrong answer. Exchange from the next column instead."),
        ],
        why: "When the top digit is smaller, exchange one unit from the column on the left for ten in the current column.",
        rule: "When a column cannot be subtracted, exchange one from the next column left for ten of the current column.",
        formula: {
          notation: "63 − 28:\n6 tens 3 ones = 5 tens 13 ones\n13 − 8 = 5 ones\n5 − 2 = 3 tens\n63 − 28 = 35\ncheck: 35 + 28 = 63",
          meaning: "One ten becomes ten ones, so the amount stays 63 while the ones column has enough to subtract from.",
          example: "For 300 − 47, exchange one hundred for ten tens, then one ten for ten ones: 10 − 7 = 3 ones and 9 − 4 = 5 tens, giving 253.",
        },
        quickGo: q("Work out 52 − 37.", [
          c("15", true, "Exchange one ten: 4 tens and 12 ones. Then 12 − 7 = 5 ones and 4 − 3 = 1 ten, giving 15."),
          c("25", false, "This took the smaller digit from the larger one in each column: 7 − 2 = 5 and 5 − 3 = 2. Subtract in the other order after exchanging."),
          c("115", false, "The exchange changes 52 into 4 tens and 12 ones, not into 115. Then 12 − 7 = 5 and 4 − 3 = 1."),
          c("16", false, "Check the ones: 12 − 7 = 5, not 6."),
        ]),
      },
      {
        heading: "The answer is checkable, because the operation has an inverse",
        paragraphs: [
          "Subtraction is the inverse of addition. Add the answer back to the number removed and you must return to the start. If 300 − 47 = 253, then 253 + 47 = 300, so the calculation checks. A number line shows the same thing as counting up from the smaller amount to the larger one.",
          "An estimate gives a second check on size. For 300 − 47, round to 300 − 50 = 250, so an answer near 250 is plausible. When a positive amount is taken from a positive start, the answer must be smaller than the start. Taking more than you have gives a negative result, such as 12 − 20 = −8, which is allowed and means the whole was too small.",
        ],
        keyTerms: ["inverse", "estimate", "negative"],
        question: "Which addition checks 300 − 47 = 253?",
        choices: [
          c("253 + 47 = 300", true, "Adding the amount removed back to the answer returns the start, so the subtraction is correct."),
          c("300 + 47 = 347", false, "This adds 47 to the start instead of to the answer. It does not check the subtraction."),
          c("253 − 47 = 300", false, "This subtracts 47 again instead of adding it back. 253 − 47 is 206, not 300."),
          c("300 + 253 = 47", false, "Neither the operation nor the numbers are arranged to return the start."),
        ],
        why: "Adding the removed amount to the answer must return the starting number.",
        rule: "Add the answer back to the amount removed to check a subtraction, and use an estimate to reject an answer of the wrong size.",
        formula: {
          notation: "300 − 47 = 253\ncheck: 253 + 47 = 300\nestimate: 300 − 50 = 250\n4.20 − 1.65 = 2.55\ncheck: 2.55 + 1.65 = 4.20",
          meaning: "The inverse operation returns the start. Rounding to nearby numbers checks that the answer is the right size.",
          example: "An answer above 300 for 300 − 47 cannot be right, because a positive amount was removed. The estimate 250 points to an answer near 253.",
        },
        quickGo: q("Which addition proves that 81 − 46 = 35?", [
          c("35 + 46 = 81", true, "Adding the removed amount 46 to the answer 35 returns the start 81."),
          c("35 + 81 = 46", false, "This adds the answer to the start. A check must add the answer to the amount removed."),
          c("46 − 35 = 81", false, "Subtracting the answer does not undo the subtraction. Add the answer back instead."),
          c("81 + 46 = 127", false, "This adds the two original numbers. It does not use the answer to check the subtraction."),
        ]),
      },
    ],
    summary: [
      "Can you tell a take-away question from a difference question?",
      "Can you exchange one ten for ten ones when a column cannot be subtracted?",
      "Can you check a subtraction by adding back and by estimating?",
    ],
  },

  rounding: {
    hook:
      "A stadium announces about forty-eight thousand people. The turnstiles counted 47,832. Nobody is lying and nobody gained 168 people. The exact number was replaced by a nearby round number of a size chosen for the announcement.",
    why:
      "Rounding replaces a number with the nearest number of a chosen accuracy. The accuracy is the place value you round to, so it comes before any digit is read. One digit to the right of that place reports the distance, and exactly halfway is a convention that has to be agreed.",
    sections: [
      {
        heading: "The place you round to decides which digit reports the distance",
        paragraphs: [
          "The accuracy is the place value you round to. Rounding 4,782 to the nearest hundred means the answer must be a multiple of 100, so the hundreds column is the last column kept. The number lies between 4,700 and 4,800. Only the digit immediately to the right of the accuracy measures which neighbour is nearer: here the tens digit is 8.",
          "A deciding digit of 5 or more rounds the kept digit up; 0 to 4 leaves it as it is. All digits farther right are discarded without affecting the choice. This works at every accuracy: for two decimal places, read the third decimal place; for the nearest ten, read the ones digit.",
        ],
        keyTerms: ["accuracy", "nearest", "place value"],
        question: "Round 4,782 to the nearest hundred.",
        choices: [
          c("4,800", true, "The hundreds digit is 7 and the tens digit is 8. Since 8 is 5 or more, round up to 4,800."),
          c("4,700", false, "This reads the wrong digit. The tens digit 8 decides, not the ones digit 2."),
          c("5,000", false, "This rounds to the nearest thousand, not the nearest hundred. The tens digit 8 rounds only the hundreds up."),
          c("4,780", false, "This rounds to the nearest ten. To the nearest hundred, the answer ends in two zeros."),
        ],
        why: "The tens digit sits immediately right of the hundreds place, and 8 rounds the hundreds digit up.",
        rule: "Name the column you are rounding to, read the single digit to its right, and round up when that digit is 5 or more.",
        formula: {
          notation: "4,782 to nearest 100:\nkeep hundreds: 7, read next digit: 8\n8 ≥ 5 → round up\n4,782 → 4,800\n4,749 to nearest 100 → 4,700",
          meaning: "The accuracy names the last column kept. The next digit measures which neighbouring value is nearer.",
          example: "4,782 is 18 away from 4,800 and 82 away from 4,700, so 4,800 is nearer. The tens digit 8 is the report of that distance.",
        },
        quickGo: q("Round 3,951 to the nearest hundred.", [
          c("4,000", true, "The tens digit is 5, so the hundreds digit 9 rounds up. Ten hundreds make a thousand, carrying to give 4,000."),
          c("3,900", false, "This ignores the tens digit 5 and truncates. Since 5 rounds up, the hundreds digit increases."),
          c("3,950", false, "This rounds to the nearest ten, not the nearest hundred."),
          c("3,000", false, "This rounds down to the nearest thousand instead of up at the hundreds column."),
        ]),
      },
      {
        heading: "Halfway is a choice, so it has to be agreed",
        paragraphs: [
          "A number exactly halfway between two candidates is equally close to both, so distance alone cannot choose. 0.65 is halfway between 0.6 and 0.7. In school mathematics the convention is that a tie rounds up, so 0.65 to one decimal place becomes 0.7. Forty-five to the nearest ten becomes 50.",
          "This is a convention, not a fact about numbers, and other systems sometimes use different tie rules. State which rule you used. Rounding a list before adding can also change the total, because each tie nudges the running total in the agreed direction.",
        ],
        keyTerms: ["halfway", "convention", "tie"],
        question: "What is 0.65 rounded to one decimal place under the usual school rule?",
        choices: [
          c("0.7", true, "0.65 is halfway between 0.6 and 0.7, and the school convention rounds a tie up."),
          c("0.6", false, "This rounds the tie down. The school convention rounds halfway cases up."),
          c("0.65", false, "The question asks for one decimal place, so only one digit can remain after the point."),
          c("1.0", false, "This is not nearest to 0.65. It is much farther than either 0.6 or 0.7."),
        ],
        why: "A halfway value needs a tie rule, and the school convention rounds it up.",
        rule: "A number exactly halfway between two rounded values is rounded up by the school convention, and the rule used should be stated.",
        formula: {
          notation: "0.65 is halfway between 0.6 and 0.7\nschool convention: tie rounds up\n0.65 → 0.7\n45 to nearest 10 → 50\n2.34 → 2.3; 2.35 → 2.4",
          meaning: "When the two distances are equal, the agreed tie rule decides. Ties round up by convention.",
          example: "2.35 to one decimal place is exactly halfway, so it rounds up to 2.4. The number 2.34 is below halfway, so it stays 2.3.",
        },
        quickGo: q("What is 3.45 rounded to one decimal place using ties round up?", [
          c("3.5", true, "3.45 is halfway between 3.4 and 3.5, so the tie rule rounds it up to 3.5."),
          c("3.4", false, "This rounds the tie down. Under the school convention the halfway value rounds up."),
          c("3.46", false, "This has two decimal places, not one, and is not rounded."),
          c("4.0", false, "This rounds to the nearest whole number, not to one decimal place."),
        ]),
      },
      {
        heading: "Rounding cascades, and estimates are not answers",
        paragraphs: [
          "Rounding one digit up can carry into the column on its left. In 9.96 to one decimal place, the hundredths digit 6 rounds the tenths digit 9 up to 10. The ten tenths carry into the ones column, so the answer is 10.0, not 9.10. Keep the stated decimal places because the zero shows the accuracy that was asked for.",
          "An estimate replaces the numbers with rounded ones, so it reports size only. It can reject an answer of the wrong magnitude, but it cannot confirm the exact digits. For 412 × 19, 400 × 20 = 8,000 rules out 81,200, yet 7,940 also has the right size. Only the exact calculation decides between plausible answers.",
        ],
        keyTerms: ["carry", "estimate"],
        question: "What is 9.96 rounded to one decimal place?",
        choices: [
          c("10.0", true, "The hundredths digit 6 rounds the tenths 9 up. This carries one whole, so 9.96 becomes 10.0."),
          c("9.10", false, "A single decimal column cannot hold 10. The ten tenths carry into the ones column to make 10.0."),
          c("9.9", false, "This rounds down. The hundredths digit is 6, which is 5 or more, so the tenths digit rounds up."),
          c("10.96", false, "This rounds to a whole number but leaves the old decimal digits. One decimal place leaves only the tenths column."),
        ],
        why: "Ten tenths carry into the ones column, and the tenths place is shown as 0 to keep one decimal place.",
        rule: "When rounding up makes a digit 10, carry into the next column left and keep the zero in the rounded place.",
        formula: {
          notation: "9.96 to 1 d.p.\nhundredths digit 6 rounds 9 up\n9.9 + 0.1 = 10.0\nestimate: 412 × 19 ≈ 400 × 20 = 8,000",
          meaning: "The rounded digit reaches ten and carries to the left. The estimate gives the size but not the exact digits.",
          example: "The exact product 412 × 19 is 7,828, which fits the estimate 8,000. An answer of 78,280 is ten times too large and is rejected.",
        },
        quickGo: q("An estimate gives 298 × 41 ≈ 300 × 40 = 12,000. Which result is impossible?", [
          c("121,770", true, "This is about ten times 12,000, so its magnitude is far beyond what the estimate allows."),
          c("12,177", false, "This is close to 12,000, so it has a plausible size. The estimate cannot reject it."),
          c("11,800", false, "This is near 12,000 and has the right size. An estimate cannot prove or reject it on size alone."),
          c("12,500", false, "This is a little above 12,000, which is a plausible size for the product."),
        ]),
      },
    ],
    summary: [
      "Can you choose the accuracy and read only the deciding digit?",
      "Can you explain why halfway values need an agreed convention?",
      "Can you handle a rounding carry and use an estimate to reject wrong sizes?",
    ],
  },

  multiplication: {
    hook:
      "A hall has fourteen rows of twenty-three chairs. Nobody counts every chair. The seats form a rectangle, and the rectangle can be cut into easy pieces: ten rows of twenty-three and four rows of twenty-three.",
    why:
      "Multiplication joins equal groups. Splitting a number by place value cuts one hard product into easy products, then adds the parts back. Place value also explains why the tens row of a written multiplication shifts one column left, and why multiplying by a number below one makes a product smaller.",
    sections: [
      {
        heading: "Multiplication joins equal groups",
        paragraphs: [
          "Multiplication combines equal groups. Four groups of three make twelve, which is also 3 + 3 + 3 + 3. An array shows the same groups as rows and columns, for example four rows of three counters. Each factor is one of the numbers being multiplied, and the product is the total count.",
          "Times table facts store these products so they do not need rebuilding each time. Multiplication is commutative: swapping the factors leaves the product unchanged, so 4 × 3 and 3 × 4 both make 12. Knowing both orders doubles the facts you can use.",
        ],
        keyTerms: ["factor", "product", "array", "commutative"],
        question: "A tray has 4 rows of 3 cups. How many cups are there?",
        choices: [
          c("12", true, "Four equal groups of three make 4 × 3 = 12 cups."),
          c("7", false, "Seven is 4 + 3, which adds one row to one group. There are four groups of three."),
          c("4", false, "Four is the number of rows, not the total count of cups."),
          c("3", false, "Three is the number of cups in one row, not in all four rows."),
        ],
        why: "Four equal groups of three multiply to twelve; adding 4 + 3 would mix the two numbers wrongly.",
        rule: "Multiplication counts a number of equal groups, and swapping the two factors leaves the product unchanged.",
        formula: {
          notation: "4 groups of 3\n4 × 3 = 3 + 3 + 3 + 3 = 12\nfactor × factor = product\n6 × 7 = 7 × 6 = 42",
          meaning: "A factor counts the groups and the other factor counts the size of each group. The product is the total.",
          example: "Six rows of seven seats make 42 seats. Seven rows of six seats also make 42, because the order of the factors does not matter.",
        },
        quickGo: q("Which expression shows 5 groups of 6?", [
          c("5 × 6", true, "Five equal groups with six in each group is the product 5 × 6."),
          c("5 + 6", false, "Addition joins one group of five with one group of six. This question has five groups of six."),
          c("6 − 5", false, "Subtraction finds a difference. It does not count equal groups."),
          c("6 ÷ 5", false, "Division shares or groups an amount. Five groups of six is a multiplication."),
        ]),
      },
      {
        heading: "Split by place value",
        paragraphs: [
          "To multiply a larger number, partition it by place value and multiply each part by the same factor. For 23 × 4, split 23 into 20 and 3. Then 20 × 4 = 80 and 3 × 4 = 12, and 80 + 12 = 92. The distributive law justifies this: the multiplier reaches every part of the split number.",
          "The grid method draws the same split as a rectangle cut into two blocks. Short multiplication writes it in columns. When 3 × 4 gives 12, write the 2 ones and carry one ten into the tens column. The carry is an exchange of ten ones for one ten, so the columns keep their place value.",
        ],
        keyTerms: ["partition", "distributive law", "grid method", "carry"],
        question: "What is 23 × 4?",
        choices: [
          c("92", true, "Split 23 into 20 and 3. Then 20 × 4 = 80 and 3 × 4 = 12, and 80 + 12 = 92."),
          c("83", false, "This adds only the 3 × 4 = 12 poorly or drops tens. The full product is 80 + 12 = 92."),
          c("86", false, "This looks like doubling. Multiply each place-value part by 4: 80 + 12 = 92."),
          c("812", false, "This writes the partial products side by side without adding them: 80 and 12 cannot stay in separate columns like that."),
        ],
        why: "Partition 23 into 20 and 3, multiply both parts by 4, then add the partial products.",
        rule: "To multiply by place value, split the number into its column parts, multiply each part by the same factor, and add the results.",
        formula: {
          notation: "23 × 4 = (20 + 3) × 4\n= 20 × 4 + 3 × 4\n= 80 + 12\n= 92\n34 × 6 = 30 × 6 + 4 × 6 = 180 + 24 = 204",
          meaning: "The distributive law multiplies every part of the split number by the factor. Adding the two parts returns the full product.",
          example: "For 34 × 6, multiply 30 by 6 to get 180 and 4 by 6 to get 24. Adding gives 204.",
        },
        quickGo: q("Work out 47 × 3.", [
          c("141", true, "Split 47 into 40 and 7. Then 40 × 3 = 120, 7 × 3 = 21, and 120 + 21 = 141."),
          c("121", false, "This adds 120 + 1. The ones part is 7 × 3 = 21, not 1."),
          c("147", false, "This treats 7 × 3 as 27. The correct ones product is 21, and 120 + 21 = 141."),
          c("132", false, "This adds 12 instead of 21 for the ones part. 40 × 3 = 120 and 7 × 3 = 21."),
        ]),
      },
      {
        heading: "The second partial product moves one column left",
        paragraphs: [
          "For 23 × 14, split 14 into 10 and 4. Ten rows of 23 give 230, and four rows give 92. These are the partial products. Their sum is 322. The 1 in 14 sits in the tens column, so it counts ten, not one. That is why the second partial product shifts one column left in a written method.",
          "The full area model has four blocks: ten by twenty, ten by three, four by twenty and four by three. Their areas are 200, 30, 80 and 12, which add to 322 again. Every digit meets every digit, so the four blocks account for the whole rectangle.",
        ],
        keyTerms: ["partial product", "shift", "area model"],
        question: "What is 23 × 14?",
        choices: [
          c("322", true, "23 × 10 = 230 and 23 × 4 = 92, so 230 + 92 = 322."),
          c("115", false, "This adds 23 and 92. The tens product is 230, not 23, because the 1 in 14 is worth ten."),
          c("230", false, "This is only the tens partial product. The four ones still need to add 92."),
          c("92", false, "This is only the ones partial product. It leaves out the ten rows of 23."),
        ],
        why: "The 1 in 14 counts ten, so 23 × 10 = 230 is the first partial product, then 23 × 4 = 92.",
        rule: "When multiplying by a two-digit number, each digit multiplies the whole top number and the tens partial product shifts one column left.",
        formula: {
          notation: "23 × 14 = 23 × 10 + 23 × 4\n= 230 + 92\n= 322\n34 × 12 = 340 + 68 = 408",
          meaning: "Splitting 14 into 10 and 4 gives two partial products. The tens product is ten times larger, so it is shifted one column left.",
          example: "For 34 × 12, ten lots of 34 make 340 and two lots make 68. Adding gives 408.",
        },
        quickGo: q("Work out 17 × 13.", [
          c("221", true, "17 × 10 = 170 and 17 × 3 = 51, so 170 + 51 = 221."),
          c("68", false, "This adds 17 and 51. The tens product is 170, ten times 17, not 17."),
          c("201", false, "Check the addition: 170 + 51 = 221, not 201."),
          c("191", false, "This adds 170 + 21. The ones product is 17 × 3 = 51, not 21."),
        ]),
      },
      {
        heading: "Predict the size before you work",
        paragraphs: [
          "Multiplication does not always make a number larger. When the multiplier is below 1, the product is smaller than the other factor, because multiplication by a proper fraction takes a part of the amount. Half of a half is a quarter, so 0.5 × 0.5 = 0.25. A multiplier above 1 makes the product larger.",
          "For decimals, multiply the digits as whole numbers and count the total decimal places in the factors to place the decimal point. Then check the size. In 0.4 × 0.6, four times six is 24 and two decimal places give 0.24, which is below 0.4 as expected. An estimate catches a misplaced point before it is accepted.",
        ],
        keyTerms: ["multiplier", "decimal places", "estimate"],
        question: "Which product must be less than 0.4?",
        choices: [
          c("0.4 × 0.6", true, "The multiplier 0.6 is below 1, so taking six tenths of 0.4 gives a product smaller than 0.4."),
          c("0.4 × 1.5", false, "The multiplier 1.5 is above 1, so the product is larger than 0.4."),
          c("0.4 × 2", false, "Multiplying by 2 doubles 0.4, so the product is larger."),
          c("0.4 × 1.2", false, "The multiplier 1.2 is above 1, so the product is larger than 0.4."),
        ],
        why: "A multiplier below 1 takes a part of the other factor, making the product smaller.",
        rule: "Multiplying by a number below 1 makes a product smaller than the other factor, while multiplying by a number above 1 makes it larger.",
        formula: {
          notation: "0.4 × 0.6:\n4 × 6 = 24\n1 + 1 = 2 decimal places\n0.4 × 0.6 = 0.24\n0.24 < 0.4 because 0.6 < 1\n0.5 × 0.5 = 0.25",
          meaning: "The decimal places of the factors add. The size check uses the multiplier: below 1 shrinks the other factor, above 1 grows it.",
          example: "Half of half is a quarter, so 0.5 × 0.5 = 0.25, which is less than both factors. Multiplying 0.5 by 2 gives 1, which is larger.",
        },
        quickGo: q("Without calculating, is 0.7 × 0.8 more or less than 0.7?", [
          c("Less", true, "The multiplier 0.8 is below 1, so 0.7 × 0.8 takes eight tenths of 0.7 and is smaller than 0.7."),
          c("More", false, "A multiplier below 1 takes a part of the number. It does not increase it."),
          c("Equal", false, "Multiplying by 0.8 changes the amount unless the other factor is zero."),
          c("It cannot be decided without calculating", false, "Compare the multiplier with 1: 0.8 is below 1, which settles the direction."),
        ]),
      },
    ],
    summary: [
      "Can you describe multiplication as equal groups and name the factors and product?",
      "Can you split a number by place value to multiply?",
      "Can you explain why the tens partial product shifts one column left?",
      "Can you predict whether a product is larger or smaller before calculating?",
    ],
  },

  division: {
    hook:
      "A coach has 156 players and four minibuses of the same size. One question asks how many players fit in each bus. Another asks how many groups of four players can be made. Both use 156 ÷ 4, but what does the answer describe?",
    why:
      "Division undoes multiplication, so multiplying the answer by the divisor checks the work. Sharing and grouping are two readings of the same calculation, and they give a remainder different meanings. The written method shares from the left and carries each remainder into the next column as ten.",
    sections: [
      {
        heading: "Two readings, one calculation",
        paragraphs: [
          "Sharing splits an amount into a known number of equal parts and asks for the size of each part. Grouping knows the size of each group and asks how many groups can be made. Both use the same calculation. Thirteen sweets shared between four children uses 13 ÷ 4, and packing them into groups of four also uses 13 ÷ 4.",
          "A remainder means something different in each reading. In sharing, 13 ÷ 4 = 3 remainder 1 means each child gets 3 sweets and 1 sweet cannot be shared without cutting it. In grouping it means 3 full groups of four can be made and 1 sweet is left over. The quotient is the answer to the calculation; the words around it tell you what the quotient counts.",
        ],
        keyTerms: ["sharing", "grouping", "remainder", "quotient"],
        question: "13 sweets are shared equally among 4 children. What does the remainder 1 mean?",
        choices: [
          c("One sweet is left that cannot be shared fairly", true, "Sharing gives each child 3 sweets with 1 left over, and that sweet cannot be split without cutting it."),
          c("Each child gets 1 sweet", false, "The quotient 3 says each child gets 3 sweets. The remainder is what is left over."),
          c("There is 1 more child", false, "The number of children is fixed at 4. The remainder counts sweets, not children."),
          c("The answer is 1", false, "The quotient is 3 with remainder 1. One is the leftover amount, not the share each child gets."),
        ],
        why: "In sharing, the remainder is the part left over that cannot make another equal share.",
        rule: "Sharing asks for the size of each part and grouping asks for the number of groups; the remainder has a different meaning in each reading.",
        formula: {
          notation: "13 ÷ 4 = 3 remainder 1\nshare: 3 each, 1 sweet left\ngroup into 4s: 3 full groups, 1 left over\n156 ÷ 4 = 39",
          meaning: "The same division gives the same quotient and remainder. The reading decides whether the quotient counts a share size or a number of groups.",
          example: "156 players in 4 minibuses gives 39 players per minibus. Grouping 156 players into groups of 4 gives 39 groups of 4.",
        },
        quickGo: q("A coach has 96 players and fills buses holding 24 players each. Which reading is this?", [
          c("Grouping, because the group size is known", true, "The size of each group is fixed at 24, and the question asks how many groups or buses are needed."),
          c("Sharing, because the amount is divided", false, "Sharing has a known number of parts and asks for the size of each part. Here the part size is known."),
          c("Subtraction, because players leave", false, "Repeated subtraction can model grouping, but the direct reading here is division by a known group size."),
          c("Multiplication, because groups are equal", false, "Multiplication would count the total from a known number of groups. Here the number of groups is unknown."),
        ]),
      },
      {
        heading: "The written method shares by column and carries what is left",
        paragraphs: [
          "In the written method, start at the leftmost column. For 156 ÷ 4, one hundred cannot make four whole hundreds, so exchange it for ten tens. Now 15 tens are shared into four groups. Each group gets 3 tens, and 3 tens are left over. You carry the remainder into the ones column as 30 ones; add the 6 ones already there to get 36 ones. Sharing 36 ones into four gives 9 each, so the quotient is 39.",
          "Each step changes the form of the number without changing its value. The divisor is 4, the number of equal shares. Dropping a remainder would make the answer too small, because the dropped part still has value. Check by multiplying: 39 × 4 = 156. If the product returns the dividend 156, the division is correct.",
        ],
        keyTerms: ["written method", "remainder", "carry", "divisor"],
        question: "In 156 ÷ 4, after sharing 15 tens and getting 3 tens with 3 tens left, what happens to the 3 tens?",
        choices: [
          c("They become 30 ones and join the 6 ones", true, "Three tens is 30 ones. Adding the 6 ones gives 36 ones, which shares into four as 9 each."),
          c("They are dropped as a remainder", false, "Dropping them loses 30 from the value and makes the quotient too small."),
          c("They are written beside the answer", false, "A remainder from one column must be carried into the next column, not parked beside the answer."),
          c("They become 3 ones", false, "Three tens equals 30 ones, not 3 ones. Place value makes each ten ten ones."),
        ],
        why: "A remainder of 3 tens is 30 ones, so it joins the ones column before the next share.",
        rule: "In written division, carry any remainder into the next column right as ten times its value and check by multiplying the quotient by the divisor.",
        formula: {
          notation: "156 ÷ 4:\n1 hundred = 10 tens; 10 + 5 = 15 tens\n15 tens ÷ 4 = 3 tens, remainder 3 tens\n3 tens = 30 ones; + 6 = 36 ones\n36 ÷ 4 = 9\nquotient: 39\ncheck: 39 × 4 = 156",
          meaning: "Each column is shared from the left, and every remainder is converted into ten of the next column down before continuing.",
          example: "For 96 ÷ 8, 9 tens ÷ 8 gives 1 ten with 1 ten left over. That becomes 10 ones, plus 6 makes 16 ones, and 16 ÷ 8 = 2. The quotient is 12.",
        },
        quickGo: q("Work out 85 ÷ 5.", [
          c("17", true, "8 tens ÷ 5 = 1 ten with 3 tens left. Then 30 ones + 5 ones = 35 ones, and 35 ÷ 5 = 7, giving 17."),
          c("11", false, "This divides each digit separately: 8 ÷ 5 and 5 ÷ 5. It ignores the 3 tens carried over."),
          c("16", false, "Check the ones: 35 ÷ 5 = 7, not 6."),
          c("15", false, "Check the multiplication: 15 × 5 = 75, not 85."),
        ]),
      },
      {
        heading: "Division does not always make smaller",
        paragraphs: [
          "Dividing by a number greater than 1 makes the amount smaller. Dividing by a number below 1 makes it larger, because more than one divisor fits into each whole. In 47 ÷ 0.5, each whole holds two halves, so 47 holds 94 halves. The quotient is larger than the dividend 47, and that is correct.",
          "Compare the divisor with 1 before predicting the size. A remainder is not yet a decimal: 13 ÷ 4 = 3 remainder 1 equals 3.25 because the remaining 1 becomes 10 tenths, shared into four gives 2 tenths, and the remaining 2 tenths become 20 hundredths, shared into four gives 5 hundredths. Check division by multiplying the quotient by the divisor (and adding the remainder if there is one).",
        ],
        keyTerms: ["quotient", "divisor", "dividend", "remainder"],
        question: "What is 47 ÷ 0.5?",
        choices: [
          c("94", true, "Each whole contains two halves, so 47 wholes contain 47 × 2 = 94 halves."),
          c("23.5", false, "This halves 47. Dividing by 0.5 asks how many halves fit, which is the opposite of halving."),
          c("47.5", false, "This adds 0.5 to 47. Division by 0.5 counts halves, not adds a half."),
          c("9.4", false, "This divides by 5 instead of 0.5. Dividing by 0.5 is multiplying by 2, giving 94."),
        ],
        why: "Dividing by 0.5 is the same as multiplying by 2, because every whole holds two halves.",
        rule: "Dividing by a number below 1 gives a quotient larger than the dividend; compare the divisor with 1 before you predict.",
        formula: {
          notation: "47 ÷ 0.5 = 47 ÷ 1/2 = 47 × 2 = 94\ncheck: 94 × 0.5 = 47\n13 ÷ 4 = 3 remainder 1 = 3.25\n3 ÷ 4 = 0.75",
          meaning: "Dividing by one half is multiplying by its reciprocal 2. A remainder continues into decimal columns by carrying ten of the next column.",
          example: "Three pounds shared between four people gives seventy-five pence each, 0.75, not three pounds. The remainder carried into tenths and hundredths.",
        },
        quickGo: q("Without calculating, is 80 ÷ 0.4 larger or smaller than 80?", [
          c("Larger", true, "The divisor 0.4 is below 1, so more than one divisor fits into every whole. The quotient is larger than 80."),
          c("Smaller", false, "Dividing shrinks an amount only when the divisor is above 1. Here 0.4 is below 1."),
          c("Equal", false, "Dividing by 0.4 changes the amount. Only dividing by 1 leaves it equal."),
          c("It cannot be decided without calculating", false, "Compare the divisor 0.4 with 1: below 1 means a larger quotient."),
        ]),
      },
    ],
    summary: [
      "Can you explain sharing and grouping and interpret a remainder in each?",
      "Can you use written division and carry each remainder into the next column?",
      "Can you predict whether a quotient is larger or smaller from the divisor?",
    ],
  },

  negatives: {
    hook:
      "An underground car park numbers its floors minus one, minus two and minus three. Minus two does not mean you take away two cars. It is a floor, two levels below the street. A negative number is a position, not a subtraction instruction.",
    why:
      "Temperatures below zero, debts, depths and points below an axis all use negative numbers. The sign shows which side of zero a value sits on. The digits show how far from zero it is. Ordering, adding, subtracting and multiplying negatives all follow from that number-line picture, and fractions follow the same rules.",
    sections: [
      {
        heading: "Below zero is still a position",
        paragraphs: [
          "A negative number is a position on the number line, left of zero. The sign says which side of zero the number lies on, and the digits say how far from zero it sits. Minus seven and positive seven are both seven steps from zero, on opposite sides. Minus two is two steps left of zero.",
          "Ordering negatives surprises people who compare digits. Seven is greater than two, but minus seven sits further left than minus two, so minus seven is smaller. Read the number line from left to right to go from smallest to largest. A temperature of minus seven is colder than minus two, which confirms the comparison.",
        ],
        keyTerms: ["negative number", "number line", "position"],
        question: "Which number is smaller, −7 or −2?",
        choices: [
          c("−7", true, "−7 sits further left on the number line, so it is the smaller number."),
          c("−2", false, "−2 is closer to zero and to the right of −7, so it is the larger of the two."),
          c("They are equal", false, "Both are negative but they sit at different positions. −7 is five steps further left."),
          c("It cannot be decided", false, "Put both on the number line: further left is smaller, so −7 is smaller."),
        ],
        why: "On a number line, values further left are smaller, and −7 lies left of −2.",
        rule: "A negative number is a position left of zero, and the value further left on the number line is smaller.",
        formula: {
          notation: "−7 < −2 < 0 < 2\n−7 is 7 steps left of 0\n−2 is 2 steps left of 0\nfloors: −3 < −2 < −1 < 0",
          meaning: "The sign gives the side of zero and the digits give the distance from zero. Reading left to right orders the values from smallest to largest.",
          example: "A floor labelled −3 is below a floor labelled −1. A temperature of −5°C is colder than −2°C because −5 is further left.",
        },
        quickGo: q("Put −4, 3, −9 and 0 in order from smallest to largest.", [
          c("−9, −4, 0, 3", true, "Read left to right on the number line: −9 is furthest left, then −4, then 0, then 3."),
          c("−4, −9, 0, 3", false, "−9 is further left than −4, so −9 must come first."),
          c("0, 3, −4, −9", false, "This starts with the non-negative values. Negative values sit left of zero and are smaller."),
          c("3, 0, −4, −9", false, "This is largest to smallest, the reverse of what was asked."),
        ]),
      },
      {
        heading: "Adding moves right, subtracting moves left",
        paragraphs: [
          "Adding a positive number moves right on the number line, and adding a negative number moves left. Subtracting a positive number moves left. Subtracting a negative number undoes a move to the left, so it moves right. The operation names the move and the sign names the direction.",
          "That is why 5 − (−3) = 8. Start at 5 and remove a move of three to the left, which sends you three steps right. Write the subtraction of a negative as adding its positive size: 5 + 3 = 8. Check by subtracting back with 8 + (−3) = 5.",
        ],
        keyTerms: ["number line", "direction", "subtract"],
        question: "What is 5 − (−3)?",
        choices: [
          c("8", true, "Subtracting −3 moves three steps right from 5, so the answer is 8."),
          c("2", false, "This subtracts the size 3 instead of reversing its direction. Subtracting a negative moves right."),
          c("−8", false, "This moves left from 5 and gives the wrong sign. Removing a leftward move sends you right."),
          c("−2", false, "This both subtracts the size and reverses the wrong way. Start at 5 and move right 3."),
        ],
        why: "Subtracting a negative is adding its positive size, so 5 − (−3) = 5 + 3 = 8.",
        rule: "On the number line adding moves right, subtracting moves left, and subtracting a negative moves right.",
        formula: {
          notation: "5 − (−3) = 5 + 3 = 8\ncheck: 8 + (−3) = 5\n3 − (−6) = 3 + 6 = 9\n−4 + 7 = 3",
          meaning: "Removing a move to the left reverses it into a move to the right. Rewriting the double sign as addition makes the direction clear.",
          example: "Starting at 5 and undoing a leftward move of 3 lands at 8. Adding the negative back gives 8 + (−3) = 5, returning to the start.",
        },
        quickGo: q("Work out 3 − 8.", [
          c("−5", true, "Start at 3 and move left 8 places. The move passes zero and lands at −5."),
          c("5", false, "This subtracts the smaller number from the larger. Start at 3 and move left, so the answer is negative."),
          c("−11", false, "This adds the sizes and keeps a negative sign. Subtraction moves left from 3, five places to −5."),
          c("11", false, "This adds 3 and 8. Subtraction moves left from 3, giving −5."),
        ]),
      },
      {
        heading: "Two negatives give a positive",
        paragraphs: [
          "Each negative factor flips the sign of a product. One flip makes the product negative, and two flips cancel to make it positive. So (−2) × (−3) = 6. Division follows the same rule because division asks what number times the divisor gives the result. A positive divided by a negative is negative, and a negative divided by a negative is positive.",
          "A pattern shows why the sign rule is forced. Hold the second factor at −3 and lower the first factor by one each time: 3 × (−3) = −9, 2 × (−3) = −6, 1 × (−3) = −3, 0 × (−3) = 0. The product rises by 3 each step. Continuing gives (−1) × (−3) = 3 and (−2) × (−3) = 6.",
        ],
        keyTerms: ["factor", "product", "negative"],
        question: "What is (−2) × (−3)?",
        choices: [
          c("6", true, "Both factors are negative. Two sign flips give a positive product, and 2 × 3 = 6."),
          c("−6", false, "One negative factor would give −6. With two negative factors the signs cancel."),
          c("−5", false, "This subtracts the sizes. Multiplication uses the sizes 2 and 3, which multiply to 6, and two negatives give positive."),
          c("1", false, "This adds the numbers rather than multiplying them. The product is 2 × 3 with a positive sign."),
        ],
        why: "Two negative factors flip the sign twice, returning to positive, and the sizes multiply to six.",
        rule: "Each negative factor flips the sign, so two negative factors give a positive product or quotient.",
        formula: {
          notation: "3 × (−3) = −9\n2 × (−3) = −6\n1 × (−3) = −3\n0 × (−3) = 0\n(−1) × (−3) = 3\n(−2) × (−3) = 6",
          meaning: "Keeping one factor fixed and lowering the other by one makes the product rise by the size of the fixed factor. The pattern forces the negative-times-negative result to be positive.",
          example: "Two negative factors give a positive product: (−2) × (−3) = 6. With one negative factor, (−5) × 3 = −15.",
        },
        quickGo: q("Work out (−4) × 5.", [
          c("−20", true, "There is one negative factor, so the product is negative. Four times five is 20, giving −20."),
          c("20", false, "This ignores the negative sign. One negative factor makes the product negative."),
          c("−9", false, "This adds the sizes with a negative sign. Multiplication multiplies 4 by 5, not adds 4 and 5."),
          c("9", false, "This adds 4 and 5. The operation is multiplication, and one factor is negative."),
        ]),
      },
      {
        heading: "A fraction can sit below zero too",
        paragraphs: [
          "A negative fraction sits left of zero on the same number line. Minus three quarters and minus two thirds are both negative, so rewrite them with a common denominator to compare: −3/4 = −9/12 and −2/3 = −8/12. Because −9/12 is further left, −3/4 is smaller.",
          "The four operations use the same sign rules as integers. Add or subtract fractions only after finding a common denominator. Decide the sign of a multiplication or division before working with the sizes, and divide by a fraction by multiplying by its reciprocal. In (−2/3) × (−1/2), the two negatives give a positive product, and the numerator and denominator multiply to 1/3.",
        ],
        keyTerms: ["common denominator", "reciprocal", "numerator"],
        question: "Which is smaller, −3/4 or −2/3?",
        choices: [
          c("−3/4", true, "In twelfths, −3/4 = −9/12 and −2/3 = −8/12. −9/12 is further left, so −3/4 is smaller."),
          c("−2/3", false, "−2/3 is closer to zero than −3/4. On the negative side, closer to zero means larger."),
          c("They are equal", false, "Their sizes differ: 3/4 = 9/12 is larger than 8/12 = 2/3, and both are negative."),
          c("It cannot be decided", false, "Use a common denominator of 12: −9/12 is less than −8/12."),
        ],
        why: "With a common denominator, −9/12 lies further left than −8/12, so −3/4 is smaller.",
        rule: "Negative fractions follow the same number-line order and sign rules as whole numbers; find a common denominator before comparing or adding.",
        formula: {
          notation: "−3/4 = −9/12, −2/3 = −8/12\n−9/12 < −8/12, so −3/4 < −2/3\n−2/3 + 1/4 = −8/12 + 3/12 = −5/12\n−3/4 ÷ 2/5 = −(3/4 × 5/2) = −15/8",
          meaning: "A common denominator makes piece sizes equal. For multiplication and division, decide the sign first, then work with the sizes and the reciprocal.",
          example: "−3/4 divided by 2/5 has one negative value, so the answer is negative. Multiplying by the reciprocal 5/2 gives 15/8, so the answer is −15/8.",
        },
        quickGo: q("Work out −1/2 + 3/4.", [
          c("1/4", true, "Rewrite −1/2 as −2/4. Then −2/4 + 3/4 = 1/4."),
          c("−1/4", false, "Check the signs: −2 + 3 = 1, so the sum is positive, not negative."),
          c("1/2", false, "This changes −1/2 to −1/4 before adding, which changes its value. Use −2/4."),
          c("5/4", false, "This adds the sizes instead of the signed numerators. The numerators are −2 and 3, which sum to 1."),
        ]),
      },
    ],
    summary: [
      "Can you order negative numbers on a number line?",
      "Can you add a positive and a negative number across zero?",
      "Can you subtract a negative and explain why it moves right?",
      "Can you apply the sign rules to products?",
      "Can you apply the sign rules to quotients?",
      "Can you compare and calculate with negative fractions?",
    ],
  },

  "order-ops": {
    hook:
      "Two people read the same expression: 2 + 3 × 4. One gets 20 and the other gets 14. Neither made an arithmetic slip. They disagree about which operation runs first, and a written expression has no tone of voice to settle it.",
    why:
      "An agreed order of operations lets every reader get the same value. Multiplication runs before addition because a product is already one amount. Brackets let a problem say which amount it means. Knowing the order and the reason makes it possible to read, evaluate and build expressions reliably.",
    sections: [
      {
        heading: "An expression must mean one thing",
        paragraphs: [
          "An expression with more than one operation needs one agreed reading. The order of operations is that agreement. Without it, 2 + 3 × 4 could be read left to right as 5 × 4 = 20, or with the product first as 2 + 12 = 14. Calculators and spreadsheets follow the same agreed order.",
          "Multiplication binds more tightly because a product is one amount. Three times four is twelve, made of four groups of three. The 2 in front is added to that whole amount once. Reading left to right treats the 3 as something to add before multiplying, which changes the expression.",
        ],
        keyTerms: ["order of operations", "operation", "product"],
        question: "What is the value of 2 + 3 × 4?",
        choices: [
          c("14", true, "Multiply first: 3 × 4 = 12, then add 2 to get 14."),
          c("20", false, "This adds 2 + 3 first. Multiplication comes before addition, so 3 × 4 must run first."),
          c("24", false, "This multiplies all the numbers. Only 3 and 4 are multiplied, then 2 is added."),
          c("9", false, "This adds 2 + 3 and then adds 4. The expression contains a multiplication sign."),
        ],
        why: "The product 3 × 4 is one amount of 12, and 2 is added to it once.",
        rule: "An expression has one agreed value: do multiplication before addition because a product is a single amount.",
        formula: {
          notation: "2 + 3 × 4\n= 2 + 12\n= 14\n(2 + 3) × 4 = 20",
          meaning: "The multiplication is worked out first. A bracket would change which part is treated as one amount.",
          example: "For 4 + 3 × 5, multiply 3 × 5 = 15 and add 4 to get 19. With brackets, (4 + 3) × 5 = 35.",
        },
        quickGo: q("What is 5 + 2 × 6?", [
          c("17", true, "Multiply 2 × 6 = 12 first, then add 5 to get 17."),
          c("42", false, "This adds 5 + 2 = 7 first and then multiplies by 6. Multiplication must come first."),
          c("30", false, "This multiplies 5 × 6 and ignores the 2. The product is 2 × 6 = 12, then add 5."),
          c("12", false, "This works out 2 × 6 but forgets to add the 5."),
        ]),
      },
      {
        heading: "Brackets, then powers, then multiply and divide",
        paragraphs: [
          "The order is: brackets first, then powers (also called indices), then multiplication and division, then addition and subtraction. Work inside the innermost brackets first. Multiplication and division share the same rank, so when both appear, work from left to right. Addition and subtraction also share a rank and work from left to right.",
          "A power is a short way to write repeated multiplication. In 2³, the base is 2 and the exponent 3 means 2 × 2 × 2 = 8. Work out the power before multiplying the result by anything around it. Division and multiplication share a rank, so 12 ÷ 3 × 2 = 4 × 2 = 8, not 2; the division applies only to the number just after it.",
        ],
        keyTerms: ["brackets", "power", "base", "left to right"],
        question: "What is 3 + 2³ × 2?",
        choices: [
          c("19", true, "The power 2³ = 8. Then 8 × 2 = 16, and 3 + 16 = 19."),
          c("22", false, "This adds 3 + 8 = 11 first and then doubles it. Multiplication comes before addition."),
          c("16", false, "This works out 2³ × 2 = 16 but leaves out the 3."),
          c("11", false, "This works out 3 + 2³ = 11 but does not multiply by the 2 at the end."),
        ],
        why: "Do the power first, then the multiplication, then the addition.",
        rule: "Work through brackets, powers, multiplication and division, then addition and subtraction, using left to right only for operations of the same rank.",
        formula: {
          notation: "3 + 2³ × 2\n= 3 + 8 × 2\n= 3 + 16\n= 19\n36 ÷ (2 + 4) × 3 = 36 ÷ 6 × 3 = 6 × 3 = 18",
          meaning: "The power is evaluated before the multiplication, and the bracket is evaluated before the division. Operations of equal rank run left to right.",
          example: "Inside 36 ÷ (2 + 4) × 3, the bracket gives 6. Then 36 ÷ 6 = 6 and 6 × 3 = 18.",
        },
        quickGo: q("Work out 20 ÷ 5 × 2.", [
          c("8", true, "Division and multiplication have equal rank, so work left to right: 20 ÷ 5 = 4, then 4 × 2 = 8."),
          c("2", false, "This multiplies 5 × 2 first. Division and multiplication share a rank, so divide first from the left."),
          c("4", false, "This divides 20 by 5 and stops. The expression still has a × 2 to apply."),
          c("40", false, "This multiplies by 2 before dividing by 5. Left to right requires the division first."),
        ]),
      },
      {
        heading: "You can add brackets, not only obey them",
        paragraphs: [
          "Brackets can be added to say which part of an expression is one amount. The same numbers can give different values with different grouping: 3 + 4 × 5 = 23, while (3 + 4) × 5 = 35. Brackets are a tool for expressing the grouping you mean, not just a rule to obey.",
          "To choose where brackets go, work backwards from the target value. In 8 + 2 × 5, the unbracketed value is 18. To reach 50, the addition must be grouped first: (8 + 2) × 5. After writing a bracket, substitute the numbers back in to check that the value is the one you wanted.",
        ],
        keyTerms: ["brackets", "substitute", "grouping"],
        question: "Where must brackets go so that 3 + 4 × 5 equals 35?",
        choices: [
          c("(3 + 4) × 5", true, "The bracket makes 7, and 7 × 5 = 35."),
          c("3 + (4 × 5)", false, "This brackets the multiplication, which already happens first, so the value stays 23."),
          c("(3 + 4 × 5)", false, "Wrapping the whole expression adds no new grouping. Multiplication still runs first and the value is 23."),
          c("No brackets are needed", false, "Without brackets, 4 × 5 runs first and the value is 23, not 35."),
        ],
        why: "Grouping 3 + 4 first makes 7, and multiplying by 5 gives the target 35.",
        rule: "Brackets set which part of an expression is one amount, and working back from a target shows where they belong.",
        formula: {
          notation: "3 + 4 × 5 = 23\n(3 + 4) × 5 = 7 × 5 = 35\n6 + 2 × 3 = 12\n(6 + 2) × 3 = 8 × 3 = 24",
          meaning: "Moving a bracket changes the grouping without changing the numbers. The grouped part is evaluated first.",
          example: "The numbers 6, 2 and 3 give 12 without brackets and 24 with brackets around the addition. The numbers did not change; the grouping did.",
        },
        quickGo: q("Insert brackets so that 8 + 2 × 5 equals 50.", [
          c("(8 + 2) × 5", true, "The bracket makes 10, and 10 × 5 = 50."),
          c("8 + (2 × 5)", false, "This brackets the multiplication, which already runs first. The value stays 18."),
          c("(8 + 2 × 5)", false, "Bracketing the whole expression changes nothing. Multiplication still runs first, giving 18."),
          c("No brackets are needed", false, "Without brackets the value is 8 + 10 = 18, not 50."),
        ]),
      },
    ],
    summary: [
      "Can you explain why multiplication runs before addition?",
      "Can you follow brackets, powers, multiplication and division, then addition and subtraction?",
      "Can you work left to right within a rank?",
      "Can you add brackets to reach a target value and check the result?",
    ],
  },

  "fraction-ops": {
    hook:
      "A recipe asks for two thirds of a cup. The jug is marked in twelfths. Two thirds is not a different amount in twelfths; it is the same amount counted in smaller parts. Most fraction mistakes come from mixing part sizes, not from the arithmetic.",
    why:
      "The denominator names the size of one part and the numerator counts the parts. Counts can be added only when the sizes match. Multiplying finds a part of a part, dividing counts how many fit, and mixed numbers must be changed into improper fractions before operating on them.",
    sections: [
      {
        heading: "A denominator is a size",
        paragraphs: [
          "A fraction carries two pieces of information. The denominator is the bottom number and names the size of one part. Quarters are larger than sixths because the same whole is cut into fewer pieces. The numerator is the top number and counts how many parts you have. Three quarters plus one quarter works directly because both count quarters: four quarters make one whole.",
          "One third plus one quarter cannot be added by counting tops and bottoms. The parts being counted are different sizes, thirds and quarters. This is like adding three metres to four centimetres: you must convert to one unit first. A common denominator is the shared size that makes the counts comparable.",
        ],
        keyTerms: ["denominator", "numerator", "common denominator"],
        question: "Why can you not add 1/3 + 1/4 by adding the tops and the bottoms?",
        choices: [
          c("Thirds and quarters are different part sizes", true, "The counts refer to pieces of different sizes, so they must be rewritten with a common denominator before adding."),
          c("Because the denominators are both odd", false, "Odd and even denominators do not decide the method. The problem is that the part sizes differ."),
          c("Because the answer must be larger than 1", false, "1/3 + 1/4 is less than one. The issue is the different piece sizes, not the size of the answer."),
          c("You can add tops and bottoms", false, "Adding tops and bottoms gives 2/7, which is smaller than 1/3. A sum of positive fractions must be larger than either addend."),
        ],
        why: "Only counts of equal-sized pieces can be added, so the fractions need a common denominator first.",
        rule: "A denominator names the size of a part, so fractions can be added or subtracted only when their denominators match.",
        formula: {
          notation: "1/3 + 1/4 ≠ 2/7\n3/4 + 1/4 = 4/4 = 1\n2/5 + 1/5 = 3/5",
          meaning: "When the denominators match, add the numerators and keep the denominator. When they differ, rewrite first.",
          example: "Three quarters and one quarter are four quarters, which is one whole. Two fifths and one fifth are three fifths.",
        },
        quickGo: q("Which sum can be added directly without converting the fractions first?", [
          c("2/7 + 3/7", true, "Both fractions count sevenths, so the numerators add directly: 2/7 + 3/7 = 5/7."),
          c("1/2 + 1/3", false, "Halves and thirds are different sizes. Rewrite them as sixths before adding."),
          c("3/4 + 2/5", false, "Quarters and fifths are different sizes. A common denominator of 20 is needed."),
          c("1/6 + 1/8", false, "Sixths and eighths are different sizes. Rewrite both with a common denominator first."),
        ]),
      },
      {
        heading: "A common denominator changes the names, not the amounts",
        paragraphs: [
          "Multiplying the numerator and denominator of a fraction by the same number makes an equivalent fraction. One third becomes 4/12 when both numbers are multiplied by 4. One quarter becomes 3/12 when both are multiplied by 3. The pieces are smaller and there are more of them, so each fraction keeps its value.",
          "A shared denominator is a common denominator. The lowest common multiple of the denominators keeps the numbers smallest, but any common multiple works and may need simplifying at the end. Subtractions need the same rewriting. Never add the denominators: two sizes added together describe a new piece size that belongs to neither fraction.",
        ],
        keyTerms: ["equivalent fraction", "lowest common multiple", "common denominator"],
        question: "What is 1/3 rewritten in twelfths?",
        choices: [
          c("4/12", true, "Multiply the numerator and denominator of 1/3 by 4 to get 4/12, the same value in smaller pieces."),
          c("3/12", false, "This multiplies only the denominator by 4. The numerator must be multiplied by the same factor."),
          c("1/12", false, "This changes the denominator without scaling the numerator, so the fraction is much smaller."),
          c("4/9", false, "This adds 3 to both numbers instead of multiplying by the same factor."),
        ],
        why: "Thirds become twelfths by multiplying top and bottom by 4, giving 4/12.",
        rule: "Multiplying the numerator and denominator by the same number makes an equivalent fraction with equal-sized pieces.",
        formula: {
          notation: "1/3 + 1/4\n= (1 × 4)/(3 × 4) + (1 × 3)/(4 × 3)\n= 4/12 + 3/12\n= 7/12\n5/6 − 1/4 = 10/12 − 3/12 = 7/12",
          meaning: "Each fraction is renamed with the common denominator 12. Then only the numerators are added or subtracted.",
          example: "For 1/3 + 1/4, the lowest common multiple of 3 and 4 is 12. Four twelfths plus three twelfths is seven twelfths.",
        },
        quickGo: q("Work out 1/2 + 1/5.", [
          c("7/10", true, "Rewrite 1/2 as 5/10 and 1/5 as 2/10. Then 5/10 + 2/10 = 7/10."),
          c("2/7", false, "This adds the numerators and denominators. The denominators must be made the same first."),
          c("3/10", false, "This converts 1/5 to 2/10 but leaves 1/2 as one tenth. One half is five tenths."),
          c("1/7", false, "This is not a sum of the two fractions. Use tenths: 5/10 + 2/10 = 7/10."),
        ]),
      },
      {
        heading: "Multiplying means of. Dividing means how many fit.",
        paragraphs: [
          "Multiplication of fractions finds a part of a part. Two thirds of three fifths is found by multiplying the numerators and multiplying the denominators: (2 × 3)/(3 × 5) = 6/15 = 2/5. When both fractions are proper fractions below 1, the product is smaller than either factor. A factor above 1 can make the product larger, as in 3/2 × 8/3 = 4.",
          "Division asks how many of the divisor fit inside the dividend. Two thirds divided by one sixth asks how many sixths fit in two thirds. Since two thirds is four sixths, the answer is 4. Dividing by a fraction is the same as multiplying by its reciprocal: flip the second fraction and multiply. The divisor is below 1, so the quotient is larger than the dividend, as the fit reading predicts.",
        ],
        keyTerms: ["reciprocal", "proper fraction", "dividend"],
        question: "What is 2/3 × 3/5 in simplest form?",
        choices: [
          c("2/5", true, "Multiply numerators and denominators: (2 × 3)/(3 × 5) = 6/15, which simplifies to 2/5."),
          c("5/8", false, "This adds numerators and denominators instead of multiplying them."),
          c("6/8", false, "The numerator 6 is right, but the denominator must be 3 × 5 = 15, not 3 + 5 = 8."),
          c("2/15", false, "This multiplies the numerators wrongly. Two times three is six, so the product is 6/15 = 2/5."),
        ],
        why: "Multiply straight across to get 6/15, then divide top and bottom by 3 to get 2/5.",
        rule: "Multiply fractions straight across to find a part of a part, and divide by a fraction by multiplying by its reciprocal.",
        formula: {
          notation: "2/3 × 3/5 = (2 × 3)/(3 × 5) = 6/15 = 2/5\n2/3 ÷ 1/6 = 2/3 × 6/1 = 12/3 = 4\n3/2 × 8/3 = 24/6 = 4",
          meaning: "Multiplication multiplies counts and sizes. Division multiplies by the reciprocal of the divisor because it counts how many divisors fit.",
          example: "Three halves times eight thirds is four, which is larger than eight thirds. A factor above one takes more than one copy.",
        },
        quickGo: q("Work out 3/4 ÷ 1/8.", [
          c("6", true, "Three quarters is six eighths, so six eighths fit inside three quarters. Also 3/4 × 8/1 = 24/4 = 6."),
          c("3/32", false, "This multiplies 3/4 by 1/8 instead of dividing. Dividing by 1/8 uses the reciprocal 8/1."),
          c("1/6", false, "This flips the dividend instead of the divisor. Keep 3/4 and multiply by 8/1."),
          c("2", false, "Check the fit: three quarters is six eighths, not two eighths."),
        ]),
      },
      {
        heading: "A mixed number and an improper fraction name the same amount",
        paragraphs: [
          "A mixed number such as 2 3/4 is two wholes plus three quarters. Each whole is 4/4, so two wholes are 8/4. Adding 3/4 gives the improper fraction 11/4. To convert any mixed number, multiply the whole number by the denominator and add the numerator, keeping the same denominator.",
          "Add, subtract, multiply or divide only after changing mixed numbers to improper fractions. Multiplication must not multiply the whole parts and fractional parts separately: 1 1/2 × 2 2/3 is 3/2 × 8/3 = 24/6 = 4, not 2 1/3. After calculating, change back to a mixed number only if the question asks for one.",
        ],
        keyTerms: ["mixed number", "improper fraction"],
        question: "What is 2 3/4 as an improper fraction?",
        choices: [
          c("11/4", true, "Two wholes are 8/4, plus 3/4 makes 11/4."),
          c("23/4", false, "This writes the digits 2 and 3 side by side. The whole number 2 must be multiplied by 4 first."),
          c("5/4", false, "This adds 2 + 3 for the numerator but leaves the denominator 4. Each whole is 4/4, so two wholes contribute 8/4."),
          c("9/4", false, "This is 2 1/4. Two wholes contribute 8/4, and there are 3 more quarters, giving 11/4."),
        ],
        why: "Two wholes make eight quarters, and adding three more quarters makes eleven quarters.",
        rule: "A mixed number is a whole plus a fraction; convert it to an improper fraction before calculating.",
        formula: {
          notation: "2 3/4 = (2 × 4 + 3)/4 = 11/4\n3 1/3 + 2 1/2 = 10/3 + 5/2 = 20/6 + 15/6 = 35/6 = 5 5/6\n1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4",
          meaning: "Multiply the whole number by the denominator and add the numerator. Then use the improper fractions for the calculation.",
          example: "For 3 1/3 + 2 1/2, change to 10/3 and 5/2, then to 20/6 and 15/6. The sum is 35/6, which is 5 5/6.",
        },
        quickGo: q("Work out 2 1/4 × 1 1/3.", [
          c("3", true, "Change to improper fractions: 9/4 × 4/3 = 36/12 = 3."),
          c("2 1/12", false, "This multiplies whole parts and fraction parts separately. A mixed number is one number and must be converted first."),
          c("9/4", false, "This is only the first improper fraction. Both factors must be multiplied."),
          c("4", false, "Check the arithmetic: 9/4 × 4/3 = 36/12 = 3, not 4."),
        ]),
      },
    ],
    summary: [
      "Can you explain why fractions must have equal-sized parts before you add or subtract?",
      "Can you rewrite fractions with a common denominator?",
      "Can you multiply fractions and explain why the answer is smaller than either factor?",
      "Can you divide fractions by multiplying by the reciprocal?",
      "Can you convert a mixed number to an improper fraction before calculating?",
    ],
  },

  "factors-primes": {
    hook:
      "A tiler has 36 square tiles and wants a rectangle with no gaps. She can make 1 row of 36, 2 rows of 18, 3 rows of 12, 4 rows of 9, or 6 rows of 6. The same 36 tiles give different rectangles, and each one is a factor pair.",
    why:
      "Factors and multiples are two directions of one multiplication fact: 6 × 6 = 36 makes 6 a factor of 36 and 36 a multiple of 6. Prime factorisation breaks a number into its building blocks. The highest common factor and lowest common multiple then come from the shared primes and the highest powers, and the wording of a problem tells you which one is asked for.",
    sections: [
      {
        heading: "A factor divides, a multiple is made by multiplying",
        paragraphs: [
          "A factor of a whole number divides it exactly with no remainder. The factors of 36 are 1, 2, 3, 4, 6, 9, 12, 18 and 36. They form factor pairs such as 4 × 9 = 36. A multiple of 6 is 6 times a whole number: 6, 12, 18, 24, 30 and so on. So 9 is a factor of 36, and 36 is a multiple of 9.",
          "A prime number has exactly two different factors, 1 and itself. The primes begin 2, 3, 5, 7, 11 and 13. The number 1 has only one factor, so it is not prime. A composite number has more than two factors, such as 4 = 2 × 2 or 9 = 3 × 3. The number 2 is the only even prime because every other even number is divisible by 2.",
        ],
        keyTerms: ["factor", "multiple", "prime number", "composite"],
        question: "Which statement is true?",
        choices: [
          c("9 is a factor of 36 and 36 is a multiple of 9", true, "9 × 4 = 36, so 9 divides 36 exactly and 36 is 9 times a whole number."),
          c("9 is a multiple of 36", false, "A multiple of 36 is at least 36. Nine is smaller, so it cannot be a positive multiple of 36."),
          c("36 is a factor of 9", false, "36 is larger than 9 and does not divide it exactly. The link runs the other way."),
          c("9 is both a factor and a multiple of 36", false, "9 is a factor of 36, but not a multiple. A number is only a multiple of 36 if it is 36 times a whole number."),
        ],
        why: "9 divides 36 exactly, making 9 a factor of 36 and 36 a multiple of 9.",
        rule: "A factor divides a number exactly, a multiple is the number times a whole number, and a prime has exactly two different factors.",
        formula: {
          notation: "9 × 4 = 36\n9 is a factor of 36\n36 is a multiple of 9\n36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6\nprimes: 2, 3, 5, 7, 11, 13, ...",
          meaning: "Each multiplication fact links a factor pair to a multiple. A prime has no factor pair other than 1 and itself.",
          example: "The factor pairs of 36 stop at 6 × 6 because the next factor would repeat a pair. The number 1 is not prime, while 2 is the only even prime.",
        },
        quickGo: q("Which number is prime?", [
          c("7", true, "The only positive factors of 7 are 1 and 7, so it has exactly two factors and is prime."),
          c("9", false, "9 = 3 × 3 has a third factor, 3, so it is composite."),
          c("1", false, "1 has only one factor, itself. A prime needs exactly two different factors."),
          c("15", false, "15 = 3 × 5 has factors 3 and 5 in addition to 1 and 15, so it is composite."),
        ]),
      },
      {
        heading: "Prime factorisation breaks a number into primes",
        paragraphs: [
          "A factor tree splits a number into factor pairs until every branch ends in a prime. For 36, split into 4 × 9, then 4 into 2 × 2 and 9 into 3 × 3. The prime leaves are 2, 2, 3 and 3, so the prime factorisation is 2 × 2 × 3 × 3. A different first split gives the same primes in a different order.",
          "Index notation counts repeated factors. So 2 × 2 × 3 × 3 = 2² × 3². A factorisation is finished only when every factor is prime; 2 × 2 × 9 is not finished because 9 is composite. Unique prime factorisation means every whole number above 1 has exactly one product of primes, apart from order, which makes the factor tree a reliable tool.",
        ],
        keyTerms: ["prime factorisation", "factor tree", "index notation"],
        question: "What is 36 as a product of prime factors?",
        choices: [
          c("2² × 3²", true, "The prime leaves are 2, 2, 3 and 3, so 36 = 2 × 2 × 3 × 3 = 2² × 3²."),
          c("4 × 9", false, "This is a factor pair of 36, but both 4 and 9 are composite. Keep splitting until every factor is prime."),
          c("2 × 18", false, "This has 18 as a composite factor. Split it further into 2 × 3 × 3."),
          c("2 × 3 × 6", false, "This still contains 6 = 2 × 3, which is composite. The finished product has four prime factors."),
        ],
        why: "Splitting 36 fully gives two 2s and two 3s, written with index notation as 2² × 3².",
        rule: "Prime factorisation breaks a number into primes, and index notation records repeated prime factors.",
        formula: {
          notation: "36 = 4 × 9\n4 = 2 × 2, 9 = 3 × 3\n36 = 2 × 2 × 3 × 3 = 2² × 3²\n60 = 6 × 10 = 2 × 3 × 2 × 5 = 2² × 3 × 5",
          meaning: "Keep splitting composite branches until every leaf is prime. Repeated identical primes are collected with an index.",
          example: "For 60, split into 6 × 10, then 6 = 2 × 3 and 10 = 2 × 5. The primes are 2, 2, 3 and 5, giving 2² × 3 × 5.",
        },
        quickGo: q("Write 72 as a product of prime factors in index form.", [
          c("2³ × 3²", true, "72 = 8 × 9 = (2 × 2 × 2) × (3 × 3) = 2³ × 3²."),
          c("8 × 9", false, "Both 8 and 9 are composite. A prime factorisation may contain only prime factors."),
          c("2² × 3³", false, "This equals 4 × 27 = 108. The powers must be 2³ and 3² to give 72."),
          c("2 × 36", false, "The 36 is composite and must be split into 2 × 2 × 3 × 3."),
        ]),
      },
      {
        heading: "HCF takes shared primes, LCM takes the highest powers",
        paragraphs: [
          "Write both numbers as prime factorisations. For 24 = 2³ × 3 and 36 = 2² × 3², the highest common factor (HCF) is the largest number dividing both. A common factor can use only primes present in both lists and no more copies than the smaller power, so HCF = 2² × 3 = 12.",
          "The lowest common multiple (LCM) is the smallest number that both 24 and 36 divide into. It needs enough primes to build each number, so take every prime at its highest power: LCM = 2³ × 3² = 72. For two numbers, HCF × LCM equals the product of the numbers, which gives a useful check: 12 × 72 = 864 = 24 × 36.",
        ],
        keyTerms: ["highest common factor", "lowest common multiple", "prime factorisation"],
        question: "What is the highest common factor of 24 and 36?",
        choices: [
          c("12", true, "24 = 2³ × 3 and 36 = 2² × 3². The shared primes at the lower powers give 2² × 3 = 12."),
          c("6", false, "Six is a common factor, but it is not the highest one. Twelve also divides both numbers."),
          c("72", false, "72 is the lowest common multiple, not a common factor. It is larger than both numbers."),
          c("864", false, "This is the product 24 × 36. A common factor must divide both numbers exactly and be no larger than the smaller one."),
        ],
        why: "The shared primes are 2² and 3, and their product is 12.",
        rule: "The highest common factor uses shared primes at their lower powers, and the lowest common multiple uses every prime at its highest power.",
        formula: {
          notation: "24 = 2³ × 3\n36 = 2² × 3²\nHCF = 2² × 3 = 12\nLCM = 2³ × 3² = 72\ncheck: 12 × 72 = 864 = 24 × 36",
          meaning: "Shared factors take the minimum power of each shared prime. Common multiples take the maximum power of every prime present.",
          example: "For 18 = 2 × 3² and 30 = 2 × 3 × 5, the HCF is 2 × 3 = 6 and the LCM is 2 × 3² × 5 = 90.",
        },
        quickGo: q("Find the lowest common multiple of 12 and 18.", [
          c("36", true, "12 = 2² × 3 and 18 = 2 × 3². Taking highest powers gives 2² × 3² = 36."),
          c("6", false, "Six is the highest common factor, not the lowest common multiple."),
          c("216", false, "This is the product 12 × 18. It is a common multiple, but it is not the lowest one."),
          c("54", false, "54 is a multiple of 18 but not of 12, so it is not a common multiple."),
        ]),
      },
      {
        heading: "The context says factor question or multiple question",
        paragraphs: [
          "The wording of a problem tells you whether to use the HCF or the LCM. Splitting two amounts into identical packs or groups with nothing left over asks for a common factor; greatest or largest signals the highest common factor, HCF. Events that repeat at different intervals and first meet again asks for a common multiple; next or lowest signals the least common multiple, LCM.",
          "Always check the answer against the meaning. The HCF must divide both numbers and be no larger than either. The LCM must be a multiple of both and at least as large as both. A common factor that is not the highest, or a common multiple that is not the lowest, answers a weaker question and is not finished.",
        ],
        keyTerms: ["HCF", "LCM", "common factor", "common multiple"],
        question: "Two bells ring together at 09:00. One rings every 18 minutes and the other every 24 minutes. When do they next ring together?",
        choices: [
          c("10:12", true, "The next meeting is at LCM(18, 24) = 72 minutes after 09:00, which is 10:12."),
          c("10:00", false, "This is 60 minutes after 09:00, which is not a multiple of either 18 or 24 minutes."),
          c("09:42", false, "This is 42 minutes after 09:00, which is not a common multiple of 18 and 24."),
          c("10:24", false, "This is 84 minutes after 09:00. The lowest common multiple is 72 minutes, so they meet earlier than this."),
        ],
        why: "The bells next meet after the lowest common multiple of 18 and 24, which is 72 minutes.",
        rule: "Identical packs ask for the HCF, while repeating events that next coincide ask for the LCM, and the answer must meet the strongest condition.",
        formula: {
          notation: "18 = 2 × 3²\n24 = 2³ × 3\nLCM = 2³ × 3² = 72 minutes\n09:00 + 72 min = 10:12",
          meaning: "The meeting time must be a multiple of both intervals. The lowest common multiple gives the first meeting after the start.",
          example: "For 24 rulers and 36 pencils packed into identical packs, the greatest number per pack is HCF(24, 36) = 12, giving 2 packs of rulers and 3 packs of pencils.",
        },
        quickGo: q("A teacher has 40 red counters and 60 blue counters and makes identical packs using one colour per pack. What is the greatest number of counters in each pack?", [
          c("20", true, "The greatest pack size must divide both 40 and 60. HCF(40, 60) = 20."),
          c("10", false, "Ten is a common factor, but it is not the greatest one. Twenty also divides both numbers."),
          c("120", false, "120 is the lowest common multiple. A pack size must divide both amounts, so it cannot exceed 40."),
          c("2,400", false, "This is the product 40 × 60. A common factor must divide both counts exactly and be small enough for each pack."),
        ]),
      },
    ],
    summary: [
      "Can you tell a factor from a multiple?",
      "Can you say whether a number is prime or composite?",
      "Can you build a factor tree and write the result with index notation?",
      "Can you find the HCF and LCM from prime factorisations?",
      "Can you use the wording of a problem to choose between HCF and LCM?",
    ],
  },

  percentages: {
    hook:
      "Two shops both advertise 15% off. One takes it off a £40 item and the other off a £400 item. The percentage is the same, but the saving is not. Why can the same percentage give two different amounts?",
    why:
      "A percent is a fixed unit: one hundredth of the whole. That shared unit makes percentages comparable even when the wholes differ. Converting between fractions, decimals and percentages uses the same value in different notation. Finding a percentage of an amount and reversing a percentage change both use a multiplier.",
    sections: [
      {
        heading: "A percent is a share counted in hundredths",
        paragraphs: [
          "The words per cent mean out of a hundred. A percentage writes a share with denominator 100, so 15% means fifteen hundredths. It equals the fraction 15/100 and the decimal 0.15. The whole is whatever the percentage is acting on: a class, a price or a test total. The same percentage of different wholes gives different amounts.",
          "Fractions change to percentages by scaling to a denominator of 100 or multiplying by 100. Three quarters is 75 hundredths, so 75%. A share of a group cannot exceed 100%, but a quantity can grow by more than 100%: a price rising to 120% of its old value is 1.2 times the old price. A percentage below 1 is small, not zero; 0.5% of 400 is 2, because 0.005 × 400 = 2.",
        ],
        keyTerms: ["percentage", "per cent", "denominator", "whole"],
        question: "What is 15% as a decimal?",
        choices: [
          c("0.15", true, "Fifteen per cent is fifteen hundredths, and dividing 15 by 100 gives 0.15."),
          c("0.015", false, "This divides by 1000. Per cent means hundredths, so divide by 100."),
          c("1.5", false, "This divides by 10. Fifteen hundredths is smaller than one."),
          c("150", false, "This multiplies 15 by 10 instead of dividing by 100. Fifteen per cent is 0.15."),
        ],
        why: "Per cent means out of a hundred, so 15% is 15/100 = 0.15.",
        rule: "A percentage is a share out of 100, so it converts to a fraction over 100 or a decimal divided by 100.",
        formula: {
          notation: "15% = 15/100 = 0.15\n85% = 85/100 = 17/20 = 0.85\n3/4 = 75%\n0.5% = 0.005; 0.005 × 400 = 2",
          meaning: "The denominator 100 is fixed for a percentage. Simplifying 85/100 by dividing by 5 gives 17/20 without changing the share.",
          example: "Eighty-five per cent is eighty-five hundredths, which simplifies to seventeen twentieths and equals 0.85 as a decimal.",
        },
        quickGo: q("Write 0.32 as a percentage.", [
          c("32%", true, "Multiply 0.32 by 100 to get 32%. Thirty-two hundredths is thirty-two per cent."),
          c("3.2%", false, "This multiplied by 10 instead of 100. Three point two per cent is 0.032."),
          c("320%", false, "This multiplied by 1000. Three hundred and twenty per cent is 3.2, not 0.32."),
          c("0.32%", false, "This leaves the decimal unchanged. A decimal becomes a percentage after multiplying by 100."),
        ]),
      },
      {
        heading: "A percentage of an amount is a multiplication",
        paragraphs: [
          "To find a percentage of an amount, turn the percentage into a decimal and multiply. Fifteen per cent of forty is 0.15 × 40 = 6. The multiplier 0.15 is fifteen hundredths, so the calculation takes that share of the amount. A ten per cent part is one tenth, which gives a quick estimate before or after the calculation.",
          "Percentages can also be split into easy parts. For 15% of 40, find 10% = 4 and 5% = 2, then add 4 + 2 = 6. The split works because 15% is 10% plus 5%. When comparing percentages of different wholes, convert each to an amount using its own base; a smaller percentage of a larger whole can be more.",
        ],
        keyTerms: ["percentage", "decimal", "multiplier"],
        question: "What is 15% of 40?",
        choices: [
          c("6", true, "0.15 × 40 = 6. Also 10% of 40 is 4 and 5% is 2, giving 4 + 2 = 6."),
          c("60", false, "This is ten times too large, as if 15% were 1.5. Fifteen hundredths of 40 is 6."),
          c("0.6", false, "This divided by 100 instead of multiplying by 0.15. Check by the split method: 4 + 2 = 6."),
          c("4", false, "This is only 10% of 40. The remaining 5% adds another 2, giving 6."),
        ],
        why: "Fifteen hundredths of 40 is 0.15 × 40 = 6, and the split check 4 + 2 also gives 6.",
        rule: "A percentage of an amount is found by multiplying the amount by the percentage written as a decimal.",
        formula: {
          notation: "15% of 40 = 0.15 × 40 = 6\n10% of 40 = 4; 5% of 40 = 2\n4 + 2 = 6\n30% of 80 = 3 × 8 = 24",
          meaning: "The decimal multiplier performs the share in one step. Splitting the percentage into 10% and 5% gives a calculator-free check.",
          example: "For 30% of 80, ten per cent is 8 and three of those parts make 24. The decimal multiplier 0.3 × 80 gives the same 24.",
        },
        quickGo: q("What is 35% of 60?", [
          c("21", true, "10% of 60 is 6, 30% is 18 and 5% is 3, so 18 + 3 = 21. Also 0.35 × 60 = 21."),
          c("24", false, "This is 40% of 60. Thirty-five per cent needs 18 + 3 = 21."),
          c("19", false, "Check the split: 30% is 18 and 5% is 3, so the total is 21, not 19."),
          c("3.5", false, "This moves the decimal point wrongly. Sixty times 0.35 is 21."),
        ]),
      },
      {
        heading: "A change is a multiplier, so reverse it by dividing",
        paragraphs: [
          "A rise of 20% multiplies by 1.2. A fall of 20% multiplies by 0.8. Successive changes multiply their multipliers, so a 20% rise followed by a 20% fall gives 1.2 × 0.8 = 0.96. The final amount is 96% of the start, not equal to the start, because the second percentage acts on the new amount.",
          "A reverse percentage question works backwards. If a coat costs £48 after a 20% discount, the £48 is 80% of the original price, so original × 0.8 = 48 and original = 48 ÷ 0.8 = 60. Adding 20% to £48 gives £57.60, which is wrong because the discount was taken from the original, not from the sale price.",
        ],
        keyTerms: ["multiplier", "reverse percentage", "successive"],
        question: "A price rises by 20% and then falls by 20%. What is the final price compared with the start?",
        choices: [
          c("96% of the start", true, "The multipliers are 1.2 and 0.8, and 1.2 × 0.8 = 0.96, so the final price is 96% of the start."),
          c("The same as the start", false, "The changes do not cancel because the fall is taken from the raised price. The multipliers give 0.96, not 1."),
          c("104% of the start", false, "This adds the 20% and 20% changes. Successive changes multiply: 1.2 × 0.8 = 0.96."),
          c("40% of the start", false, "This subtracts 80% from 100% as if the changes added. Multiply the multipliers instead."),
        ],
        why: "The two successive multipliers are 1.2 and 0.8, and their product is 0.96.",
        rule: "A percentage change is a multiplier, successive changes multiply, and reversing a change divides by its multiplier.",
        formula: {
          notation: "increase 20%: × 1.20\ndecrease 20%: × 0.80\n1.20 × 0.80 = 0.96 → 96% of start\n40 → 48 → 38.40\nreverse: original = 48 ÷ 0.8 = 60",
          meaning: "Each percentage change is applied to the amount at that moment, so the multipliers multiply. Dividing by the multiplier reverses one change.",
          example: "£40 rises by 20% to £48, then falls by 20% to £38.40. To undo a 20% discount from £48, divide by 0.8 to get £60.",
        },
        quickGo: q("After a 20% discount a coat costs £64. What was the original price?", [
          c("£80", true, "£64 is 80% of the original. Divide 64 by 0.8 to get 80, and check 80 × 0.8 = 64."),
          c("£76.80", false, "This adds 20% of £64 to £64. The discount came off the original, so divide by 0.8 instead."),
          c("£84", false, "This adds £20 rather than reversing the percentage. The multiplier must be divided out."),
          c("£51.20", false, "This multiplies £64 by 0.8 instead of dividing. The sale price is already 80% of the original."),
        ]),
      },
    ],
    summary: [
      "Can you explain what a percentage is a share of?",
      "Can you turn a percentage into a decimal or multiplier?",
      "Can you find a percentage of an amount using a multiplier and a split check?",
      "Can you combine percentage changes and reverse a percentage change?",
    ],
  },

  quadratics: {
    hook:
      "A rectangular garden is five metres longer than it is wide and has area 24 square metres. If the width is x, the area is x(x + 5) = 24. Expanding gives a quadratic equation, and solving it gives the one width that works.",
    why:
      "A quadratic links two quantities when one depends on the square of the other, so its graph is a curve rather than a straight line. Its roots are where the curve meets the x-axis, and there can be two, one or none. Factorising, completing the square and the discriminant each read a different feature of the same curve.",
    sections: [
      {
        heading: "A quadratic describes a curve. Its roots are where the curve meets the axis",
        paragraphs: [
          "A quadratic expression has an x² term as its highest power, such as x² + 5x + 6. Its graph is a parabola, a smooth U-shape that opens upwards when the x² coefficient is positive and downwards when it is negative. The solutions of the equation are the x-values where the curve crosses the x-axis, where the expression equals zero. Those values are called the roots, or x-intercepts.",
          "A parabola can cross the axis twice, touch it once, or miss it, so a quadratic can have two, one or no real roots. The discriminant is b² − 4ac for a quadratic in the form ax² + bx + c = 0. A positive discriminant gives two roots, zero gives one repeated root, and a negative discriminant gives no real roots. The graph and the algebra must agree, so a disagreement points to an error.",
        ],
        keyTerms: ["quadratic", "parabola", "root", "discriminant"],
        question: "How many real roots does a quadratic have if its discriminant is negative?",
        choices: [
          c("None", true, "A negative value under the square root has no real square root, so the parabola does not meet the x-axis."),
          c("Two", false, "Two real roots need a positive discriminant. A negative value cannot be square-rooted as a real number."),
          c("One repeated root", false, "A repeated root occurs when the discriminant is zero, not negative."),
          c("Four", false, "A quadratic has degree two, so it can have at most two real roots."),
        ],
        why: "A negative discriminant puts a negative number under the square root, so there are no real roots.",
        rule: "A quadratic's real roots are the x-intercepts of its parabola, and the sign of the discriminant tells you whether there are two, one or none.",
        formula: {
          notation: "y = ax² + bx + c\nΔ = b² − 4ac\nΔ > 0: two real roots\nΔ = 0: one repeated root\nΔ < 0: no real roots",
          meaning: "The discriminant is the part under the square root in the quadratic formula. Its sign decides how many times the parabola meets the x-axis.",
          example: "For x² − 6x + 10 = 0, Δ = (−6)² − 4(1)(10) = −4. The parabola never crosses the axis; its completed square is (x − 3)² + 1.",
        },
        quickGo: q("What is the discriminant of x² + 2x + 5 = 0?", [
          c("−16", true, "a = 1, b = 2 and c = 5, so Δ = 2² − 4 × 1 × 5 = 4 − 20 = −16."),
          c("16", false, "This subtracts the other way round: 20 − 4 = 16. The formula is b² − 4ac, which gives −16."),
          c("24", false, "This adds 4 and 20. The formula subtracts 4ac, giving 4 − 20 = −16."),
          c("−24", false, "This calculates −4 − 20. The first term b² is positive 4, so Δ = 4 − 20 = −16."),
        ]),
      },
      {
        heading: "Factorising works because a product is zero only when a factor is zero",
        paragraphs: [
          "The zero product property says that if two factors multiply to zero, at least one factor must be zero. So if (x + 2)(x + 3) = 0, then x + 2 = 0 or x + 3 = 0, giving x = −2 or x = −3. Solving each bracket is a linear equation because x has power 1. The property turns one quadratic equation into two easy linear equations.",
          "Factorising reverses expanding a pair of brackets. Expanding (x + 2)(x + 3) gives x² + 2x + 3x + 6 = x² + 5x + 6. The constant 6 is the product of 2 and 3, and the middle coefficient 5 is their sum. Expanding the factors back is a reliable check. The zero product property applies only when the product equals zero, so rearrange the equation to zero first.",
        ],
        keyTerms: ["zero product property", "factorising", "linear equation", "constant"],
        question: "Solve (x + 2)(x + 3) = 0.",
        choices: [
          c("x = −2 or x = −3", true, "Set each bracket to zero: x + 2 = 0 gives −2, and x + 3 = 0 gives −3."),
          c("x = 2 or x = 3", false, "These are the numbers in the brackets with the wrong sign. A root makes the bracket zero, so x = −2 or −3."),
          c("x = −2 only", false, "The zero product property allows either factor to be zero, so both roots are solutions."),
          c("x = 5 or x = 6", false, "Five and six come from the expanded coefficients. Solve each bracket equal to zero instead."),
        ],
        why: "A product is zero only when a factor is zero, so each bracket is set equal to zero.",
        rule: "If a product of factors is zero, at least one factor is zero, so set each bracket equal to zero and solve.",
        formula: {
          notation: "(x + 2)(x + 3) = 0\nx + 2 = 0 or x + 3 = 0\nx = −2 or x = −3\nexpand: (x + 2)(x + 3) = x² + 5x + 6",
          meaning: "The constant 6 is 2 × 3 and the middle coefficient 5 is 2 + 3. Each bracket set to zero gives one root.",
          example: "For x² + 7x + 12 = 0, the pair 3 and 4 multiplies to 12 and adds to 7, so (x + 3)(x + 4) = 0 and x = −3 or −4.",
        },
        quickGo: q("Solve x² − 5x + 6 = 0.", [
          c("x = 2 or x = 3", true, "Factorise as (x − 2)(x − 3) = 0. The brackets are zero at x = 2 and x = 3."),
          c("x = −2 or x = −3", false, "This reverses the signs of the roots. The factors are (x − 2)(x − 3), so the roots are positive."),
          c("x = 1 or x = 6", false, "One and six multiply to six but add to seven, not five. The pair must also add to −5."),
          c("x = 5 or x = 6", false, "These are coefficients from the equation, not roots. Set the brackets to zero instead."),
        ]),
      },
      {
        heading: "Completing the square and the discriminant answer different questions",
        paragraphs: [
          "Completing the square rewrites a quadratic as (x + p)² + q, which shows its turning point. The vertex is the turning point of the parabola, and the vertical line through it is the axis of symmetry. For y = (x + 3)² − 4, the bracket is zero at x = −3, where y reaches its minimum of −4, so the turning point is (−3, −4).",
          "The discriminant answers a different question: how many real roots exist. It does not give the turning point. A positive discriminant means two roots, zero means one repeated root, and a negative discriminant means no real roots. If a square is subtracted, as in 5 − (x − 2)², the turning point is a maximum: the value 5 at x = 2. Choose completing the square for turning-point questions and the discriminant for counting roots.",
        ],
        keyTerms: ["completing the square", "turning point", "vertex", "axis of symmetry", "discriminant"],
        question: "What is the turning point of y = (x + 3)² − 4?",
        choices: [
          c("(−3, −4)", true, "The bracket is zero at x = −3, and then y = −4. This is the lowest point of the upward parabola."),
          c("(3, −4)", false, "The bracket x + 3 is zero at x = −3, not 3. The x-coordinate has the opposite sign to the bracket."),
          c("(−3, 4)", false, "The constant outside the bracket is −4, so the y-coordinate is −4, not 4."),
          c("(4, −3)", false, "This swaps the coordinates and changes the signs. The vertex is (−3, −4)."),
        ],
        why: "The square is smallest at zero, which happens at x = −3, and the minimum value is −4.",
        rule: "A completed square (x + p)² + q has its turning point at (−p, q), while the discriminant counts the real roots.",
        formula: {
          notation: "x² + 6x + 5 = (x + 3)² − 4\nvertex (−3, −4), a minimum\naxis of symmetry: x = −3\nΔ = b² − 4ac\n5 − (x − 2)² has maximum 5 at x = 2",
          meaning: "The bracket is zero at x = −p, and q is the minimum or maximum value depending on whether the square is added or subtracted.",
          example: "x² − 6x + 10 = (x − 3)² + 1 has turning point (3, 1). Its discriminant is 36 − 40 = −4, so it has no real roots.",
        },
        quickGo: q("What is the turning point of y = (x − 5)² + 3?", [
          c("(5, 3)", true, "The bracket is zero at x = 5, and the value is then 3. Since the square is added, this is a minimum."),
          c("(−5, 3)", false, "The bracket x − 5 is zero at x = 5, not −5. The x-coordinate has the opposite sign to the bracket."),
          c("(5, −3)", false, "The constant outside the bracket is +3, so the y-coordinate is 3."),
          c("(−5, −3)", false, "Both signs are wrong. The vertex is (5, 3)."),
        ]),
      },
    ],
    summary: [
      "Can you link the roots of a quadratic to the x-intercepts of its parabola?",
      "Can you solve a quadratic by factorising and the zero product property?",
      "Can you use completing the square to find the turning point?",
      "Can you use the discriminant to say how many real roots a quadratic has?",
    ],
  },

  "completing-square": {
    hook:
      "A square patio is x metres by x metres. Two strips, each 3 metres wide, run along two sides. The new shape is almost a square, but a square corner is missing. The area so far is x² + 6x. What square corner would finish the shape into one complete square?",
    why:
      "Completing the square is often given as a list of steps without a reason. The patio picture shows why: half the x coefficient is the strip width and its square is the missing corner. Adding and subtracting that corner keeps the value unchanged. Once the completed square is clear, turning points and solutions follow directly.",
    sections: [
      {
        heading: "A square and two equal strips leave a notch",
        paragraphs: [
          "x² + 6x is not a perfect square, because it is not one bracket multiplied by itself. The x² is a square of side x. The 6x is two equal strips, each 3x, along two sides. Splitting 6 into 3 + 3 gives the strip width as half of the x coefficient. The shape is a square plus two strips, with a square corner missing.",
          "The missing corner is 3 metres by 3 metres, with area 9. Adding it gives x² + 6x + 9, which is (x + 3)². Expanding the bracket gives x² + 3x + 3x + 9, the same four pieces. Finding that missing corner is what completing the square means. The coefficient 6 was halved because two equal strips make it, and squaring 3 gives the missing corner.",
        ],
        keyTerms: ["perfect square", "completing the square", "coefficient"],
        question: "What number completes the square for x² + 6x?",
        choices: [
          c("9", true, "Half of 6 is 3, and 3² = 9. Adding 9 gives (x + 3)²."),
          c("6", false, "Six is the coefficient of x. The missing corner is the square of half that coefficient, 3² = 9."),
          c("3", false, "Three is the strip width, half of 6. The missing corner has area 3 × 3 = 9."),
          c("36", false, "This squares the whole coefficient 6. Halve it first, then square: 3² = 9."),
        ],
        why: "The missing corner has side half the x coefficient, so its area is 3² = 9.",
        rule: "To complete the square for x² + bx, add the square of half of b.",
        formula: {
          notation: "x² + 6x\nhalf of 6 = 3\n(x + 3)² = x² + 6x + 9\nmissing corner = 3² = 9\nx² + 10x + 25 = (x + 5)²",
          meaning: "The two equal strips each have width half the x coefficient. The corner is a square of that half-width.",
          example: "x² + 10x needs half of 10, which is 5, then 5² = 25, giving (x + 5)². x² − 8x needs (−4)² = 16, giving (x − 4)².",
        },
        quickGo: q("What number completes the square for x² + 14x?", [
          c("49", true, "Half of 14 is 7, and 7² = 49, giving (x + 7)²."),
          c("14", false, "Fourteen is the coefficient of x. You need the square of half of it."),
          c("7", false, "Seven is the strip width. The missing corner has area 7² = 49."),
          c("196", false, "This squares the whole coefficient 14. Halve it first, then square: 7² = 49."),
        ]),
      },
      {
        heading: "Add the corner, then take it back out",
        paragraphs: [
          "When a constant is already present, add the completing square and subtract it in the same expression so the value does not change. For x² + 6x + 5, rewrite as (x² + 6x + 9) − 9 + 5. The constant is the number with no x, here 5. The added 9 and subtracted 9 cancel, leaving the value unchanged for every x.",
          "The completed square is (x + 3)² − 4, because −9 + 5 = −4. The sign of the half follows the sign of the x term: x² − 6x uses (x − 3)² and subtracts 9. You can check by expanding back: (x + 3)² − 4 = x² + 6x + 9 − 4 = x² + 6x + 5. Always expand to check the signs.",
        ],
        keyTerms: ["completed square", "constant", "expand"],
        question: "Write x² + 6x + 5 in completed-square form.",
        choices: [
          c("(x + 3)² − 4", true, "Add and subtract 9: (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4."),
          c("(x + 3)² − 9", false, "This subtracts the 9 but leaves out the original +5. Combine −9 + 5 = −4 as well."),
          c("(x + 3)² + 5", false, "This keeps the +5 without subtracting the added 9. The value would be too large."),
          c("(x + 6)² − 31", false, "The bracket uses the whole coefficient 6 instead of half of it. Half of 6 is 3."),
        ],
        why: "Add 9 inside the square and subtract 9 outside, then combine −9 + 5 = −4.",
        rule: "Complete the square by adding and subtracting the corner, then combine the remaining constants.",
        formula: {
          notation: "x² + 6x + 5\n= (x² + 6x + 9) − 9 + 5\n= (x + 3)² − 4\nx² − 8x + 11 = (x − 4)² − 16 + 11 = (x − 4)² − 5",
          meaning: "Adding and subtracting the same square keeps the expression equal to the original. The sign inside the bracket matches the sign of the x term.",
          example: "For x² − 8x + 11, half of −8 is −4, whose square is 16. The form is (x − 4)² − 16 + 11 = (x − 4)² − 5.",
        },
        quickGo: q("Write x² + 10x + 7 in completed-square form.", [
          c("(x + 5)² − 18", true, "Half of 10 is 5 and 5² = 25. Then 7 − 25 = −18, giving (x + 5)² − 18."),
          c("(x + 5)² − 25", false, "This subtracts 25 but drops the original +7. Combine 7 − 25 = −18."),
          c("(x + 5)² + 7", false, "This keeps +7 and forgets to subtract the 25 that completed the square."),
          c("(x + 5)² − 7", false, "The outside constant is 7 − 25 = −18, not −7."),
        ]),
      },
      {
        heading: "The completed square shows the turning point",
        paragraphs: [
          "A square is never negative. For y = (x + 3)² − 4, the smallest value of (x + 3)² is zero, reached at x = −3. So the whole expression has a minimum of −4 at that x, giving the turning point or vertex (−3, −4). The vertical line through the vertex is the axis of symmetry, here x = −3, and the curve mirrors on each side.",
          "If the square is subtracted, the turning point is a maximum. For y = 5 − (x − 2)², the square is at least zero and is taken away, so the largest value is 5 when x = 2. The sign in front of the bracket decides minimum or maximum, and the sign inside the bracket gives the x-coordinate of the vertex, with its sign reversed.",
        ],
        keyTerms: ["turning point", "vertex", "minimum", "maximum", "axis of symmetry"],
        question: "What is the minimum value of y = (x + 3)² − 4?",
        choices: [
          c("−4", true, "The square is smallest at x = −3, where it is zero, so y reaches its minimum of −4."),
          c("3", false, "Three is related to the x-coordinate, not the minimum value. The x-coordinate is −3 and y is −4."),
          c("−3", false, "−3 is the x-coordinate where the minimum occurs, not the minimum value itself."),
          c("4", false, "The constant is −4, so the minimum is −4, not 4."),
        ],
        why: "The bracket is zero at x = −3, so the smallest value of y is −4.",
        rule: "A completed square (x + p)² + q has vertex (−p, q), which is a minimum when the square is added and a maximum when it is subtracted.",
        formula: {
          notation: "y = (x + 3)² − 4\n(x + 3)² ≥ 0\nminimum −4 at x = −3 → vertex (−3, −4)\naxis of symmetry: x = −3\ny = 5 − (x − 2)² has maximum 5 at x = 2",
          meaning: "The bracket can be zero but never negative. The constant after the bracket sets the minimum or maximum value.",
          example: "For y = (x − 4)² − 5, the bracket is zero at x = 4, so the minimum is −5 at the vertex (4, −5).",
        },
        quickGo: q("What is the maximum value of y = 7 − (x − 1)²?", [
          c("7", true, "The square is zero at x = 1, and subtracting zero leaves the largest possible value, 7."),
          c("1", false, "One is the x-coordinate where the maximum occurs, not the maximum value."),
          c("−1", false, "Subtracting the square can never make y exceed 7. The maximum is 7."),
          c("6", false, "Six is the value at x = 0, not the maximum. The square is zero at x = 1, giving 7."),
        ]),
      },
      {
        heading: "The same move solves equations",
        paragraphs: [
          "Completing the square also solves equations that do not factorise. For x² + 4x + 1 = 0, write the left side as (x + 2)² − 3 = 0, so (x + 2)² = 3. Every positive number has two square roots, one positive and one negative, so x + 2 = √3 or x + 2 = −√3. That gives x = −2 + √3 or x = −2 − √3. Taking only the positive root loses one solution.",
          "The quadratic formula is this same process performed once with letters a, b and c. It includes ± because a square equation has two roots. The part under the square root is the discriminant, deciding whether there are two, one repeated or no real roots. A root written with a surd is an exact answer and can be left in that form.",
        ],
        keyTerms: ["square root", "quadratic formula", "root"],
        question: "Solve x² + 4x + 1 = 0 by completing the square.",
        choices: [
          c("x = −2 ± √3", true, "Completing the square gives (x + 2)² = 3, so x + 2 = ±√3 and x = −2 ± √3."),
          c("x = −2 ± 3", false, "The square equals 3, so take the square root of 3, not 3 itself."),
          c("x = 2 ± √3", false, "The x-coordinate has the opposite sign to the bracket: x + 2 = ±√3 gives x = −2 ± √3."),
          c("x = −4 ± √3", false, "Half of 4 is 2, so the bracket is (x + 2)², not (x + 4)²."),
        ],
        why: "Complete the square, isolate the square, then take both positive and negative square roots.",
        rule: "To solve by completing the square, isolate a square, take both square roots, and simplify each root.",
        formula: {
          notation: "x² + 4x + 1 = 0\n(x + 2)² − 3 = 0\n(x + 2)² = 3\nx + 2 = ±√3\nx = −2 ± √3",
          meaning: "Moving the constant isolates the perfect square. Taking both square roots gives two solutions, as the ± sign records.",
          example: "For x² + 6x + 2 = 0, completing the square gives (x + 3)² = 7, so x = −3 + √7 or x = −3 − √7.",
        },
        quickGo: q("Solve x² + 2x − 4 = 0 by completing the square.", [
          c("x = −1 ± √5", true, "Half of 2 is 1, so (x + 1)² − 1 − 4 = 0 gives (x + 1)² = 5 and x = −1 ± √5."),
          c("x = 1 ± √5", false, "The bracket x + 1 = 0 gives x = −1, so the sign in front of 1 is negative."),
          c("x = −1 ± 5", false, "The square equals 5, so take the square root of 5, not 5 itself."),
          c("x = −2 ± √5", false, "Half of 2 is 1, so the bracket is (x + 1)², not (x + 2)²."),
        ]),
      },
    ],
    summary: [
      "Can you explain why completing the square uses half the x coefficient?",
      "Can you write a quadratic in completed-square form by adding and subtracting the corner?",
      "Can you read the turning point and axis of symmetry from the completed square?",
      "Can you solve an equation by completing the square and taking both roots?",
    ],
  },

  "algebra-expressions": {
    hook:
      "A school keeps whiteboard pens in identical boxes. Each box holds the same unknown number of pens. A shelf with three boxes and four loose pens holds 3x + 4 pens. The expression is a short description of an amount, not a code to learn.",
    why:
      "Algebra starts when a number is not known yet but still needs to be counted and combined. A letter names that number, and a coefficient counts how many copies of it you have. From that idea follow collecting like terms, expanding brackets and substituting values to check that an expression still means the same.",
    sections: [
      {
        heading: "A letter is a number with a name",
        paragraphs: [
          "In 5x, the 5 is the coefficient and x is the unknown. The expression means five copies of x added together. If x is 4, the value is 5 × 4 = 20. It does not mean five followed by four or five plus four. The coefficient tells you how many copies of the letter there are.",
          "A letter can be a variable, which is a number that changes from case to case. It can also be an unknown, which is one value waiting to be found. If a notebook costs £3, the cost of n notebooks is 3n, where n is a variable. With three boxes and four loose pens and 22 pens in total, x is an unknown. Put a value into the expression and it becomes a number.",
        ],
        keyTerms: ["coefficient", "variable", "unknown", "expression"],
        question: "If x = 4, what is the value of 5x?",
        choices: [
          c("20", true, "5x means 5 × x, so replacing x with 4 gives 5 × 4 = 20."),
          c("9", false, "Nine comes from adding 5 + 4. The coefficient 5 means five copies multiplied, not added."),
          c("54", false, "This writes the digit 5 next to 4. In 5x the 5 multiplies x."),
          c("1", false, "This subtracts 4 from 5. Multiplication gives 20."),
        ],
        why: "The coefficient 5 counts five copies of x, so 5x is 5 × 4 when x = 4.",
        rule: "A coefficient counts copies of an unknown, so 5x means 5 multiplied by x.",
        formula: {
          notation: "5x means 5 × x\nx = 4 → 5 × 4 = 20\n3x + 4: three boxes and four loose pens\nn notebooks at £3 each: 3n",
          meaning: "The coefficient tells how many copies of the letter there are. A constant term counts a separate amount that has no letter.",
          example: "If a notebook costs £3 and you buy n notebooks, the cost is 3n. When n = 5, the cost is 3 × 5 = £15.",
        },
        quickGo: q("If y = 6, what is 3y + 5?", [
          c("23", true, "3y means 3 × 6 = 18, then add 5 to get 23."),
          c("18", false, "This works out 3y but forgets to add the 5."),
          c("14", false, "This adds 3 + 6 + 5. The 3 multiplies y rather than being added."),
          c("9", false, "This adds 3 + 6 and forgets both the multiplication and the 5."),
        ]),
      },
      {
        heading: "Only like terms can be counted together",
        paragraphs: [
          "Terms are the parts of an expression separated by addition and subtraction. In 7x + 4 − 3x + 9 there are four terms: two x terms and two constants. Like terms have exactly the same letter part, so 7x and −3x are like terms and 4 and 9 are like terms. Collect them to simplify: 7x − 3x = 4x and 4 + 9 = 13, giving 4x + 13.",
          "Terms with different letters cannot be merged. The expression 3x + 2y counts three of one thing and two of another, so it stays as it is; writing 5xy invents a product that was never there. In the same way 3x and 2x² stay apart because x and x² are different amounts. Substituting numbers into the original and the proposed simplification exposes an error immediately.",
        ],
        keyTerms: ["term", "like terms", "simplify", "constant"],
        question: "Simplify 7x + 4 − 3x + 9.",
        choices: [
          c("4x + 13", true, "Collect the x terms: 7x − 3x = 4x. Collect the constants: 4 + 9 = 13."),
          c("4x + 9", false, "This subtracts the x terms but drops the constant 4."),
          c("10x + 13", false, "This adds 7x + 3x instead of subtracting 3x. The sign belongs to the term, so 7x − 3x = 4x."),
          c("13x", false, "This merges the constants with the x terms. Constants stay separate from copies of x."),
        ],
        why: "The x terms collect to 4x and the constants collect to 13, and they stay separate.",
        rule: "Only like terms with the same letter part can be collected, and constants form their own family.",
        formula: {
          notation: "7x + 4 − 3x + 9\n= (7x − 3x) + (4 + 9)\n= 4x + 13\n5x + 8 − 2x + 3 = 3x + 11",
          meaning: "Group terms with the same letter part and group the constants. Add or subtract their coefficients, keeping the letter part unchanged.",
          example: "For 5x + 8 − 2x + 3, the x terms give 5x − 2x = 3x and the constants give 8 + 3 = 11, so the result is 3x + 11.",
        },
        quickGo: q("Simplify 9a + 5 − 4a + 2.", [
          c("5a + 7", true, "9a − 4a = 5a, and 5 + 2 = 7, so the simplified expression is 5a + 7."),
          c("5a + 5", false, "This collects the a terms but forgets to add the constant 2."),
          c("13a + 7", false, "This adds 9a + 4a instead of subtracting 4a."),
          c("9a + 7", false, "This combines the constants but leaves the a terms uncollected."),
        ]),
      },
      {
        heading: "Expanding multiplies the whole bracket",
        paragraphs: [
          "A bracket groups terms into one amount. In 3(x + 4), the whole amount x + 4 is multiplied by 3, so both terms inside are multiplied by 3. To expand, write 3 × x + 3 × 4 = 3x + 12. The area model shows a rectangle 3 units high with width x + 4, made of a 3x cell and a 12 cell.",
          "The same rule works with subtraction and negative factors: 4(2x − 3) = 8x − 12, and −2(x + 5) = −2x − 10 because the factor −2 multiplies both terms. Check by substituting a value into the bracket and into the expansion. For 4(2x − 3) at x = 1, the bracket gives 4 × (−1) = −4 and 8x − 12 gives −4, so they match.",
        ],
        keyTerms: ["expand", "bracket", "factor"],
        question: "Expand 3(x + 4).",
        choices: [
          c("3x + 12", true, "Multiply both terms in the bracket by 3: 3 × x = 3x and 3 × 4 = 12."),
          c("3x + 4", false, "This multiplies only the x. The factor 3 must also multiply the 4."),
          c("x + 12", false, "This multiplies 4 by 3 but drops the factor on x."),
          c("3x + 7", false, "This adds 3 + 4 instead of multiplying. The factor 3 multiplies the whole bracket."),
        ],
        why: "The factor 3 multiplies x and 4 separately, giving 3x + 12.",
        rule: "Expanding a bracket multiplies every term inside by the factor outside.",
        formula: {
          notation: "3(x + 4) = 3 × x + 3 × 4 = 3x + 12\n4(2x − 3) = 8x − 12\n−2(x + 5) = −2x − 10\n2(3x + 4) = 6x + 8",
          meaning: "Each term inside the bracket is multiplied by the factor outside. A negative factor changes the sign of every term inside.",
          example: "For 2(3x + 4), double both terms to get 6x + 8. At x = 1, the bracket gives 2 × 7 = 14 and 6 + 8 = 14.",
        },
        quickGo: q("Expand 5(2x − 3).", [
          c("10x − 15", true, "Multiply 2x by 5 to get 10x and −3 by 5 to get −15."),
          c("10x − 3", false, "This multiplies only the 2x and leaves the −3 at its old size."),
          c("2x − 15", false, "This multiplies −3 by 5 but forgets to multiply 2x by 5."),
          c("10x + 15", false, "The sign of −3 stays negative when multiplied by a positive 5, so the constant is −15."),
        ]),
      },
      {
        heading: "Substitution shows the expression still means the same",
        paragraphs: [
          "To substitute means to replace every copy of the letter with a number, then evaluate the result by working out its value. The original expression and its simplified form must give the same value for every allowed number. For 7x + 4 − 3x + 9 at x = 2, the original gives 14 + 4 − 6 + 9 = 21 and the simplification 4x + 13 gives 8 + 13 = 21.",
          "Substitution also turns an expression back into the quantity it describes. A rectangle with width x centimetres and length 2x + 5 has perimeter 2x + 2(2x + 5) = 2x + 4x + 10 = 6x + 10. When x = 8, the perimeter is 6 × 8 + 10 = 58 cm. If a mismatch appears, the simplification has lost a term or a sign.",
        ],
        keyTerms: ["substitute", "evaluate", "perimeter"],
        question: "Check 7x + 4 − 3x + 9 = 4x + 13 at x = 2. What value do both sides give?",
        choices: [
          c("21 both", true, "The original is 14 + 4 − 6 + 9 = 21, and 4x + 13 is 8 + 13 = 21."),
          c("17 both", false, "Seventeen is the value of 4x + 9 at x = 2, which drops the constant 4."),
          c("21 and 17", false, "A correct simplification gives the same value from both forms. Seventeen comes from a wrong simplification."),
          c("8 and 21", false, "Eight is only 4x, not 4x + 13. The simplified expression gives 21."),
        ],
        why: "Substituting x = 2 into each form gives the same value, 21.",
        rule: "Substitution replaces the letter with a number and checks that the original and simplified expressions give the same value.",
        formula: {
          notation: "7x + 4 − 3x + 9 at x = 2\n= 14 + 4 − 6 + 9 = 21\n4x + 13 = 4(2) + 13 = 21\n3(2x − 5) + 4x = 10x − 15; at x = 2 both give 5",
          meaning: "Every copy of x is replaced by the same number. Matching values confirm that the two expressions are equivalent.",
          example: "For 3(2x − 5) + 4x, the simplification is 10x − 15. At x = 2 the original gives 3(−1) + 8 = 5 and the answer gives 20 − 15 = 5.",
        },
        quickGo: q("Evaluate 4x − 3 when x = −2.", [
          c("−11", true, "4 × (−2) − 3 = −8 − 3 = −11."),
          c("−5", false, "This adds −2 and −3 without multiplying by 4. The first term is 4 × (−2) = −8."),
          c("5", false, "This uses x = 2 instead of x = −2: 4 × 2 − 3 = 5."),
          c("11", false, "Check the sign: 4 × (−2) is −8, and subtracting 3 makes it −11, not positive."),
        ]),
      },
    ],
    summary: [
      "Can you explain what a coefficient and a variable mean?",
      "Can you collect like terms and say which terms cannot be merged?",
      "Can you expand a bracket with a positive or negative factor?",
      "Can you substitute a value to check an expression?",
    ],
  },

  "linear-equations": {
    hook:
      "Maya buys three notebooks and one pen for £5 and pays £20 in total. Let one notebook cost x pounds. The total gives the equation 3x + 5 = 20. Solving an equation means finding the value of x that keeps the two sides balanced. What operations undo the two steps that built the left side?",
    why:
      "An equation claims that two sides have the same value, like a balanced scale. Changing one side alone breaks the claim. To solve, get the unknown alone by applying the same inverse operation to both sides, undoing steps in reverse order. Substitution back into the original equation checks the result.",
    sections: [
      {
        heading: "An equation is a balance, and every move must keep it",
        paragraphs: [
          "An expression such as 3x + 5 has no equals sign. It is built from x by multiplying by 3 and then adding 5. An equation such as 3x + 5 = 20 states that the result is 20. To solve, undo the steps in reverse order using the inverse operation. Subtract 5 from both sides, then divide both sides by 3.",
          "Every operation must act on the whole of both sides so the balance stays true. Adding 7 to both sides of 4x − 7 = 17 gives 4x = 24, and dividing both sides by 4 gives x = 6. Dividing by zero is never allowed. Writing the operation on both sides makes each step a reason, not a symbol jumping across the equals sign.",
        ],
        keyTerms: ["equation", "expression", "inverse", "balance"],
        question: "What is the first step in solving 3x + 5 = 20?",
        choices: [
          c("Subtract 5 from both sides", true, "The 5 was added last, so subtract 5 from both sides to get 3x = 15."),
          c("Divide only the left side by 3", false, "Dividing one side alone breaks the balance. The inverse of +5 is subtract 5, applied to both sides."),
          c("Subtract 3x from both sides", false, "This removes the x term you want to keep. Undo the +5 and the ×3 instead."),
          c("Add 5 to both sides", false, "Adding 5 increases the left side instead of undoing the +5 that is already there."),
        ],
        why: "The addition happened last, so subtract 5 from both sides before dividing by 3.",
        rule: "An equation is a balance: apply the same inverse operation to both sides to keep the sides equal.",
        formula: {
          notation: "3x + 5 = 20\nsubtract 5: 3x = 15\ndivide by 3: x = 5\ncheck: 3(5) + 5 = 20\n4x − 7 = 17 → 4x = 24 → x = 6",
          meaning: "Each step applies one inverse operation to both sides. The equals sign stays true at every line.",
          example: "For 4x − 7 = 17, add 7 to both sides to get 4x = 24, then divide both sides by 4 to get x = 6.",
        },
        quickGo: q("Solve 4x + 3 = 31.", [
          c("x = 7", true, "Subtract 3 from both sides to get 4x = 28, then divide by 4 to get x = 7."),
          c("x = 28", false, "This stops at 4x = 28. The x still has a coefficient of 4 and must be divided by 4."),
          c("x = 8", false, "Check: 4 × 8 + 3 = 35, not 31. Subtracting 3 gives 28, and 28 ÷ 4 = 7."),
          c("x = 6", false, "Check: 4 × 6 + 3 = 27, not 31. The correct solution is 7."),
        ]),
      },
      {
        heading: "Undo the operations in reverse order",
        paragraphs: [
          "Order matters when undoing operations. In 2x + 9 = 21, x was multiplied by 2 and then 9 was added. To undo the operations in reverse order, subtract 9 first because the addition happened last: 2x = 12. Then divide by 2 to get x = 6. Dividing by 2 first is also balanced, but it leaves x + 4.5 = 10.5 and needs another step.",
          "Every step uses an inverse operation. A coefficient is the number in front of x. In 5 − 2x = 11, the x term is subtracted, so adding 2x to both sides is a clean first move: 5 = 11 + 2x. Subtract 11 to get −6 = 2x, then divide by 2 to get x = −3. More than one route can work, but every route must keep the balance and end with the unknown alone.",
        ],
        keyTerms: ["coefficient", "inverse operation", "reverse order"],
        question: "Solve 5 − 2x = 11.",
        choices: [
          c("x = −3", true, "Add 2x to both sides: 5 = 11 + 2x. Subtract 11: −6 = 2x. Divide by 2: x = −3."),
          c("x = 3", false, "Check: 5 − 2 × 3 = −1, not 11. The solution is negative."),
          c("x = −8", false, "Check: 5 − 2 × (−8) = 21, not 11. −8 came from a sign error."),
          c("x = 8", false, "Check: 5 − 2 × 8 = −11. The sign and value are both wrong."),
        ],
        why: "Adding 2x isolates the positive x term, then subtracting 11 and dividing by 2 gives x = −3.",
        rule: "Undo operations in reverse order using inverse operations on both sides.",
        formula: {
          notation: "5 − 2x = 11\nadd 2x: 5 = 11 + 2x\nsubtract 11: −6 = 2x\ndivide by 2: x = −3\ncheck: 5 − 2(−3) = 11\n2x + 9 = 21 → 2x = 12 → x = 6",
          meaning: "Adding 2x to both sides makes the x term positive. Then the operations are undone in reverse order.",
          example: "For 2x + 9 = 21, subtract 9 first to get 2x = 12, then divide by 2 to get x = 6.",
        },
        quickGo: q("Solve 7 − 3x = 4.", [
          c("x = 1", true, "Add 3x to both sides: 7 = 4 + 3x. Subtract 4: 3 = 3x. Divide by 3: x = 1."),
          c("x = 3", false, "This stops at 3 = 3x and reads x as 3. Divide both sides by 3 to get x = 1."),
          c("x = −1", false, "Check: 7 − 3(−1) = 10, not 4. The solution is positive."),
          c("x = 11/3", false, "This adds 7 + 4 instead of subtracting. The step is 7 − 4 = 3, giving 3 = 3x and x = 1."),
        ]),
      },
      {
        heading: "Unknowns on both sides: collect the x terms first",
        paragraphs: [
          "When x appears on both sides, collect the x terms on one side and the numbers on the other. In 5x + 3 = 2x + 18, subtract 2x from both sides to get 3x + 3 = 18. Then subtract 3 to get 3x = 15, and divide by 3 to get x = 5. Subtracting the smaller x term usually leaves a positive coefficient, which is easier to work with.",
          "A bracket adds a step rather than a new rule. In 3(x + 2) = 15, you can expand the bracket to 3x + 6 = 15 and solve, or divide both sides by 3 first to get x + 2 = 5. Both routes are correct. Choose the route that makes the numbers simpler, then substitute the answer back to check.",
        ],
        keyTerms: ["collect", "expand", "bracket"],
        question: "Solve 5x + 3 = 2x + 18.",
        choices: [
          c("x = 5", true, "Subtract 2x: 3x + 3 = 18. Subtract 3: 3x = 15. Divide by 3: x = 5."),
          c("x = 15", false, "This stops at 3x = 15. The x still has coefficient 3, so divide by 3 to get 5."),
          c("x = 3", false, "Check: 5 × 3 + 3 = 18 and 2 × 3 + 18 = 24. The sides do not match."),
          c("x = 7", false, "Check: 5 × 7 + 3 = 38 and 2 × 7 + 18 = 32. The sides do not match."),
        ],
        why: "Subtracting 2x gathers the x terms, then subtracting 3 and dividing by 3 leaves x = 5.",
        rule: "Collect the x terms on one side and the numbers on the other, then undo the remaining operations.",
        formula: {
          notation: "5x + 3 = 2x + 18\nsubtract 2x: 3x + 3 = 18\nsubtract 3: 3x = 15\ndivide by 3: x = 5\ncheck: 5(5) + 3 = 2(5) + 18 = 28\n7x − 4 = 3x + 12 → 4x = 16 → x = 4",
          meaning: "An operation acts on the whole side, so subtracting 2x removes it from the right and leaves the x terms collected on the left.",
          example: "For 7x − 4 = 3x + 12, subtract 3x to get 4x − 4 = 12, add 4 to get 4x = 16, then divide by 4 to get x = 4.",
        },
        quickGo: q("Solve 8x + 1 = 3x + 31.", [
          c("x = 6", true, "Subtract 3x: 5x + 1 = 31. Subtract 1: 5x = 30. Divide by 5: x = 6."),
          c("x = 30", false, "This stops at 5x = 30. Divide both sides by 5 to get x = 6."),
          c("x = 5", false, "Check: 8 × 5 + 1 = 41 and 3 × 5 + 31 = 46. The sides do not match."),
          c("x = 7", false, "Check: 8 × 7 + 1 = 57 and 3 × 7 + 31 = 52. The sides do not match."),
        ]),
      },
      {
        heading: "Substitute back: the check is part of the solution",
        paragraphs: [
          "A solution is a value that makes the original equation true. Substitution means putting the value back into the original equation in place of the letter. For x = 5 in 3x + 5 = 20, the left side is 3 × 5 + 5 = 20, which matches the right side. The check catches sign slips, arithmetic slips and errors in collecting terms.",
          "The check also explains why 'move it across and change the sign' is incomplete. That shortcut works for an added or subtracted term, but it does not explain multiplication, division or brackets. Name the inverse operation and apply it to both sides. Then the same reasoning works for every equation, and the final substitution proves the answer satisfies the original.",
        ],
        keyTerms: ["solution", "substitution", "inverse operation"],
        question: "Which value is a solution of 3x + 5 = 20?",
        choices: [
          c("x = 5", true, "Substitute 5: 3 × 5 + 5 = 20, which matches the right side."),
          c("x = 3", false, "Substitute 3: 3 × 3 + 5 = 14, not 20."),
          c("x = 15", false, "Fifteen is 3x after subtracting 5, not x itself. Divide by 3 to get 5."),
          c("x = 20", false, "Substitute 20: 3 × 20 + 5 = 65, not 20."),
        ],
        why: "Substituting x = 5 makes the left side equal to 20, the right side of the equation.",
        rule: "A solution makes the original equation true, so substitute it back into the original equation to check.",
        formula: {
          notation: "3x + 5 = 20\nx = 5 → 3(5) + 5 = 20 ✓\nwrong x = 3 → 3(3) + 5 = 14 ✗\n7x − 2 = 19 → x = 3 check: 7(3) − 2 = 19",
          meaning: "Substituting the candidate value into the original equation checks both sides. A mismatch means the value is not a solution.",
          example: "For 7x − 2 = 19, solving gives x = 3, and substitution gives 7 × 3 − 2 = 19, which matches.",
        },
        quickGo: q("Which substitution shows that x = 6 checks 4x − 7 = 17?", [
          c("4(6) − 7 = 24 − 7 = 17", true, "Replacing x with 6 gives 24 − 7 = 17, which matches the right side."),
          c("4(6) − 7 = 24", false, "This stops after multiplying and does not subtract 7. The left side is 17."),
          c("6(4) + 7 = 31", false, "This adds 7 instead of subtracting it, so it does not evaluate the equation as written."),
          c("4 + 6 − 7 = 3", false, "This adds 4 and 6 instead of multiplying them. 4x means 4 × x."),
        ]),
      },
    ],
    summary: [
      "Can you explain why the same operation goes on both sides of an equation?",
      "Can you undo operations in reverse order to solve an equation?",
      "Can you collect unknowns on both sides and handle brackets?",
      "Can you substitute the answer back to check it?",
    ],
  },
};
