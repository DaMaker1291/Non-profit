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

  "angles-lines": {
    hook:
      "Two parallel rails need a diagonal brace. The brace meets the top rail at 68°. The drawing is not to scale. Can you find the other angles without measuring them?",
    why:
      "An angle measures the turn between two lines. Angle facts describe how turns fit into a half-turn or a full turn. They let you find an angle that cannot be measured and check a value someone else reports.",
    sections: [
      {
        heading: "A straight line is a half-turn, and a point is a full turn",
        paragraphs: [
          "Angles on one side of a straight line make a half-turn, so they total 180°. Subtract the known angles from 180° to find the missing one. Angles around a point make a full turn, so they total 360°.",
          "Two straight lines that cross make four angles. The angles opposite each other are called vertically opposite, and they are equal because each makes a half-turn with the same neighbour. An angle larger than 180° is called reflex; it is the rest of the full turn left over.",
        ],
        keyTerms: ["straight line", "vertically opposite", "reflex"],
        question: "Two angles on a straight line are 47° and 63°. What is the third angle?",
        choices: [
          c("70°", true, "The two known angles add to 110°. The third angle is 180° − 110° = 70°."),
          c("110°", false, "This is the sum of the two known angles, not the angle left from the half-turn."),
          c("250°", false, "This subtracts the known angles from 360°; angles on a straight line total 180°, not 360°."),
          c("63°", false, "This copies one known angle. Two angles on a straight line need not match; together they total 180°."),
        ],
        why: "A straight line is a half-turn of 180°, so subtract the two known angles from 180°.",
        rule: "Angles on a straight line total 180°, angles around a point total 360°, and vertically opposite angles are equal.",
        formula: {
          notation: "52° + 63° + x = 180°\nx = 180° − 115° = 65°\n60° + 95° + 105° + y = 360°\ny = 360° − 260° = 100°",
          meaning: "The first pair fills a half-turn, so the missing angle is 180° minus the known parts. The second set fills a full turn, so the missing angle is 360° minus the known parts.",
          example: "When two lines cross and one angle is 30°, its vertically opposite angle is also 30°. Each neighbour is 180° − 30° = 150°, and the reflex angle at the crossing is 360° − 150° = 210°.",
        },
        quickGo: q("Angles around a point are 130°, 75° and 95°. What is the fourth angle?", [
          c("60°", true, "The three known angles add to 300°. The fourth is 360° − 300° = 60°."),
          c("300°", false, "This is the sum of the three known angles, not the missing part of the full turn."),
          c("120°", false, "This uses 180° as the whole. Angles around a point fill 360°."),
          c("70°", false, "Subtracting the three angles from 360° gives 60°, not 70°."),
        ]),
      },
      {
        heading: "Parallel lines make the angle pairs equal or supplementary",
        paragraphs: [
          "A transversal is a line that crosses two other lines. When those lines are parallel, corresponding angles are equal because they sit in the same position at each crossing. Alternate angles are also equal; they sit on opposite sides of the transversal between the parallel lines.",
          "Co-interior angles sit on the same side of the transversal between the parallel lines. They are not equal: they add to 180°. A letter such as F or Z only helps you spot a pair. The parallel lines are the reason the relationship holds.",
        ],
        keyTerms: ["transversal", "corresponding angles", "alternate angles", "co-interior angles"],
        question: "A transversal crosses two parallel lines. One angle is 68°. What is the size of the co-interior angle?",
        choices: [
          c("112°", true, "Co-interior angles add to 180°, so the partner is 180° − 68° = 112°."),
          c("68°", false, "An equal angle here would be an alternate or corresponding angle, not the co-interior partner."),
          c("22°", false, "This makes the pair add to 90°, but co-interior angles add to 180°."),
          c("292°", false, "This subtracts 68° from 360°, a full turn, instead of from 180°."),
        ],
        why: "Co-interior angles sit on the same side and add to 180°, so subtract the known angle from 180°.",
        rule: "When two parallel lines are crossed by a transversal, corresponding and alternate angles are equal, while co-interior angles total 180°.",
        formula: {
          notation: "alternate: x = 68°\nco-interior: x + y = 180°\ny = 180° − 68° = 112°\ncorresponding: z = 68°",
          meaning: "The alternate and corresponding angles copy the 68° because the lines are parallel. The co-interior angle makes a half-turn with the alternate angle.",
          example: "The 112° co-interior angle and the 68° alternate angle on the same straight line add to 180°. Writing 'co-interior angles on parallel lines' justifies the step.",
        },
        quickGo: q("Two parallel lines are crossed by a transversal. One angle is 74°. What is the co-interior angle on the same side?", [
          c("106°", true, "Co-interior angles add to 180°, so 180° − 74° = 106°."),
          c("74°", false, "This copies the angle. The co-interior partner is supplementary, not equal."),
          c("16°", false, "This subtracts from 90°, but co-interior angles total 180°."),
          c("286°", false, "This subtracts from 360° instead of from 180°."),
        ]),
      },
      {
        heading: "A triangle is half a parallelogram, and a polygon is made of triangles",
        paragraphs: [
          "The angles in any triangle total 180°. A quadrilateral splits into two triangles along a diagonal, so its angles total 360°. A polygon with n sides splits into n − 2 triangles drawn from one vertex, so its interior angles total (n − 2) × 180°.",
          "In a regular polygon every interior angle is equal, so divide the total by the number of sides. The exterior angles of any convex polygon total 360°, one full turn as you walk round. Each exterior angle of a regular polygon is 360° ÷ n, and at each vertex the interior and exterior angles make a straight angle.",
        ],
        keyTerms: ["interior angle", "exterior angle", "regular polygon"],
        question: "A regular pentagon has five equal interior angles. What is each interior angle?",
        choices: [
          c("108°", true, "A pentagon has (5 − 2) × 180° = 540° in total. Sharing 540° equally among five angles gives 108°."),
          c("540°", false, "This is the total of all five interior angles, not the size of one angle."),
          c("72°", false, "This is the exterior angle, 360° ÷ 5, not the interior angle."),
          c("90°", false, "A regular pentagon's angles are not right angles; 540° ÷ 5 = 108°."),
        ],
        why: "The pentagon's interior angles total 540°, and regular means five equal angles share that total.",
        rule: "A polygon with n sides has interior angles totalling (n − 2) × 180°, and a regular polygon divides that total equally.",
        formula: {
          notation: "n = 5\n(5 − 2) × 180° = 3 × 180° = 540°\ninterior angle = 540° ÷ 5 = 108°\nexterior angle = 360° ÷ 5 = 72°\ncheck: 108° + 72° = 180°",
          meaning: "Three triangles fill a pentagon, giving 540° in total. A regular pentagon shares that total equally, and the five exterior turns share 360°.",
          example: "For a regular octagon, (8 − 2) × 180° = 1,080°, so each interior angle is 1,080° ÷ 8 = 135°. Each exterior angle is 360° ÷ 8 = 45°, and 135° + 45° = 180°.",
        },
        quickGo: q("A regular hexagon has six equal interior angles. What is each exterior angle?", [
          c("60°", true, "The exterior angles total 360° and are equal, so 360° ÷ 6 = 60°."),
          c("120°", false, "This is the interior angle of a regular hexagon, not the exterior angle."),
          c("720°", false, "This is the total of the six interior angles, not an exterior angle."),
          c("45°", false, "This divides 360° by 8, but a hexagon has 6 sides."),
        ]),
      },
      {
        heading: "Write the reason with the number, then check that the answer is possible",
        paragraphs: [
          "A complete angle calculation names the fact and shows the arithmetic. A straight angle is 180°; write x = 180° − 52° − 63° = 65°, then state 'angles on a straight line total 180°'. In a multi-step problem, carry the reason forward at each step and say which fact you used.",
          "A diagram that is not to scale is normal; the constraints decide the answer, not the apparent size. Always check the result against the straight angle or the full turn and against the shape. An angle on a straight line must lie between 0° and 180°, and the angles of a triangle must total exactly 180°.",
        ],
        keyTerms: ["not to scale", "straight angle", "full turn"],
        question: "A student says the angles of a triangle are 70°, 80° and 45°. What is wrong?",
        choices: [
          c("They total 195°, not 180°.", true, "The three angles add to 195°. A triangle's interior angles must total 180°, so the working or the values are wrong."),
          c("Nothing is wrong.", false, "A triangle's angles must total 180°, and 70° + 80° + 45° = 195°."),
          c("They total 185°.", false, "Adding 70, 80 and 45 gives 195°, not 185°."),
          c("One angle is reflex.", false, "All three angles are below 180°, so none is reflex; the fault is the total."),
        ],
        why: "Check the total: these three angles make 195°, which is more than the 180° in a triangle.",
        rule: "Write the angle fact beside each calculation and check the result against the 180° or 360° total.",
        formula: {
          notation: "x = 180° − 52° − 63° = 65°   (angles on a straight line)\ncheck: 52° + 63° + 65° = 180°\n195° > 180°   so a triangle total of 195° is impossible",
          meaning: "The reason justifies the subtraction, and the check adds the parts back to the whole. A total above 180° signals an error in a triangle problem.",
          example: "If a multi-step solution gives 195° for an angle in a triangle, check the arithmetic and the angle fact chosen. Do not accept a value just because it fits the drawing.",
        },
        quickGo: q("A calculation gives an angle of 195° inside a triangle. What does this tell you?", [
          c("The working or the chosen fact is wrong.", true, "A triangle's angles total 180°, so no interior angle or total of 195° can be right. Check the arithmetic and the reason used."),
          c("The triangle is reflex.", false, "A triangle cannot have a reflex interior angle, and its three angles total 180°."),
          c("195° is correct because triangles total 360°.", false, "Triangles total 180°. Quadrilaterals total 360°."),
          c("The angle must be vertically opposite.", false, "Vertically opposite angles come from crossing lines; they do not make 195° valid inside a triangle."),
        ]),
      },
    ],
    summary: [
      "Can you find missing angles on a straight line, around a point and vertically opposite?",
      "Can you use corresponding, alternate and co-interior angles on parallel lines and name the reason?",
      "Can you find the interior and exterior angles of a regular polygon?",
      "Can you write the angle fact beside each step and check that the answer is possible?",
    ],
  },

  "area-perimeter": {
    hook:
      "A gardener has a 7.5 m by 4 m lawn. Edging goes around the outside and turf covers the inside. Both measures come from the same rectangle. Are they the same number or different quantities?",
    why:
      "Perimeter and area measure a flat shape in two different ways. Perimeter is a length around the boundary, while area is a surface counted in square units. They obey different formulas and scale differently when a shape grows.",
    sections: [
      {
        heading: "Perimeter is a length; area is a count of square units",
        paragraphs: [
          "The perimeter is the distance all the way round a shape. For a 6 cm by 4 cm rectangle, add the four sides: 6 + 4 + 6 + 4 = 20 cm. The answer is a length, so its unit is centimetres.",
          "The area is the surface inside. A grid of unit squares covers a 6 cm by 4 cm rectangle with six columns of four squares, so the area is 6 × 4 = 24 cm². For a rectangle, area is one side times the other and perimeter is twice the sum of the two side lengths. The unit cm² is called a square unit because it measures squares, not length.",
        ],
        keyTerms: ["perimeter", "area", "square unit"],
        question: "A rectangle is 9 cm by 4 cm. Which statement is correct?",
        choices: [
          c("Area 36 cm² and perimeter 26 cm.", true, "Area is 9 × 4 = 36 cm², and perimeter is 2(9 + 4) = 26 cm."),
          c("Area 26 cm² and perimeter 36 cm.", false, "The numbers are swapped. The area is 36 cm² and the perimeter is 26 cm."),
          c("Area 36 cm and perimeter 26 cm².", false, "The numbers are right but the units are swapped. Area uses cm² and perimeter uses cm."),
          c("Area 13 cm² and perimeter 13 cm.", false, "This adds 9 and 4 once. Area multiplies to get 36 cm² and perimeter doubles the sum to get 26 cm."),
        ],
        why: "Area multiplies the two perpendicular sides, while perimeter adds all four sides.",
        rule: "Perimeter measures the boundary in length units, while area measures the surface inside in square units.",
        formula: {
          notation: "rectangle 6 cm × 4 cm:\nP = 6 + 4 + 6 + 4 = 20 cm\nA = 6 × 4 = 24 cm²\nsquare 5 cm: P = 4 × 5 = 20 cm, A = 5 × 5 = 25 cm²",
          meaning: "The perimeter adds lengths around the edge. The area multiplies two perpendicular lengths and counts square units inside.",
          example: "A 6 by 4 rectangle holds 24 unit squares of 1 cm², so its area is 24 cm². Its boundary is 20 cm long, so the two answers differ in number and in unit.",
        },
        quickGo: q("A square has sides of 7 cm. What are its area and perimeter?", [
          c("49 cm² and 28 cm", true, "Area is 7 × 7 = 49 cm², and perimeter is 4 × 7 = 28 cm."),
          c("28 cm² and 49 cm", false, "This swaps the values. Area is the surface, 49 cm², and perimeter is the distance round, 28 cm."),
          c("49 cm and 28 cm²", false, "The numbers are right but the units are swapped. Area is in cm² and perimeter is in cm."),
          c("14 cm² and 14 cm", false, "This adds 7 and 7 once. Area is 7 × 7 = 49 cm² and perimeter is 4 × 7 = 28 cm."),
        ]),
      },
      {
        heading: "Triangles, parallelograms and trapezia are made from rectangles",
        paragraphs: [
          "Two identical triangles fit together to make a parallelogram with the same base and height. So a triangle's area is half base times perpendicular height, ½bh. A parallelogram is a rectangle with its top shifted, so its area is base times perpendicular height; a sloping side is longer than the height and overcounts.",
          "A trapezium has two parallel sides. Average the parallel sides, then multiply by the height. This links the shapes: equal parallel sides make a rectangle, and a side shrinking to zero makes a triangle. Always use the perpendicular height, not a slant edge.",
        ],
        keyTerms: ["perpendicular height", "parallelogram", "trapezium"],
        question: "A triangle has base 10 cm and perpendicular height 6 cm. What is its area?",
        choices: [
          c("30 cm²", true, "Area is ½ × base × height = ½ × 10 × 6 = 30 cm²."),
          c("60 cm²", false, "This is base × height, which is the parallelogram made from two copies of the triangle."),
          c("15 cm²", false, "This halves the answer twice. ½ × 10 × 6 = 30 cm²."),
          c("16 cm²", false, "This adds the base and height. Area multiplies them and halves the result."),
        ],
        why: "Two copies of the triangle make a parallelogram of base 10 and height 6, so the triangle is half of 60 cm².",
        rule: "A triangle's area is half base times perpendicular height, a parallelogram's is base times height, and a trapezium's is the average of its parallel sides times height.",
        formula: {
          notation: "triangle: ½ × 12 × 9 = 54 cm²\nparallelogram: 12 × 9 = 108 cm²\ntrapezium: ½(6 + 10) × 5 = 8 × 5 = 40 cm²",
          meaning: "The triangle is half the parallelogram with the same base and height. The trapezium matches a rectangle whose width is the average of its parallel sides.",
          example: "With base 12 cm and height 9 cm, the parallelogram has area 108 cm² and the triangle has area 54 cm². The slant side is not used in either calculation.",
        },
        quickGo: q("A trapezium has parallel sides 4 cm and 8 cm, and height 3 cm. What is its area?", [
          c("18 cm²", true, "Average the parallel sides: (4 + 8) ÷ 2 = 6 cm. Multiply by height: 6 × 3 = 18 cm²."),
          c("36 cm²", false, "This multiplies the sum of the parallel sides by the height without halving. (4 + 8) × 3 ÷ 2 = 18 cm²."),
          c("12 cm²", false, "This uses only the shorter parallel side: 4 × 3 = 12 cm². Both parallel sides must be averaged."),
          c("24 cm²", false, "This uses only the longer parallel side: 8 × 3 = 24 cm². Average the two parallel sides first."),
        ]),
      },
      {
        heading: "Compound shapes are split, completed or subtracted",
        paragraphs: [
          "A compound shape is built from simple shapes. Split it into rectangles and triangles and add the parts, or subtract a removed piece from a larger rectangle. Splitting and subtracting must give the same area; if they differ, a side is mislabelled or a region is counted twice.",
          "For perimeter, walk the outside and count each outer edge once. When a rectangular corner is cut from a rectangle, two inner cut edges replace two outer edges of the same lengths, so the perimeter does not change. The outer rectangle is not the compound shape, so rebuild missing sides before adding.",
        ],
        keyTerms: ["compound shape", "perimeter", "area"],
        question: "A 10 m by 6 m rectangle has a 3 m by 2 m corner cut out. What is the remaining area?",
        choices: [
          c("54 m²", true, "Whole area is 10 × 6 = 60 m². The cut is 3 × 2 = 6 m², so 60 − 6 = 54 m²."),
          c("60 m²", false, "This is the area before the corner is removed. Subtract the 6 m² cut."),
          c("6 m²", false, "This is only the area of the removed corner, not the area left."),
          c("32 m²", false, "32 m is the perimeter of the remaining shape, not its area."),
        ],
        why: "Subtract the corner's area from the whole rectangle: 60 − 6 = 54 m².",
        rule: "For a compound shape, split or subtract regions to find area, but walk the outside boundary to find perimeter.",
        formula: {
          notation: "whole rectangle: 10 × 6 = 60 m²\ncorner cut: 3 × 2 = 6 m²\nremaining area: 60 − 6 = 54 m²\nperimeter: 2(10 + 6) = 32 m",
          meaning: "Area subtracts the removed region. The perimeter stays at the outer rectangle's boundary length because the corner cut swaps matching pairs of edges.",
          example: "Split the L-shape into 7 by 6 and 3 by 4 rectangles: 42 + 12 = 54 m². The split and the subtraction agree, which checks the answer.",
        },
        quickGo: q("An 8 m by 5 m rectangle has a 2 m by 3 m corner removed. What is the perimeter of the L-shape?", [
          c("26 m", true, "A corner cut replaces two outer edges with two inner edges of the same total length, so the perimeter is still 2(8 + 5) = 26 m."),
          c("36 m", false, "This adds the cut edges instead of replacing the outer edges. The perimeter stays 26 m."),
          c("34 m²", false, "34 m² is the remaining area (40 − 6), not the perimeter."),
          c("16 m", false, "This adds 8 and 8 only, leaving out the other two sides of the boundary."),
        ]),
      },
      {
        heading: "A square unit is the length unit squared, and area scales by the square",
        paragraphs: [
          "One metre is 100 centimetres, so a square metre is a square 100 cm by 100 cm. Its area is 100 × 100 = 10,000 cm², not 100 cm². The same square unit conversion applies elsewhere: 1 cm² = 100 mm² and 1 km² = 1,000,000 m². Convert the lengths to one unit first, then multiply.",
          "Area and perimeter scale differently. When every length is multiplied by a scale factor k, the perimeter grows by k but the area grows by k². Doubling every side doubles the perimeter and quadruples the area, so a shape drawn twice as wide covers four times the surface.",
        ],
        keyTerms: ["square unit", "scale factor", "convert"],
        question: "How many square centimetres are in 1 square metre?",
        choices: [
          c("10,000 cm²", true, "A square metre is 100 cm by 100 cm, so its area is 100 × 100 = 10,000 cm²."),
          c("100 cm²", false, "This uses the length conversion once. Area needs the factor twice: 100 × 100."),
          c("1,000 cm²", false, "This multiplies 100 by 10. A square metre is 10,000 cm²."),
          c("200 cm²", false, "This doubles 100. A square metre is 100 cm by 100 cm, giving 10,000 cm²."),
        ],
        why: "A square metre has sides of 100 cm, so its area is 100 × 100 = 10,000 cm².",
        rule: "A square unit is the length unit squared, and multiplying every length by k multiplies area by k².",
        formula: {
          notation: "1 m = 100 cm\n1 m² = 100 × 100 = 10,000 cm²\n3 m × 2 m = 6 m²\n300 cm × 200 cm = 60,000 cm²",
          meaning: "Squaring the length conversion gives the area conversion. Converting both lengths before multiplying must give the same area.",
          example: "A 2 m by 50 cm rectangle is 2 × 0.5 = 1 m². In centimetres it is 200 × 50 = 10,000 cm², the same surface.",
        },
        quickGo: q("A rectangle is 3 m by 2 m. Every length is doubled. What happens to its area?", [
          c("It becomes 4 times larger.", true, "Both length and width double, so the area is multiplied by 2 × 2 = 4."),
          c("It becomes 2 times larger.", false, "This is what happens to the perimeter. Area uses the square of the scale factor, 2² = 4."),
          c("It becomes 6 times larger.", false, "Multiplying the two side lengths by 2 each gives a factor of 4, not 6."),
          c("It stays the same.", false, "Doubling both sides multiplies the area by 4, so it does not stay the same."),
        ]),
      },
    ],
    summary: [
      "Can you tell perimeter from area and give the correct unit for each?",
      "Can you find the area of a triangle, parallelogram and trapezium using perpendicular height?",
      "Can you find the area and perimeter of a compound shape?",
      "Can you convert between square units and describe how area scales when lengths double?",
    ],
  },

  averages: {
    hook:
      "Five weekly pay packets are £180, £220, £250, £270 and £1,080. One average is £400 and another is £250. Both are correct. Which one describes a typical worker better?",
    why:
      "An average replaces a list of values with one number. The mean, median and mode answer different questions, and an outlier can pull one of them far from the rest. The range measures spread rather than a typical value.",
    sections: [
      {
        heading: "The mean is a total shared out, not the middle value",
        paragraphs: [
          "The mean is the total of the values divided by how many values there are. For 4, 7, 7, 9 and 13, the total is 40 and there are five values, so the mean is 40 ÷ 5 = 8. The mean need not be one of the values in the list, but it must lie between the smallest and largest.",
          "If the total is missing, rebuild it by multiplying the mean by the count. A mean of 8 over five values means a total of 40. An outlier is an extreme value that moves the mean because the mean uses every value in full; for 3, 4, 4, 5 and 30, the mean is 9.2 while four of the five values are 5 or less.",
        ],
        keyTerms: ["mean", "outlier", "total"],
        question: "Five values are 4, 7, 7, 9 and 13. What is their mean?",
        choices: [
          c("8", true, "The total is 40, and 40 ÷ 5 = 8."),
          c("7", false, "7 is the median and the mode here. The mean needs the total divided by the count."),
          c("40", false, "This is the total of the values. Divide by the five values to get the mean."),
          c("10", false, "Adding gives 40, and 40 ÷ 5 = 8, not 10."),
        ],
        why: "Add all five values to get 40, then divide by 5 to get 8.",
        rule: "The mean is the total of the values divided by how many values there are.",
        formula: {
          notation: "4 + 7 + 7 + 9 + 13 = 40\nmean = 40 ÷ 5 = 8\nreverse: mean 8 × count 5 = total 40",
          meaning: "The mean shares the total equally among the values. Multiplying the mean by the count rebuilds the total when it is missing.",
          example: "In 3, 4, 4, 5 and 30, the total is 46 and the mean is 46 ÷ 5 = 9.2. The outlier 30 pulls the mean above four of the five values.",
        },
        quickGo: q("Four values are 5, 8, 9 and 14. What is their mean?", [
          c("9", true, "The total is 36, and 36 ÷ 4 = 9."),
          c("36", false, "This is the total. Divide by 4 to get the mean."),
          c("8.5", false, "8.5 is the median, the mean of the middle pair 8 and 9, not the mean of all four values."),
          c("10", false, "5 + 8 + 9 + 14 = 36, and 36 ÷ 4 = 9, not 10."),
        ]),
      },
      {
        heading: "The median uses position, the mode uses frequency, the range uses spread",
        paragraphs: [
          "The median is the middle value after sorting. For 3, 4, 4, 5 and 30, the middle is 4. With an even count, average the two middle values: for 2, 4, 5, 7, 8 and 9, the median is (5 + 7) ÷ 2 = 6. Sorting is not optional, and an outlier barely moves the median.",
          "The mode is the value that occurs most often; it is the only average that works for categories such as colours. A set may have no mode or several modes. The range is largest minus smallest, so it measures spread rather than a typical value and is sensitive to an outlier.",
        ],
        keyTerms: ["median", "mode", "range"],
        question: "What is the median of 9, 2, 8, 4 and 7?",
        choices: [
          c("7", true, "Sorted into 2, 4, 7, 8, 9, the middle value is 7."),
          c("8", false, "8 is the unsorted middle value. The median must be read after sorting the list."),
          c("6", false, "6 is the mean: the total 30 divided by 5. The median is the middle value, 7."),
          c("4", false, "4 is the second value after sorting, not the middle one."),
        ],
        why: "Sort the list first: 2, 4, 7, 8, 9. The middle value is 7.",
        rule: "The median is the middle value after sorting, the mode is the most frequent value, and the range is largest minus smallest.",
        formula: {
          notation: "3, 4, 4, 5, 30\nmedian = 4\nmode = 4 (appears twice)\nrange = 30 − 3 = 27\neven count 2, 4, 5, 7, 8, 9: median = (5 + 7) ÷ 2 = 6",
          meaning: "The median uses position after sorting. The mode uses the highest frequency, and the range subtracts the smallest value from the largest.",
          example: "Raising 30 to 3,000 leaves the median at 4, because the middle position does not change. The mean and the range both change.",
        },
        quickGo: q("What is the range of 6, 10, 13, 15 and 21?", [
          c("15", true, "Largest minus smallest is 21 − 6 = 15."),
          c("13", false, "13 is the median and the mean here. The range measures the spread from smallest to largest."),
          c("21", false, "This is only the largest value. Subtract the smallest value, 6, to get the range."),
          c("9", false, "The range is 21 − 6 = 15, not 15 − 6."),
        ]),
      },
      {
        heading: "Frequency tables and combined groups use totals, not shortcuts",
        paragraphs: [
          "A frequency table records how many times each value occurs. Multiply each value by its frequency and add to rebuild the total; the total frequency is the count. For values 0, 1, 2, 3 with frequencies 2, 5, 2, 1, the total is 12 and the count is 10, so the mean is 1.2. The median comes from cumulative frequencies, and the mode is the value with the largest frequency.",
          "A combined mean is a weighted mean that needs both group totals. Multiply each group's mean by its size, add the totals, then divide by the total count. Do not simply average the two means: that gives both groups equal weight even when one group has more members. Averaging two means works only when the group sizes are equal.",
        ],
        keyTerms: ["frequency", "combined mean", "weighted"],
        question: "A frequency table has values 0, 1, 2, 3 with frequencies 2, 5, 2 and 1. What is the mean?",
        choices: [
          c("1.2", true, "The total is 0×2 + 1×5 + 2×2 + 3×1 = 12. There are 10 values, so 12 ÷ 10 = 1.2."),
          c("12", false, "This is the total value. Divide by the total frequency, 10, to get the mean."),
          c("1", false, "1 is the median and the mode here. The mean is 12 ÷ 10 = 1.2."),
          c("3", false, "3 is the largest value and the range, not the mean."),
        ],
        why: "Rebuild the total as 12, then divide by the total frequency of 10 to get 1.2.",
        rule: "A frequency table rebuilds a total as value × frequency, and a combined mean uses both group totals, not the average of the means.",
        formula: {
          notation: "freq table: 0×2 + 1×5 + 2×2 + 3×1 = 12, n = 10\nmean = 12 ÷ 10 = 1.2, median = 1, mode = 1, range = 3\nclass A: 10 × 60 = 600\nclass B: 20 × 75 = 1,500\ncombined mean = 2,100 ÷ 30 = 70",
          meaning: "Frequencies rebuild the total without listing every value. A combined mean weights each group by its size, so the larger class has more influence.",
          example: "Class A has 10 students with mean 60 and Class B has 20 with mean 75. The combined mean is 70, not the unweighted average 67.5.",
        },
        quickGo: q("Class A has 4 students with mean 50. Class B has 6 students with mean 70. What is the combined mean?", [
          c("62", true, "Class A total is 4 × 50 = 200 and Class B total is 6 × 70 = 420. Together, 620 ÷ 10 = 62."),
          c("60", false, "60 is the unweighted average of 50 and 70. Class B has more students, so its mean carries more weight."),
          c("70", false, "This is only Class B's mean. The combined mean must include both classes and will lie between 50 and 70."),
          c("120", false, "This adds the two means. Convert each mean to a total first, then divide by 10 students."),
        ]),
      },
      {
        heading: "Choosing a summary is part of the answer",
        paragraphs: [
          "Use the mean for a balanced number set where every value counts. Use the median when outliers or skew pull the data to one side, use the mode for categories, and report the range beside the centre when spread matters. Two classes can share a mean and differ widely in spread.",
          "A new value changes the mean by changing both the total and the count. A value equal to the old mean leaves the mean unchanged, a value above raises it, and a value below lowers it; the median may not move at all. Check that the mean lies between the smallest and largest values, the range is not negative, and every summary carries the unit of the data.",
        ],
        keyTerms: ["mean", "median", "skew", "range"],
        question: "House prices are 120, 140, 140, 160 and 940 (in thousands). Which average best describes a typical price?",
        choices: [
          c("Median, 140 thousand", true, "The middle value after sorting is 140 thousand. The extreme 940 does not pull the median."),
          c("Mean, 300 thousand", false, "The mean is (120 + 140 + 140 + 160 + 940) ÷ 5 = 300 thousand, pulled up by the 940 outlier."),
          c("Mode, 940 thousand", false, "940 appears once. The mode is 140 thousand, and the median is the better typical value here."),
          c("Range, 820 thousand", false, "The range is 940 − 120 = 820 thousand. It measures spread, not a typical price."),
        ],
        why: "The data are skewed by the 940 thousand outlier, so the median describes a typical price better than the mean.",
        rule: "Choose the mean for balanced numerical data, the median when outliers skew the data, and the mode for categories, and report the range beside it.",
        formula: {
          notation: "120, 140, 140, 160, 940 (thousands)\ntotal = 120 + 140 + 140 + 160 + 940 = 1,500\nmean = 1,500 ÷ 5 = 300\nmedian = 140\nrange = 940 − 120 = 820",
          meaning: "The mean shares the total equally and is pulled up by the outlier. The median stays at the middle value, and the range shows how wide the data spread.",
          example: "Adding 100 to a group with mean 62 raises the mean because 100 is above 62. Adding 20 lowers it because 20 is below 62. The median may not move.",
        },
        quickGo: q("A balanced set of test scores has mean 62. One new score of 62 is added. What happens to the mean?", [
          c("It stays 62.", true, "A value equal to the old mean adds the same amount to the total as it adds to the count, so the mean does not change."),
          c("It rises.", false, "The new score 62 equals the old mean, so it does not pull the mean up."),
          c("It falls.", false, "The new score 62 equals the old mean, so it does not pull the mean down."),
          c("It doubles.", false, "Adding one value cannot double the mean. The mean stays at 62."),
        ]),
      },
    ],
    summary: [
      "Can you calculate the mean from a total and a count, and reverse that to find a missing total?",
      "Can you find the median, mode and range, and say what each measures?",
      "Can you rebuild totals from a frequency table?",
      "Can you combine two means using each group's size?",
      "Can you choose and justify an average for a context and report the spread beside it?",
    ],
  },

  coordinates: {
    hook:
      "A city is laid out on a grid. The station is at the centre. One friend texts 'meet at (3, 2)' and another sends (2, 3). Are these the same place?",
    why:
      "A grid turns a pair of numbers into a place and turns an equation into a set of places. Coordinates let you plot points, test whether a point lies on a line, and read where two lines cross.",
    sections: [
      {
        heading: "A pair is a journey: along first, then up",
        paragraphs: [
          "A coordinate pair (x, y) is a journey from the origin (0, 0). The first number, x, moves horizontally; the second, y, moves vertically. So (3, −2) means three places right and two places down, while (−3, 2) means three left and two up.",
          "The two axes divide the plane into four quadrants. Signs give the direction: positive x is right, negative x is left, positive y is up and negative y is down. A zero coordinate means no movement along that axis, so (0, 3) lies on the vertical axis and (4, 0) lies on the horizontal axis. Swapping the pair reflects the point in the line y = x.",
        ],
        keyTerms: ["origin", "quadrant", "coordinate"],
        question: "Which point is 3 places left and 2 places down from the origin?",
        choices: [
          c("(−3, −2)", true, "Left makes x negative, −3. Down makes y negative, −2. The horizontal move comes first."),
          c("(−2, −3)", false, "This swaps the moves: 2 left and 3 down. The horizontal coordinate must come first."),
          c("(3, −2)", false, "This moves right, not left. Left makes the x coordinate negative."),
          c("(−3, 2)", false, "This moves up, not down. Down makes the y coordinate negative."),
        ],
        why: "Left means negative x and down means negative y, with the horizontal coordinate written first.",
        rule: "An ordered pair (x, y) moves horizontally first and then vertically from the origin, so the order is the address.",
        formula: {
          notation: "(3, −2) = 3 right, 2 down\n(−3, 2) = 3 left, 2 up\n(0, −4) = 0 horizontal, 4 down",
          meaning: "The sign of each coordinate gives its direction from the origin. A zero coordinate means the point stays on the other axis.",
          example: "(3, −2) is in the bottom-right quadrant because x is positive and y is negative. (0, −4) sits on the vertical axis because there is no horizontal movement.",
        },
        quickGo: q("Which point lies on the y-axis?", [
          c("(0, 5)", true, "With x = 0 there is no horizontal movement, so the point stays on the vertical y-axis, five places up."),
          c("(5, 0)", false, "With y = 0 there is no vertical movement, so this point lies on the horizontal x-axis."),
          c("(2, 5)", false, "Both coordinates are non-zero, so this point lies in the top-right quadrant."),
          c("(−3, −5)", false, "Both coordinates are non-zero, so this point lies in the bottom-left quadrant."),
        ]),
      },
      {
        heading: "An equation is a rule for which points belong",
        paragraphs: [
          "An equation such as y = 2x + 1 is a rule. Choose an x, double it and add one to get the matching y. A table of values records the pairs; plotting them and joining them gives a straight line because each step of 1 in x adds the same amount to y.",
          "A point lies on the line only when its coordinates satisfy the equation. Substitute the x value and compare the result with the point's y. The intercept where the line crosses the vertical axis is found by putting x = 0; the crossing of the horizontal axis is found by solving y = 0.",
        ],
        keyTerms: ["equation", "table of values", "straight line"],
        question: "For y = 2x + 1, what is y when x = 2?",
        choices: [
          c("5", true, "Substitute x = 2: 2 × 2 + 1 = 4 + 1 = 5."),
          c("4", false, "This doubles 2 and forgets to add 1. The rule is 2x + 1, giving 5."),
          c("3", false, "This adds 2 and 1 without doubling 2. The rule says 2 × 2 + 1 = 5."),
          c("6", false, "This adds 2 instead of 1 after doubling. 2 × 2 + 1 = 5."),
        ],
        why: "Substitute x = 2 into y = 2x + 1 to get y = 4 + 1 = 5.",
        rule: "An equation is a rule for the points on its line, and a point belongs only when its coordinates satisfy the equation.",
        formula: {
          notation: "y = 2x + 1\nx = −1, 0, 1, 2\ny = −1, 1, 3, 5\ntest (2, 4): 2(2) + 1 = 5 ≠ 4",
          meaning: "Substituting each x gives its paired y and builds the table of values. The same substitution tests whether a point lies on the line.",
          example: "(2, 5) lies on y = 2x + 1 because 2(2) + 1 = 5. The point (2, 4) is one unit below the line, and the intercept is (0, 1).",
        },
        quickGo: q("Does (3, 4) lie on the line y = 2x − 1?", [
          c("No, because 2(3) − 1 = 5, not 4.", true, "Substituting x = 3 gives y = 5, so the point (3, 4) is one unit below the line."),
          c("Yes, because 2(3) − 1 = 4.", false, "2 × 3 = 6 and 6 − 1 = 5, not 4. The point does not satisfy the equation."),
          c("Yes, because x and y differ by 1.", false, "The rule y = 2x − 1 is not the rule y = x + 1. Substitution gives 5, not 4."),
          c("No, because the rule gives y = 3 when x = 3.", false, "The rule gives 2(3) − 1 = 5. It is still true that (3, 4) is not on the line, but for the wrong reason."),
        ]),
      },
      {
        heading: "Horizontal and vertical lines fix one coordinate",
        paragraphs: [
          "A line whose equation contains only y fixes the height. Every point on y = 3 has y = 3 whatever its x, so the line is a horizontal line. A line whose equation contains only x fixes the horizontal position, so x = −2 is a vertical line.",
          "The axes are the same idea: the horizontal x-axis is y = 0 and the vertical y-axis is x = 0, so each axis is where one coordinate is always zero. A line such as y = 2x passes through the origin because x = 0 gives y = 0; y = 2x + 1 does not, and its intercept is 1.",
        ],
        keyTerms: ["horizontal line", "vertical line", "axis"],
        question: "Which line is vertical?",
        choices: [
          c("x = 4", true, "Every point on x = 4 has horizontal position 4, so the line runs straight up and down."),
          c("y = 4", false, "Every point on y = 4 has height 4, so this line runs left to right and is horizontal."),
          c("y = 2x", false, "This rule pairs each x with double its value, so it draws a sloping line through the origin."),
          c("x + y = 0", false, "This can be rearranged to y = −x, which is a sloping line through the origin, not vertical."),
        ],
        why: "A line with a fixed x and free y runs vertically, so x = 4 is vertical.",
        rule: "An equation that fixes y gives a horizontal line, and an equation that fixes x gives a vertical line.",
        formula: {
          notation: "y = 3: (0, 3), (2, 3), (−1, 3)   horizontal\nx = −2: (−2, 0), (−2, 3), (−2, −1)   vertical\ncrossing: (−2, 3)",
          meaning: "The coordinate named in the equation is pinned and the other is free. A pinned y gives a horizontal line; a pinned x gives a vertical line.",
          example: "The horizontal line y = 3 and the vertical line x = −2 meet at (−2, 3), the one point that has both pinned values.",
        },
        quickGo: q("Where do the lines y = −1 and x = 4 meet?", [
          c("(4, −1)", true, "Every point on the crossing has x = 4 and y = −1, so the point is (4, −1)."),
          c("(−1, 4)", false, "This swaps the coordinates. x is 4 and y is −1, written (4, −1)."),
          c("(4, 1)", false, "This uses +1 instead of −1 for y. The line is y = −1."),
          c("(−4, 1)", false, "This changes the sign of both coordinates. The equations fix x = 4 and y = −1."),
        ]),
      },
      {
        heading: "A crossing is a pair that satisfies both rules",
        paragraphs: [
          "Where two lines cross, the same point lies on both, so its coordinates satisfy both equations at once. Set the two rules equal to find the intersection. For y = x + 3 and y = 2x + 1, x + 3 = 2x + 1 gives x = 2, and then y = 5. Substituting back confirms that both rules give the same y.",
          "This crossing is the solution of two simultaneous equations, and the graph is a picture of that answer. A graph is only as honest as its axes: if the horizontal and vertical scales differ, steepness can look misleading. Name the axes, check the intervals, and use substitution to settle any claim.",
        ],
        keyTerms: ["intersection", "simultaneous equations", "axes"],
        question: "Where do the lines y = x + 3 and y = 2x + 1 cross?",
        choices: [
          c("(2, 5)", true, "At the crossing, x + 3 = 2x + 1, so x = 2. Both rules then give y = 5."),
          c("(5, 2)", false, "This swaps the coordinates. The crossing has x = 2 and y = 5."),
          c("(1, 4)", false, "At x = 1 the first rule gives 4 but the second gives 3, so the lines have not met."),
          c("(2, 4)", false, "At x = 2 the first rule gives 5 and the second gives 5, so the crossing is (2, 5), not (2, 4)."),
        ],
        why: "Set the two rules equal to get x + 3 = 2x + 1, which gives x = 2 and then y = 5.",
        rule: "At the intersection of two lines, the coordinates satisfy both equations at the same time.",
        formula: {
          notation: "y = x + 3 and y = 2x + 1\nx + 3 = 2x + 1\nx = 2, y = 5\ncheck: 5 = 2 + 3 and 5 = 2(2) + 1",
          meaning: "Setting the expressions equal finds the x where both lines share the same y. Substituting into both equations checks the crossing.",
          example: "The lines y = x + 3 and y = 2x + 1 meet at (2, 5). Different horizontal and vertical scales can make one line look steeper, but the coordinates still obey the equations.",
        },
        quickGo: q("Where do the lines y = x + 1 and y = 3x − 3 cross?", [
          c("(2, 3)", true, "Set x + 1 = 3x − 3, which gives 4 = 2x and x = 2. Then y = 2 + 1 = 3."),
          c("(3, 2)", false, "This swaps the coordinates. At x = 2 both rules give y = 3, so the crossing is (2, 3)."),
          c("(1, 2)", false, "At x = 1 the first rule gives 2 but the second gives 0, so the lines have not met there."),
          c("(2, 1)", false, "At x = 2 both rules give 3, not 1. The crossing is (2, 3)."),
        ]),
      },
    ],
    summary: [
      "Can you plot an ordered pair, name its quadrant and explain why order matters?",
      "Can you build a table from an equation and test whether a point lies on its line?",
      "Can you tell a horizontal line from a vertical line using its equation?",
      "Can you find where two lines cross and check the point in both equations?",
      "Can you explain why unequal axis scales can mislead and how substitution checks a claim?",
    ],
  },

  "data-charts": {
    hook:
      "A newspaper says cycling to a school has tripled. The chart shows bars of 32 and 36, but its vertical axis starts at 30. Every label is true. Does the picture match the data?",
    why:
      "A chart is not a photograph of data; it makes an argument about which comparison matters. The chart type decides what is easy to see, and the scale decides how big a difference looks.",
    sections: [
      {
        heading: "The question decides the chart",
        paragraphs: [
          "A bar chart compares counts across separate groups. Its bars are separate because the groups have no order. A line graph needs an ordered horizontal axis, usually time, because the line claims that values between the points mean something.",
          "A pie chart shows parts of one whole, with every group a share of the same total and angles adding to 360°. A scatter graph shows two measured amounts on each item, such as height and shoe size, to see whether they move together. Choose the chart that makes the question easy to answer.",
        ],
        keyTerms: ["bar chart", "line graph", "pie chart", "scatter graph"],
        question: "A survey records learners' favourite fruits. Which chart best compares the counts?",
        choices: [
          c("Bar chart, because the categories have no order.", true, "Fruits are separate unordered categories and the question asks about counts, so separate bars fit."),
          c("Line graph, because joining the points shows the trend.", false, "A line claims an ordered sequence and values in between. Fruits have no such order, so it invents a trend."),
          c("Scatter graph, because it shows two measured variables.", false, "A scatter graph needs two numbers for each item, such as height and shoe size. Here there is one count per fruit."),
          c("Pie chart, because angles show the counts directly.", false, "A pie angle shows a share of the total, not a count on its own. The question compares counts, so bars are clearer."),
        ],
        why: "Unordered categories compared by count belong on separate bars; a line would invent an order.",
        rule: "Choose bars for unordered categories, a line for an ordered sequence, a pie for parts of one whole, and a scatter graph for two measured variables.",
        formula: {
          notation: "categories: apples 12, bananas 8, oranges 5, grapes 3\ntotal = 12 + 8 + 5 + 3 = 28\npie angle = (count ÷ total) × 360°",
          meaning: "Separate bars compare counts directly. A pie turns each count into a share of the whole circle, so it answers a question about proportions.",
          example: "If 15 of 60 learners walk, the share is 15/60 = 0.25 and the pie angle is 0.25 × 360° = 90°. The same angle could represent 15 learners out of 60 or 150 out of 600.",
        },
        quickGo: q("A table shows learners' exercise minutes for each day of one week. Which chart best shows how the amount changes over the week?", [
          c("Line graph", true, "Days form an ordered time sequence, and the question asks about change over that sequence, so a line graph fits."),
          c("Pie chart", false, "A pie shows shares of one total, not how a value changes from day to day."),
          c("Scatter graph", false, "A scatter graph compares two measured variables on each item; here the days are an ordered sequence of one measure."),
          c("Bar chart", false, "Bars can compare each day's minutes, but they do not draw a trend across the ordered days; a line graph shows the change over the week more directly."),
        ]),
      },
      {
        heading: "A scale is part of the argument",
        paragraphs: [
          "In a bar chart the bar length carries the value, so the baseline is part of the measurement. Start the value axis at 0. If the axis starts at 30, values 32 and 36 become bars of 2 and 6: every label is true, but the drawn lengths show a three-times picture instead of a 12.5% rise. A truncated axis distorts a bar chart in this way.",
          "A line graph shows value by vertical position. Cutting the vertical axis makes the same rise look steeper because it is drawn over a shorter range; the plotted values remain true, but the picture exaggerates the change unless the axis is labelled and read carefully. Keep the interval equal on each axis, name both axes and give their units.",
        ],
        keyTerms: ["baseline", "truncated axis", "interval"],
        question: "A bar chart starts its vertical axis at 30. Bars labelled 32 and 36 are drawn 2 and 6 units tall. What is the true rise?",
        choices: [
          c("4, a rise of 12.5%.", true, "The true change is 36 − 32 = 4, and 4 ÷ 32 × 100 = 12.5%."),
          c("6, a rise of 18.75%.", false, "6 is the second drawn bar height (36 − 30), not the true change of 4."),
          c("2, a rise of 6.25%.", false, "2 is the first drawn bar height (32 − 30), not the change from 32 to 36."),
          c("3, a rise of 9.375%.", false, "3 is how many times taller the second drawn bar looks (6 ÷ 2), not the rise. The values rose by 4."),
        ],
        why: "Subtract the actual values: 36 − 32 = 4, and 4 ÷ 32 = 12.5%. The cut axis only changes how tall the bars look.",
        rule: "A bar chart must start its value axis at zero because the bar length is the claim, while a line graph's cut axis must be labelled and read with its scale.",
        formula: {
          notation: "32 → 36: change = 36 − 32 = 4\n4 ÷ 32 = 0.125 = 12.5%\naxis from 30: heights 32 − 30 = 2 and 36 − 30 = 6\n6 ÷ 2 = 3   (looks tripled)",
          meaning: "The true change uses the labelled values. The drawn heights use the distance above the baseline, so a cut axis can turn a small percentage rise into an apparent tripling.",
          example: "Starting the axis at 0 draws bars of 32 and 36, so the rise of 4 looks like one eighth of the first bar. That is the honest comparison.",
        },
        quickGo: q("A bar chart starts at 50. Bars labelled 52 and 58 are drawn 2 and 8 units tall. What does the picture exaggerate?", [
          c("A rise of 6, about 11.5%, looks four times as tall.", true, "The true change is 58 − 52 = 6, and 6 ÷ 52 ≈ 11.5%. Drawn heights 2 and 8 give a ratio of 4."),
          c("A rise of 6 looks two times as tall.", false, "The drawn ratio is 8 ÷ 2 = 4, not 2, while the true change is about 11.5%."),
          c("The true rise is 8.", false, "The true rise is 58 − 52 = 6. 8 is the drawn height of the second bar."),
          c("The chart is honest because the labels are right.", false, "The labels are true, but readers compare bar lengths. The 2 and 8 heights exaggerate the change."),
        ]),
      },
      {
        heading: "Pie charts encode shares, not counts",
        paragraphs: [
          "A pie chart turns each group's share into a sector angle. Divide the group count by the total, then multiply by 360°. For 60 learners with 15 walking, 24 by bus, 12 by car and 9 cycling, the angles are 90°, 144°, 72° and 54°; they must add to 360°.",
          "An angle gives a share, not a count, unless you know the total. Half of 40 is 20, while a quarter of 200 is 50: the smaller slice holds more people. Compare angles only within one chart, and print the total and counts beside a pie so readers can recover the numbers.",
        ],
        keyTerms: ["sector", "pie chart", "share"],
        question: "A pie chart covers 60 learners. 15 walk, 24 take the bus, 12 come by car and 9 cycle. What angle is the bus sector?",
        choices: [
          c("144°", true, "The bus share is 24/60 = 0.4, so the angle is 0.4 × 360° = 144°."),
          c("90°", false, "90° is the walking sector: 15/60 × 360° = 90°. The bus count is 24."),
          c("40°", false, "40 is the percentage of bus users, not the angle. Multiply the share by 360° to get 144°."),
          c("24°", false, "24 is the count of bus users. A count must be turned into a share before finding the angle."),
        ],
        why: "The bus share is 24 out of 60, so its angle is 24/60 × 360° = 144°.",
        rule: "A pie chart turns each share into an angle by multiplying its fraction of the total by 360°, so it shows shares rather than counts.",
        formula: {
          notation: "total = 60 learners\nbus = 24/60 × 360° = 0.4 × 360° = 144°\nangles: 90° + 144° + 72° + 54° = 360°",
          meaning: "Each sector is the group's fraction of the total multiplied by the full turn. The angles must add to 360° to account for the whole circle.",
          example: "The bus sector is 40% of the learners, which is 24 people. A pie shows that 40% share but hides the total, so the same angles could fit 6 learners or 600.",
        },
        quickGo: q("Pie chart A has 40 learners; pie chart B has 200 learners. A sector is 50% of chart A and another sector is 25% of chart B. Which sector has more learners?", [
          c("Chart B: 25% of 200 is 50, more than 50% of 40, which is 20.", true, "The counts are 0.25 × 200 = 50 and 0.5 × 40 = 20. The smaller share of the larger total has more learners."),
          c("Chart A, because 50% is the larger percentage.", false, "A larger percentage of a smaller total can be a smaller count. 50% of 40 is 20, while 25% of 200 is 50."),
          c("They have the same count because 50% is twice 25%.", false, "The totals differ, so equal-looking shares do not give equal counts. Chart A gives 20 and Chart B gives 50."),
          c("Chart B, because 25% is larger than 50%.", false, "25% is smaller than 50%, and Chart B wins because its total is much larger, not because its percentage is larger."),
        ]),
      },
      {
        heading: "Reading critically: total, scale, missing",
        paragraphs: [
          "Three questions catch most misleading charts. What is the total? A percentage without a base cannot be turned into a count. What does each axis do? Check the baseline, the intervals and the units. What is missing? Non-responses, merged groups or a handy starting year can change the story more than any bar.",
          "Defend yourself with arithmetic: read the values, recompute a share or a difference, and compare the result with what the picture claims. A pattern in a scatter graph is not proof of cause; two quantities may rise together because a third drives both. When you make a chart, state the total, the scale and the units, and start bars at zero. The link between two variables is called correlation.",
        ],
        keyTerms: ["total", "percentage", "correlation"],
        question: "A chart reports that 20% of a school cycle, but gives no total. What can you not tell?",
        choices: [
          c("How many learners cycle, because 20% needs the total.", true, "20% gives the share, but the count is 0.2 × total. Without the total the number of cyclists is unknown."),
          c("The share of the school that cycles.", false, "20% does tell you the share. What is missing is the count, which needs the total."),
          c("That the value is a percentage.", false, "The value 20% is stated. The missing total is what stops you finding a count."),
          c("Nothing is missing; a percentage is a count.", false, "A percentage is a share, not a count. You need the total to find how many learners cycle."),
        ],
        why: "A percentage gives a share, so without the total you cannot calculate the count.",
        rule: "Read every chart by checking its total, its scale and what is missing, then recompute the numbers before trusting the picture.",
        formula: {
          notation: "cycling: 32 → 36\ntrue change: (36 − 32) ÷ 32 = 4 ÷ 32 = 12.5%\ncut axis heights: 2 and 6 → 6 ÷ 2 = 3\nrecheck from labels: 36 ÷ 32 = 1.125",
          meaning: "Recomputing from the printed values exposes what a cut axis does. The charts' drawn lengths and the true ratio disagree, and arithmetic settles the difference.",
          example: "The labels say a rise of 12.5%, while the drawn bars claim a tripling. Checking the labels and the heights catches the mismatch before you believe the headline.",
        },
        quickGo: q("A chart says a value rose by 10% but does not show its starting value. What is the best response?", [
          c("Ask for the starting value and recalculate the change.", true, "A percentage change needs the starting amount to become a count. Without it you cannot check the claim."),
          c("Accept 10% because percentages are always complete.", false, "A percentage gives a share of a change, not the starting amount. Ask for the missing value."),
          c("Assume the rise was 10 items.", false, "10% is a share, not a count of items. The actual rise depends on the starting value."),
          c("Read the bar heights and ignore the labels.", false, "Drawn heights can be distorted by a cut axis. The printed values and the starting amount are the evidence."),
        ]),
      },
    ],
    summary: [
      "Can you choose a chart from the data type and the question?",
      "Can you explain why a bar chart baseline starts at zero and how a cut axis changes the picture?",
      "Can you calculate pie chart angles from counts and check they total 360°?",
      "Can you compare counts across two pie charts with different totals?",
      "Can you read a chart critically by checking total, scale and missing information?",
    ],
  },

  "indices-intro": {
    hook:
      "A sheet of paper is about 0.1 mm thick. Fold it in half ten times. Would the stack be 10 × 2 = 20 layers thick, or much more?",
    why:
      "An index is shorthand for repeated multiplication, not a new operation. The index laws follow by counting copies of the same base, and they extend to zero, negative and fractional indices.",
    sections: [
      {
        heading: "The index counts copies. It does not multiply.",
        paragraphs: [
          "The symbol aⁿ means n copies of a multiplied together. In a⁵ = a × a × a × a × a, a is the base, the number being multiplied, and 5 is the index, also called the exponent. The index counts copies; it is not a multiplier, so 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4 = 12.",
          "Powers grow quickly: 2¹⁰ = 1024, not 20, and doubling the index squares the value. The notation appears in units such as 5² = 25 cm² for area and 5³ = 125 cm³ for volume. In algebra, x · x · x = x³. A coefficient is the number multiplying the letter part, so 2x³ means 2 × x³, while (2x)³ = 8x³ because the bracket includes the 2 in the power.",
        ],
        keyTerms: ["base", "index", "coefficient"],
        question: "What is 3⁴?",
        choices: [
          c("81", true, "3⁴ = 3 × 3 × 3 × 3 = 81. The index counts four copies of the base 3."),
          c("12", false, "This multiplies the base by the index: 3 × 4. The index counts copies, so the answer is 81."),
          c("64", false, "64 is 4³, not 3⁴. The base is 3 and the index is 4."),
          c("27", false, "27 is 3³, one fewer copy of 3. 3⁴ needs four copies, giving 81."),
        ],
        why: "3⁴ means four copies of 3 multiplied, and 3 × 3 × 3 × 3 = 81.",
        rule: "An index counts how many copies of the base are multiplied together, not what the base is multiplied by.",
        formula: {
          notation: "3⁴ = 3 × 3 × 3 × 3 = 81\n2x³ = 2 × x³\n(2x)³ = 2³ × x³ = 8x³\n5² = 25 cm² and 5³ = 125 cm³",
          meaning: "The raised number counts copies of the base. A coefficient outside the power multiplies the power; a bracket puts the coefficient inside the power.",
          example: "With x = 2, 2x³ = 2 × 8 = 16, while (2x)³ = 4³ = 64. The bracket changes which number is cubed.",
        },
        quickGo: q("What is 2⁵?", [
          c("32", true, "2⁵ = 2 × 2 × 2 × 2 × 2 = 32, five copies of 2 multiplied."),
          c("10", false, "This multiplies 2 by 5. The index counts five copies of 2, giving 32."),
          c("25", false, "25 is 5², not 2⁵. The base is 2 and it is multiplied five times."),
          c("64", false, "64 is 2⁶, six copies of 2. 2⁵ has five copies, giving 32."),
        ]),
      },
      {
        heading: "Multiplying adds the counts. Dividing subtracts them.",
        paragraphs: [
          "Writing a² × a³ as (a × a)(a × a × a) shows five copies of a, so a² × a³ = a⁵. This index law for multiplication adds the indices and works only for powers with the same base: 2³ × 2² = 2⁵, but 2³ × 3² cannot become one power because the copies are of different numbers.",
          "Division cancels copies: a⁵ ÷ a² = a³, so aᵐ ÷ aⁿ = aᵐ⁻ⁿ for a non-zero base. Coefficients are handled separately from the powers: 3a² × 4a³ = 12a⁵ and 8x⁵ ÷ 2x² = 4x³. A power of a power is a different law: (a²)³ means three groups of two copies, so (aᵐ)ⁿ = aᵐⁿ.",
        ],
        keyTerms: ["index law", "power", "same base"],
        question: "What is a² × a³?",
        choices: [
          c("a⁵", true, "Multiplying powers of the same base adds the indices: 2 + 3 = 5."),
          c("a⁶", false, "This multiplies the indices. That is the rule for a power of a power, not for multiplication."),
          c("a¹", false, "This subtracts the indices, which is the law for division, not multiplication."),
          c("2a⁵", false, "No coefficient appears in the product. a² × a³ is simply a⁵."),
        ],
        why: "Write out the copies: two copies followed by three copies makes five copies, so the indices add.",
        rule: "Multiply powers of the same base by adding the indices, divide by subtracting them, and raise a power to a power by multiplying the indices.",
        formula: {
          notation: "a² × a³ = (a × a)(a × a × a) = a⁵\na⁵ ÷ a² = a³\n(a²)³ = a⁶\n3a² × 4a³ = 12a⁵\n8x⁵ ÷ 2x² = 4x³",
          meaning: "Multiplication joins groups of copies, so the counts add. Division cancels copies, so the counts subtract. A power of a power makes multiple groups, so the counts multiply.",
          example: "With a = 2, a² × a³ = 4 × 8 = 32 = 2⁵, not 2⁶ = 64. Substitution shows that adding the indices is correct for multiplication.",
        },
        quickGo: q("Simplify 5⁴ × 5³ as a single power.", [
          c("5⁷", true, "The base 5 is the same, so add the indices: 4 + 3 = 7."),
          c("5¹²", false, "This multiplies the indices. Multiplication adds the counts of copies, giving 5⁷."),
          c("5¹", false, "This subtracts the indices, the rule for division. Multiplication gives 5⁷."),
          c("10⁷", false, "The base stays 5 when multiplying powers of 5. Only the index changes."),
        ]),
      },
      {
        heading: "Zero and negative indices carry on the pattern.",
        paragraphs: [
          "For any non-zero base, a⁰ = 1. Divide aⁿ by aⁿ: the division law gives a⁰, while the value is the same number divided by itself, which is 1. For example 5³ ÷ 5³ = 125 ÷ 125 = 1, so 5⁰ = 1. Zero to the power zero is undefined, because dividing by zero has no meaning.",
          "A negative index means a reciprocal: a⁻ⁿ = 1/aⁿ for a non-zero base. The division law gives 2² ÷ 2⁵ = 2⁻³, and the same division is 4 ÷ 32 = 1/8, so 2⁻³ = 1/8. The descending powers 32, 16, 8, 4, 2, 1, 1/2, 1/4 show each term halving. A negative index moves the power below the fraction bar; it does not make the value negative.",
        ],
        keyTerms: ["undefined", "reciprocal", "negative index"],
        question: "What is 2⁻³?",
        choices: [
          c("1/8", true, "A negative index means the reciprocal: 2⁻³ = 1/2³ = 1/8."),
          c("−8", false, "The negative index records a division, not a negative sign. 2⁻³ = 1/8."),
          c("−6", false, "This multiplies 2 by −3. A negative index means reciprocal, so the answer is 1/8."),
          c("6", false, "This multiplies 2 by 3 and ignores the negative index. 2⁻³ = 1/8."),
        ],
        why: "A negative index means 1 over the positive power: 1/2³ = 1/8.",
        rule: "For any non-zero base, a⁰ = 1 and a⁻ⁿ = 1/aⁿ, so a negative index means a reciprocal rather than a negative value.",
        formula: {
          notation: "aⁿ ÷ aⁿ = a⁰ = 1\n5³ ÷ 5³ = 125 ÷ 125 = 1\n2² ÷ 2⁵ = 2⁻³ = 4 ÷ 32 = 1/8\n2⁻³ = 1/2³ = 1/8",
          meaning: "Dividing equal powers gives zero index, which must equal 1. Continuing the subtraction below zero gives a negative index, which means a reciprocal.",
          example: "The powers of 2 descend: 32, 16, 8, 4, 2, 1, 1/2, 1/4. Each step divides by 2, so 2⁻¹ = 1/2 and 2⁻² = 1/4; the values stay positive.",
        },
        quickGo: q("What is 4⁻²?", [
          c("1/16", true, "4⁻² = 1/4² = 1/16. The negative index takes the reciprocal of the square."),
          c("−16", false, "The index is negative, but the value is positive: 1/4² = 1/16."),
          c("−8", false, "This multiplies 4 by −2. A negative index means reciprocal, not multiplication."),
          c("1/8", false, "8 is 2³, not 4². 4² = 16, so 4⁻² = 1/16."),
        ]),
      },
      {
        heading: "A fractional index is a root. Two traps remain.",
        paragraphs: [
          "A fractional index means a root. If a¹⁄² × a¹⁄² = a¹, then a¹⁄² multiplied by itself gives a, so a¹⁄² = √a for a ≥ 0. In general aᵐ⁄ⁿ = (ⁿ√a)ᵐ: the denominator of the fractional index gives the root and the numerator gives the power. For example 16³⁄⁴ = (⁴√16)³ = 2³ = 8 and 27²⁄³ = (³√27)² = 3² = 9. A fractional index does not mean multiply by the fraction.",
          "Two traps remain. First, a power belongs only to its base: 2x³ means 2 × x³, while (2x)³ = 8x³. Second, do not use a multiplication law on addition: a² × a³ = a⁵, but a² + a³ is not a⁵. To substitute means to put a small number in place of the letter and work out both sides; a rule that fails at a = 2 is not a rule.",
        ],
        keyTerms: ["root", "fractional index", "substitute"],
        question: "What is 16¹⁄²?",
        choices: [
          c("4", true, "A half index means the square root, and √16 = 4 because 4 × 4 = 16."),
          c("8", false, "This halves 16. A half index means the square root, not half the number."),
          c("256", false, "This squares 16. Raising to the power 2 is different from the index 1/2; √16 = 4."),
          c("32", false, "This doubles 16. The index 1/2 asks for the square root, which is 4."),
        ],
        why: "The index 1/2 means the square root, and 4 × 4 = 16, so 16¹⁄² = 4.",
        rule: "A fractional index takes a root (the denominator) and a power (the numerator), and substituting a small number checks any index claim.",
        formula: {
          notation: "a¹⁄² = √a\naᵐ⁄ⁿ = (ⁿ√a)ᵐ\n16³⁄⁴ = (⁴√16)³ = 2³ = 8\n27²⁄³ = (³√27)² = 3² = 9",
          meaning: "The denominator of the fractional index tells which root to take, and the numerator tells which power to apply. Taking the root first keeps the numbers small.",
          example: "16³⁄⁴ is 8, not 16 × 3/4 = 12. Take the fourth root of 16 to get 2, then cube 2 to get 8.",
        },
        quickGo: q("What is 81¹⁄²?", [
          c("9", true, "A half index means the square root, and 9 × 9 = 81, so 81¹⁄² = 9."),
          c("40.5", false, "This halves 81. A fractional index means a root, not multiplying by the fraction."),
          c("162", false, "This doubles 81. The index 1/2 asks for the square root, which is 9."),
          c("6,561", false, "This squares 81. The index 1/2 takes the square root, giving 9."),
        ]),
      },
    ],
    summary: [
      "Can you explain an index as a count of repeated factors and evaluate a power?",
      "Can you use the multiplication, division and power laws for the same base and say why they work?",
      "Can you explain why a⁰ = 1 and why a negative index gives a reciprocal?",
      "Can you work out a fractional index as a root and a power?",
      "Can you spot a misplaced power or a wrongly applied law and check by substituting?",
    ],
  },

  "probability-basics": {
    hook:
      "In a group of 30 students, 18 like football, 12 like tennis and 6 like both. How many like at least one of the two sports?",
    why:
      "Probability measures a set of outcomes. Build the sample space first, then choose the rule: count equally likely outcomes, subtract an overlap, or multiply chances when events are independent.",
    sections: [
      {
        heading: "Outcomes, events and the sample space",
        paragraphs: [
          "An outcome is one result of a trial, and an event is a set of outcomes. The sample space lists every possible outcome once. For one fair die that is 1, 2, 3, 4, 5 and 6; for two dice it is the 36 ordered pairs, because a 3 then a 5 differs from a 5 then a 3.",
          "When outcomes are equally likely, count the favourable outcomes and divide by the total. Every probability lies from 0 to 1, and all outcomes together add to 1. Equal likelihood is an assumption about the mechanism, not a fact about the word random: a bag with 3 red and 2 blue counters has P(red) = 3/5, not 1/2.",
        ],
        keyTerms: ["outcome", "event", "sample space"],
        question: "A fair six-sided die is rolled once. What is P(an even number)?",
        choices: [
          c("1/2", true, "The even outcomes are 2, 4 and 6, so the probability is 3/6 = 1/2."),
          c("1/3", false, "Three outcomes out of six give 3/6 = 1/2, not 1/3."),
          c("1/6", false, "This is the probability of one specific outcome, not any even number."),
          c("3", false, "3 is the number of favourable outcomes, not a probability. Divide by 6 to get 1/2."),
        ],
        why: "There are three even outcomes out of six equally likely outcomes, so 3/6 = 1/2.",
        rule: "When outcomes are equally likely, the probability of an event is the number of favourable outcomes divided by the total number of outcomes in the sample space.",
        formula: {
          notation: "one fair die: 1, 2, 3, 4, 5, 6\nP(even) = 3/6 = 1/2\ntwo dice: 6 × 6 = 36 ordered pairs\nP(total 7) = 6/36 = 1/6",
          meaning: "Count the outcomes that fit the event and divide by the total number of equally likely outcomes in the sample space.",
          example: "A bag with 4 red and 1 blue counter has P(red) = 4/5, because the five counters are equally likely, not the two colours.",
        },
        quickGo: q("A bag has 5 red and 3 blue counters. One counter is drawn at random. What is P(red)?", [
          c("5/8", true, "There are 5 red counters out of 8 equally likely counters, so P(red) = 5/8."),
          c("1/2", false, "There are two colours, but the red and blue chances are not equal. Five of the eight counters are red."),
          c("5/3", false, "A probability cannot be greater than 1. Divide 5 by the total of 8 to get 5/8."),
          c("3/8", false, "This is P(blue), the three blue counters out of eight. Red is 5/8."),
        ]),
      },
      {
        heading: "Theoretical probability and relative frequency",
        paragraphs: [
          "Theoretical probability comes from the structure of the situation: a fair coin has P(heads) = 1/2 because one of two equal outcomes is heads. Relative frequency comes from what happened: 47 heads in 100 tosses gives 47/100 = 0.47. The two need not match in a short experiment.",
          "A fair coin can give 47 or 55 heads in 100 tosses; that variation does not prove bias. With many trials the relative frequency settles near 1/2, though it never has to equal 1/2 exactly. A simulation tests the model rather than the physical coin in your hand.",
        ],
        keyTerms: ["theoretical probability", "relative frequency", "simulation"],
        question: "A fair coin is tossed 100 times and lands heads 47 times. Which statement is true?",
        choices: [
          c("Relative frequency 0.47 is not proof of bias.", true, "47 heads in 100 tosses is ordinary variation for a fair coin. Relative frequency estimates the true chance and varies in short runs."),
          c("The coin must be biased because 47 is not 50.", false, "A fair coin need not give exactly 50 heads in 100 tosses. Short-run variation is normal."),
          c("The true probability is 0.47.", false, "0.47 is the relative frequency observed in this experiment, not the theoretical probability. A fair coin's true chance is 1/2."),
          c("The next toss must be tails.", false, "Coins have no memory. A fair coin still has probability 1/2 for heads on the next toss."),
        ],
        why: "Relative frequency 47/100 is an experimental estimate; a fair coin can easily show 47 heads in 100 tosses.",
        rule: "Theoretical probability comes from the structure of the situation, while relative frequency comes from what happened and only estimates the true chance.",
        formula: {
          notation: "fair coin: P(heads) = 1/2\nexperiment: 47 heads in 100 tosses\nrelative frequency = 47/100 = 0.47\nlong run of a fair coin settles near 0.5",
          meaning: "The theoretical probability comes from counting equally likely outcomes. Relative frequency divides the observed count by the number of trials and varies around the true chance.",
          example: "Seven heads in ten tosses is ordinary for a fair coin, while seven hundred in a thousand would be surprising. More trials narrow the variation but never guarantee an exact match.",
        },
        quickGo: q("A fair coin is tossed 20 times and shows 12 heads. What is the best conclusion?", [
          c("12 heads is ordinary variation, not proof of bias.", true, "A fair coin can show 12 heads in 20 tosses. Twenty trials are too few to prove bias."),
          c("The coin is certainly biased.", false, "12 heads in 20 tosses is a normal short-run result for a fair coin, not proof of bias."),
          c("The chance of heads is now 12/20 = 0.6.", false, "0.6 is the relative frequency in this sample, not the coin's true probability. For a fair coin it remains 1/2."),
          c("Heads is more likely than tails on the next toss.", false, "Independent tosses do not remember earlier results. The next toss is still 1/2 for heads."),
        ]),
      },
      {
        heading: "The complement, and the two meanings of 'one'",
        paragraphs: [
          "The complement of an event A is 'A does not happen', written not A. Since A either happens or does not, P(not A) = 1 − P(A). This helps when the opposite is easier to count: for at least one head in three tosses, the complement is no head at all, TTT with probability 1/8, so P(at least one head) = 1 − 1/8 = 7/8.",
          "'At least one' and 'exactly one' are different events. Exactly one head in three tosses is HTT, THT or TTH, giving 3/8. For independent trials with success probability p, the failures multiply: P(at least one success) = 1 − (1 − p)ⁿ. Four rolls of a fair die give P(at least one six) = 1 − (5/6)⁴ = 671/1296, while exactly one six is 4 × (1/6) × (5/6)³ = 500/1296.",
        ],
        keyTerms: ["complement", "independent trials", "at least one"],
        question: "A fair coin is tossed three times. What is P(at least one head)?",
        choices: [
          c("7/8", true, "Only TTT has no head, with probability 1/8. The complement gives 1 − 1/8 = 7/8."),
          c("3/8", false, "3/8 is the probability of exactly one head (HTT, THT, TTH), not at least one."),
          c("1/8", false, "1/8 is the probability of no heads at all (TTT). At least one is the complement, 7/8."),
          c("1/2", false, "More than one of the eight lists has a head. P(at least one head) = 7/8."),
        ],
        why: "Use the complement: no heads is TTT at 1/8, so at least one head is 1 − 1/8 = 7/8.",
        rule: "For an event A, P(not A) = 1 − P(A), and 'at least one' counts every outcome with one or more successes while 'exactly one' counts only one.",
        formula: {
          notation: "P(not A) = 1 − P(A)\nthree coins: P(no head) = 1/8\nP(at least one head) = 1 − 1/8 = 7/8\nP(exactly one head) = 3/8\nfour rolls: P(at least one six) = 1 − (5/6)⁴ = 671/1296",
          meaning: "The complement subtracts the chance of none from 1. Exactly one counts only outcomes with a single success, not two or more.",
          example: "With four fair die rolls, P(exactly one six) = 4 × (1/6) × (5/6)³ = 500/1296. At least one six includes two, three or four sixes and equals 671/1296.",
        },
        quickGo: q("A fair coin is tossed twice. What is P(at least one head)?", [
          c("3/4", true, "Only TT has no head, with probability 1/4. The complement gives 1 − 1/4 = 3/4."),
          c("1/2", false, "1/2 is the probability of exactly one head (HT or TH), not at least one."),
          c("1/4", false, "1/4 is the probability of no heads (TT). At least one is 1 − 1/4 = 3/4."),
          c("3/8", false, "3/8 does not come from two tosses with four equally likely outcomes. The answer is 3/4."),
        ]),
      },
      {
        heading: "Mutually exclusive is not independent",
        paragraphs: [
          "Two events are mutually exclusive when both cannot happen in one trial. A card cannot be a heart and a spade, so for such events P(A ∩ B) = 0 and P(A ∪ B) = P(A) + P(B). Two events are independent when one does not change the chance of the other; then the joint probability is the product P(A ∩ B) = P(A) × P(B).",
          "Exclusivity is about one trial and forbids overlap; independence is about information and allows overlap. A heart and a king can both happen, and P(heart and king) = 1/52 = (13/52)(4/52), so they are independent. A heart and a spade are mutually exclusive and dependent: if the card is a heart, it cannot be a spade. Two events with non-zero probability cannot be both exclusive and independent.",
        ],
        keyTerms: ["mutually exclusive", "independent", "joint probability"],
        question: "A card is drawn from a standard 52-card pack. Are 'heart' and 'king' mutually exclusive, independent, both, or neither?",
        choices: [
          c("Independent but not mutually exclusive.", true, "The king of hearts can be drawn, so they are not exclusive. P(heart and king) = 1/52 = 13/52 × 4/52, so they are independent."),
          c("Mutually exclusive, because a card cannot be both.", false, "A card can be both a heart and a king: the king of hearts. So the events can happen together."),
          c("Both mutually exclusive and independent.", false, "The events overlap, so they are not mutually exclusive. Two events with non-zero chance cannot be both."),
          c("Neither, because every suit has a king.", false, "Every suit has a king, but that does not stop the events being independent. Drawing a heart does not change the chance of a king."),
        ],
        why: "The king of hearts makes the events overlap, and P(heart and king) equals the product, so they are independent but not exclusive.",
        rule: "Mutually exclusive events cannot both happen in one trial, while independent events do not change each other's probability.",
        formula: {
          notation: "mutually exclusive: P(A ∩ B) = 0, so P(A ∪ B) = P(A) + P(B)\nindependent: P(A ∩ B) = P(A) × P(B)\nheart and king: 13/52 × 4/52 = 1/52\nheart and spade: P(heart and spade) = 0 ≠ 13/52 × 13/52",
          meaning: "Mutually exclusive events share no outcomes. Independent events overlap in proportion to their chances, so the joint probability is the product.",
          example: "Drawing a heart and drawing a spade are mutually exclusive and dependent, because knowing the card is a heart rules out a spade. A heart and a king are independent.",
        },
        quickGo: q("A fair die is rolled once. Event A is rolling an even number; event B is rolling a 1. Which is true?", [
          c("They are mutually exclusive, because both cannot happen on one roll.", true, "A single roll cannot be both even and 1, so the events share no outcome."),
          c("They are independent, because P(A and B) = P(A)P(B).", false, "P(even and 1) = 0, while P(even) × P(1) = 1/2 × 1/6 = 1/12. They are not independent."),
          c("They are both mutually exclusive and independent.", false, "Two events with non-zero probability cannot be both. Knowing the roll is even makes 1 impossible, so they are dependent."),
          c("They are neither mutually exclusive nor independent.", false, "They share no outcome, so they are mutually exclusive. They are not independent."),
        ]),
      },
      {
        heading: "The addition rule, the Venn diagram and the tree",
        paragraphs: [
          "For any two events, the addition rule is P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Subtracting the intersection removes the outcomes counted twice. In a group of 30 students, 18 like football, 12 like tennis and 6 like both, giving P(football or tennis) = 18/30 + 12/30 − 6/30 = 24/30 = 4/5. A Venn diagram shows the four regions: 12 football only, 6 tennis only, 6 both and 6 neither.",
          "A tree diagram helps when chances change from one draw to the next. A bag holds 3 red and 2 blue counters; draw two without replacement. The paths are RR = 3/5 × 2/4 = 6/20, RB = 6/20, BR = 6/20 and BB = 2/5 × 1/4 = 2/20. The paths sum to 1, so P(at least one red) = 1 − 2/20 = 9/10. With replacement the draws are independent and P(at least one red) = 1 − (2/5)² = 21/25.",
        ],
        keyTerms: ["addition rule", "Venn diagram", "tree diagram"],
        question: "In a group of 30 students, 18 like football, 12 like tennis and 6 like both. How many like at least one?",
        choices: [
          c("24", true, "Subtract the overlap once: 18 + 12 − 6 = 24 students like at least one sport."),
          c("30", false, "Adding 18 and 12 counts the 6 who like both twice. Subtract 6 to get 24."),
          c("36", false, "This adds the overlap instead of subtracting it. The union is 18 + 12 − 6 = 24."),
          c("6", false, "6 is the number who like neither sport, not the number who like at least one."),
        ],
        why: "Add the two groups and subtract the 6 counted twice: 18 + 12 − 6 = 24.",
        rule: "For overlapping events, P(A ∪ B) = P(A) + P(B) − P(A ∩ B), and a tree diagram multiplies along branches when chances change without replacement.",
        formula: {
          notation: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)\n18/30 + 12/30 − 6/30 = 24/30 = 4/5\nregions: 12, 6, 6, 6   (sum 30)\ntree: RR = 3/5 × 2/4 = 6/20, BB = 2/5 × 1/4 = 2/20\nP(at least one red) = 1 − 2/20 = 9/10",
          meaning: "The addition rule removes the overlap once. The tree diagram multiplies probabilities along each path and adds the paths that fit the event.",
          example: "The 30 students split into 12 football-only, 6 tennis-only, 6 both and 6 neither. P(football or tennis) = 24/30 = 4/5, and P(neither) = 6/30 = 1/5.",
        },
        quickGo: q("In a group of 40 students, 25 like tea, 15 like coffee and 8 like both. How many like neither?", [
          c("8", true, "The union is 25 + 15 − 8 = 32, so 40 − 32 = 8 like neither."),
          c("32", false, "32 is the number who like at least one, not the number who like neither."),
          c("0", false, "Adding 25 and 15 gives 40, but those 8 who like both were counted twice. The union is 32, leaving 8."),
          c("16", false, "The union is 32, leaving 40 − 32 = 8 students who like neither."),
        ]),
      },
    ],
    summary: [
      "Can you build a sample space and calculate probability when outcomes are equally likely?",
      "Can you tell theoretical probability from relative frequency?",
      "Can you use the complement and tell 'at least one' from 'exactly one'?",
      "Can you tell mutually exclusive events from independent events?",
      "Can you use the addition rule and a tree diagram for overlapping or changing chances?",
    ],
  },

  ratio: {
    hook:
      "A squash bottle says one part juice to four parts water. If you read that as one quarter juice, would the drink be stronger or weaker than intended?",
    why:
      "A ratio compares a part with another part, while a fraction compares a part with the whole. Adding the parts first shows the whole, and the same model simplifies, shares and converts units.",
    sections: [
      {
        heading: "A ratio compares parts with parts",
        paragraphs: [
          "A ratio places two amounts side by side, such as 3 : 2. It means three parts of one kind and two parts of the other. The colon compares the amounts; it does not mean divide or mean a fraction. So 3 : 2, 6 : 4 and 30 : 20 all name the same mix.",
          "To write a share of the whole, add the parts first. A 3 : 2 mix has five parts in total, so the first amount is 3/5 of the whole and the second is 2/5. Writing 3/2 compares one part with the other part, not with the whole. The two shares must add to 1.",
        ],
        keyTerms: ["ratio", "part", "whole"],
        question: "A drink is mixed in the ratio 1 : 4 (juice : water). What fraction of the drink is juice?",
        choices: [
          c("1/5", true, "The ratio has 1 + 4 = 5 parts in total, so juice is 1 of those 5 parts: 1/5."),
          c("1/4", false, "This compares juice with water only. The whole drink includes both parts, making 1/5 juice."),
          c("4/5", false, "This is the water share. Juice is 1 part out of 5, so 1/5."),
          c("1/2", false, "The two amounts are in ratio 1 : 4, not equal. Juice is 1/5 of the drink."),
        ],
        why: "Add the parts: 1 + 4 = 5. Juice is one part out of five, so its fraction is 1/5.",
        rule: "A ratio compares parts with parts, so add the parts to find the whole before writing a share as a fraction.",
        formula: {
          notation: "1 : 4 juice : water\nparts = 1 + 4 = 5\njuice share = 1/5\nwater share = 4/5\ncheck: 1/5 + 4/5 = 1",
          meaning: "The ratio counts parts, so the whole is the sum of the parts. Each share is its part count over the total number of parts.",
          example: "A 3 : 2 mix has five parts, so its shares are 3/5 and 2/5, not 3/2 and 2/3. Those fractions add to 1.",
        },
        quickGo: q("A paint mix uses red and white in the ratio 3 : 5. What fraction of the mixture is red?", [
          c("3/8", true, "The mixture has 3 + 5 = 8 parts, and 3 of them are red, so red is 3/8."),
          c("3/5", false, "This compares red with white only. The whole mixture has 8 parts, so red is 3/8."),
          c("5/8", false, "This is the white share. Red is 3 of the 8 parts, so 3/8."),
          c("5/3", false, "This compares white with red and is more than one whole. Red is 3/8 of the mixture."),
        ]),
      },
      {
        heading: "Equivalent ratios are made by scaling every part",
        paragraphs: [
          "Multiplying every part of a ratio by the same number keeps the comparison. Starting from 3 : 2, multiplying both parts by 4 gives 12 : 8: the batch is bigger but the mix is the same. To simplify a ratio, divide every part by a common factor, such as 18 : 24 dividing by 6 to give 3 : 4. A ratio in its simplest form has no whole number above 1 dividing every part.",
          "Adding or subtracting the same amount from each part does not keep the ratio. From 3 : 2, adding 1 to both parts gives 4 : 3, a different mix; from 6 : 4, subtracting 2 from each gives 4 : 2 = 2 : 1, also different. Only multiplying or dividing every part by the same non-zero number gives an equivalent ratio.",
        ],
        keyTerms: ["equivalent ratio", "simplify", "simplest form"],
        question: "Which ratio is equivalent to 3 : 2?",
        choices: [
          c("12 : 8", true, "Multiplying both 3 and 2 by 4 gives 12 : 8, which is the same 3 to 2 comparison."),
          c("4 : 3", false, "This adds 1 to each part. Adding changes the comparison; 3 : 2 scaled by 4 is 12 : 8."),
          c("9 : 4", false, "This squares each part. Squaring is not scaling by the same factor: 3 : 2 becomes 9 : 6 if multiplied by 3."),
          c("6 : 5", false, "This adds 3 to each part. Only multiplying or dividing every part keeps the ratio equivalent."),
        ],
        why: "Multiplying both parts of 3 : 2 by 4 gives 12 : 8, so the comparison stays the same.",
        rule: "Multiplying or dividing every part of a ratio by the same non-zero number gives an equivalent ratio, but adding or subtracting the same amount changes it.",
        formula: {
          notation: "3 : 2 × 4 = 12 : 8\n18 : 24 ÷ 6 = 3 : 4\n3 : 2 add 1 to each part = 4 : 3   (different mix)\n6 : 4 subtract 2 = 4 : 2 = 2 : 1   (different mix)",
          meaning: "Scaling every part by the same factor keeps the same comparison. Adding or subtracting changes the relative sizes, so the mix changes.",
          example: "18 : 24 simplifies to 3 : 4 by dividing both parts by 6. The simplest form has no common whole-number factor left.",
        },
        quickGo: q("Which is the simplest form of 24 : 36?", [
          c("2 : 3", true, "Divide both parts by their highest common factor, 12: 24 ÷ 12 = 2 and 36 ÷ 12 = 3."),
          c("4 : 6", false, "Both parts still divide by 2, so this is not in simplest form. Dividing by 12 gives 2 : 3."),
          c("3 : 2", false, "This reverses the order of the comparison. 24 : 36 simplifies to 2 : 3."),
          c("12 : 18", false, "Both parts still divide by 6, so this is not in simplest form. Dividing by 12 gives 2 : 3."),
        ]),
      },
      {
        heading: "Sharing a quantity means giving each part its value",
        paragraphs: [
          "To share an amount in a ratio, add the parts to find the total number of parts, divide the amount by that total to value one part, then multiply by each part count. For 3 : 5, the total is 8 parts; sharing £80 gives one part £10, then £30 and £50. Check that the shares add back to £80.",
          "A bar model shows the same reasoning with equal boxes, drawn total boxes and shaded for each share. Convert units before comparing or sharing: 1.5 m : 50 cm becomes 150 cm : 50 cm, giving 150 : 50 = 3 : 1. Leaving metres against centimetres compares unlike units. The method assumes every part has the same unit value.",
        ],
        keyTerms: ["share", "bar model", "unit"],
        question: "Share £80 in the ratio 3 : 5. What are the shares?",
        choices: [
          c("£30 and £50", true, "There are 3 + 5 = 8 parts, so one part is £80 ÷ 8 = £10. The shares are 3 × £10 = £30 and 5 × £10 = £50."),
          c("£50 and £30", false, "This reverses the shares. The 3 parts come first: £30, then 5 parts: £50."),
          c("£3 and £5", false, "These are the part counts, not the money values. One part is £10, giving £30 and £50."),
          c("£15 and £25", false, "These use a part value of £5. The eight parts share £80, so one part is £10."),
        ],
        why: "There are 8 parts altogether, so one part is £80 ÷ 8 = £10, giving 3 parts = £30 and 5 parts = £50.",
        rule: "To share an amount, add the parts, divide the amount by the total number of parts, then multiply by each share.",
        formula: {
          notation: "£80 in 3 : 5\nparts = 3 + 5 = 8\none part = £80 ÷ 8 = £10\nshares = 3 × £10 = £30 and 5 × £10 = £50\ncheck: £30 + £50 = £80\n1.5 m : 50 cm = 150 : 50 = 3 : 1",
          meaning: "The amount is shared equally among the total number of parts. Each share is built from its part count.",
          example: "A bar model with eight equal boxes shows three boxes for £30 and five boxes for £50. Each box is worth £10.",
        },
        quickGo: q("Share 45 in the ratio 4 : 5.", [
          c("20 and 25", true, "There are 4 + 5 = 9 parts, so one part is 45 ÷ 9 = 5. The shares are 4 × 5 = 20 and 5 × 5 = 25."),
          c("25 and 20", false, "This reverses the shares. The 4 parts come first: 20, then the 5 parts: 25."),
          c("4 and 5", false, "These are the part counts, not the shares. One part is worth 5, giving 20 and 25."),
          c("22 and 23", false, "This splits 45 almost equally and ignores the 4 : 5 ratio. One part is 5, giving 20 and 25."),
        ]),
      },
    ],
    summary: [
      "Can you explain a ratio as a comparison of parts and find the whole?",
      "Can you write each part as a fraction of the whole?",
      "Can you simplify a ratio and make an equivalent ratio by scaling?",
      "Can you share an amount in a given ratio and check the shares?",
      "Can you convert units before simplifying a ratio such as 1.5 m : 50 cm?",
    ],
  },

  proportion: {
    hook:
      "One shop sells potatoes at £2.50 a kilogram. Another charges £5 delivery plus £2 a kilogram. Both prices rise with weight, but only one is proportional. Which one, and how can you tell?",
    why:
      "Proportion is the maths of a fixed rate. Direct proportion keeps a quotient constant, while inverse proportion keeps a product constant. Test the invariant before writing any equation.",
    sections: [
      {
        heading: "Direct proportion has a constant quotient",
        paragraphs: [
          "Two amounts are in direct proportion when each is a fixed multiple of the other, written y = kx where k is the constant of proportionality. Divide y by x for any matching pair to get k. At £2.50 a kilogram, every weight gives the quotient 2.50; doubling the weight doubles the cost. The points lie on a straight line through the origin.",
          "A straight line alone does not prove direct proportion. A taxi charges £3 to start plus £2 per kilometre, so C = 2d + 3; at d = 4 the quotient is 11/4 = 2.75, and at d = 9 it is 21/9 ≈ 2.33. The fixed starting fee does not grow with distance, so the quotient changes and the line misses the origin.",
        ],
        keyTerms: ["direct proportion", "constant of proportionality", "origin"],
        question: "The table shows mass 2 kg → £5, 4 kg → £10 and 6 kg → £15. Is cost directly proportional to mass?",
        choices: [
          c("Yes, because every pair gives 2.5 when cost is divided by mass.", true, "5 ÷ 2 = 2.5, 10 ÷ 4 = 2.5 and 15 ÷ 6 = 2.5. The quotient is constant, so the cost is directly proportional."),
          c("No, because the cost rises with the mass.", false, "Direct proportion does rise as the other quantity rises. The test is a constant quotient, and here it is 2.5."),
          c("Yes, because any straight line is proportional.", false, "A straight line with a fixed charge is not proportional. The line must pass through the origin, and constant quotient gives 2.5 here."),
          c("No, because 2, 4 and 6 are not in proportion.", false, "The masses are in the ratio 1 : 2 : 3, and the costs are in the same ratio. The quotient is 2.5 every time."),
        ],
        why: "Divide each cost by its mass: 5/2 = 10/4 = 15/6 = 2.5, so the quotient is constant and the relationship is direct proportion.",
        rule: "Two quantities are directly proportional when their quotient is constant, so y = kx and the graph passes through the origin.",
        formula: {
          notation: "y = kx, k = y ÷ x\n2 kg → £5: k = 5 ÷ 2 = 2.5\n4 kg → £10: k = 10 ÷ 4 = 2.5\n6 kg → £15: k = 15 ÷ 6 = 2.5\ntaxi: £11 ÷ 4 = 2.75, £21 ÷ 9 ≈ 2.33   (not constant)",
          meaning: "A constant quotient is the test for direct proportion. A fixed fee added to a rate changes the quotient, so the relationship is linear but not proportional.",
          example: "At £2.50 a kilogram, 5 kg costs £12.50 and 8 kg costs £20. Both quotients are 2.50, and the graph is a straight line through (0, 0).",
        },
        quickGo: q("Five kilograms of apples cost £16 and eight kilograms cost £25.60. Does this show direct proportion, and what is k?", [
          c("Yes, k = £3.20 per kg.", true, "16 ÷ 5 = 3.20 and 25.60 ÷ 8 = 3.20. The quotient is constant, so cost is directly proportional to mass with k = 3.20."),
          c("No, because the total price changes with weight.", false, "Direct proportion allows the total to change. The test is whether the quotient stays constant, and both divide to 3.20."),
          c("Yes, k = £16 per kg.", false, "£16 is the total cost for 5 kg. The constant is the cost of 1 kg: 16 ÷ 5 = £3.20."),
          c("No, because the quotient changes.", false, "16 ÷ 5 = 3.20 and 25.60 ÷ 8 = 3.20, so the quotient is the same."),
        ]),
      },
      {
        heading: "Find the constant, then use it",
        paragraphs: [
          "The constant is the value for one unit. If 3 pens cost £1.20, divide 1.20 by 3 to get £0.40 per pen, so k = 0.4 and C = 0.4n. Then 7 pens cost 7 × 0.40 = £2.80 and 12 pens cost 12 × 0.40 = £4.80. A recipe works the same way: 400 g of flour serving five people is 80 g per person, so seven people need 560 g.",
          "In a table, divide each output by its matching input and record the quotient next to the row. When every quotient matches, the pairs are directly proportional and that shared value is the constant. Keep the unit with the constant and check the new pair by dividing again. A steady unit rate, such as miles per hour, is a constant quotient too.",
        ],
        keyTerms: ["constant", "unit rate", "quotient"],
        question: "Three pens cost £1.20. What is the cost of seven pens at the same rate?",
        choices: [
          c("£2.80", true, "One pen costs £1.20 ÷ 3 = £0.40, so seven pens cost 7 × £0.40 = £2.80."),
          c("£1.20", false, "This is the price of three pens, not seven. One pen costs £0.40, so seven cost £2.80."),
          c("£8.40", false, "This multiplies £1.20 by 7, treating £1.20 as the cost of one pen. The unit price is £0.40."),
          c("£1.60", false, "£1.60 is the cost of four pens at £0.40 each. Seven pens cost £2.80."),
        ],
        why: "Find one pen's price: £1.20 ÷ 3 = £0.40. Then multiply by 7 to get £2.80.",
        rule: "Find the constant by dividing one quantity by its matching quantity, then multiply the new amount by that constant.",
        formula: {
          notation: "3 pens cost £1.20\none pen = £1.20 ÷ 3 = £0.40\nC = 0.4n\n7 pens: 7 × 0.40 = £2.80\n12 pens: 12 × 0.40 = £4.80",
          meaning: "Dividing by the count gives the value for one unit, which is the constant. Multiplying by a new count applies the same rate.",
          example: "If 400 g of flour serves 5 people, one person needs 80 g. Seven people need 7 × 80 = 560 g, which works even when the new number is not a simple double.",
        },
        quickGo: q("Four pens cost £6. At the same rate, how much do ten pens cost?", [
          c("£15", true, "One pen costs £6 ÷ 4 = £1.50, so ten pens cost 10 × £1.50 = £15."),
          c("£12", false, "£12 is the cost of eight pens at £1.50 each. Ten pens cost £15."),
          c("£10", false, "This assumes £1 per pen. The unit rate is £6 ÷ 4 = £1.50, giving £15 for ten pens."),
          c("£24", false, "This multiplies £6 by 4 instead of scaling to ten pens. Ten pens cost £15."),
        ]),
      },
      {
        heading: "Inverse proportion has a constant product",
        paragraphs: [
          "Two amounts are inversely proportional when their product stays fixed, so xy = k and y = k/x. Four workers taking 6 days use 4 × 6 = 24 worker-days; three workers take 24 ÷ 3 = 8 days. Doubling the workers halves the time when the total job is fixed. Six machines taking 10 minutes use 60 machine-minutes, so twelve machines take 5 minutes.",
          "A graph that slopes down does not prove inverse proportion. A bath holds 100 litres and drains at 2 litres a minute, leaving 100 − 2t litres. At t = 5 the product is 5 × 90 = 450, and at t = 10 it is 10 × 80 = 800; the products differ, so it is not inverse proportion. Multiply the pair to test the constant product, and check that the rate stays constant over the range.",
        ],
        keyTerms: ["inverse proportion", "constant product", "worker-days"],
        question: "Four workers take 6 days to finish a job. How long do three workers take at the same rate?",
        choices: [
          c("8 days", true, "The fixed work is 4 × 6 = 24 worker-days. Three workers take 24 ÷ 3 = 8 days."),
          c("4.5 days", false, "This scales 6 days down by 3/4 as direct proportion. Fewer workers take longer, so the answer is 8 days."),
          c("7 days", false, "This adds one day for one fewer worker. The fixed work is 24 worker-days, so three workers need 8 days."),
          c("24 days", false, "24 is the total worker-days, not the number of days for three workers. Divide by 3 to get 8 days."),
        ],
        why: "The job is 4 × 6 = 24 worker-days, so three workers need 24 ÷ 3 = 8 days.",
        rule: "Two quantities are inversely proportional when their product is constant, so y = k/x and increasing one decreases the other when the total stays fixed.",
        formula: {
          notation: "xy = k, y = k/x\n4 workers × 6 days = 24 worker-days\n3 workers: 24 ÷ 3 = 8 days\ncheck: 3 × 8 = 24\n8 machines × 3 hours = 24 machine-hours\n6 machines: 24 ÷ 6 = 4 hours",
          meaning: "The total work is the constant product. Dividing it by the new number of workers or machines gives the new time.",
          example: "A bath that drains at a steady rate has falling volume, but the product time × volume changes: 5 × 90 = 450 and 10 × 80 = 800. Falling alone is not inverse proportion.",
        },
        quickGo: q("Five machines take 12 hours to finish a job. How long do six machines take at the same rate?", [
          c("10 hours", true, "The fixed work is 5 × 12 = 60 machine-hours. Six machines take 60 ÷ 6 = 10 hours."),
          c("14.4 hours", false, "This uses direct proportion, 12 × 6/5 = 14.4. More machines finish sooner, so the product 60 is fixed and the time is 10 hours."),
          c("13 hours", false, "More machines reduce the time, not increase it. 60 machine-hours ÷ 6 = 10 hours."),
          c("2 hours", false, "This divides 12 by 6 directly instead of using the fixed 60 machine-hours. 60 ÷ 6 = 10 hours."),
        ]),
      },
    ],
    summary: [
      "Can you test direct proportion by checking a constant quotient and the origin?",
      "Can you find the constant of proportionality and use it to scale a quantity?",
      "Can you recognise inverse proportion from a constant product and use y = k/x?",
      "Can you distinguish proportional relationships from lines that merely rise or fall?",
    ],
  },

  sequences: {
    hook:
      "A theatre has 20 seats in row one, 23 in row two, 26 in row three and 29 in row four. How many seats are in row 30 without adding row by row?",
    why:
      "A sequence is an ordered list of terms. A term-to-term rule tells you what comes next, while a position-to-term rule gives any term directly from its position number.",
    sections: [
      {
        heading: "A sequence is ordered, and a rule explains the order",
        paragraphs: [
          "A sequence is a list of numbers in a fixed order, and each number is a term. The order matters: 2, 5, 8 is different from 8, 5, 2. A term-to-term rule says how to get from one term to the next.",
          "In 4, 7, 10, 13 the rule is add 3, so the next terms are 16 and 19; this is an arithmetic sequence with a common difference. In 3, 6, 12, 24 the rule is multiply by 2, so the next terms are 48 and 96; this is a geometric sequence with a common ratio. In 1, 4, 9, 16 the differences are 3, 5 and 7, so neither rule fits.",
        ],
        keyTerms: ["term", "common difference", "common ratio"],
        question: "What is the next term in 4, 7, 10, 13?",
        choices: [
          c("16", true, "Each term adds 3, so 13 + 3 = 16."),
          c("17", false, "This adds 4, not 3. The common difference is 7 − 4 = 3, giving 16."),
          c("19", false, "This adds 6 to 13. Each step adds 3, so the next term is 16."),
          c("15", false, "This adds 2 to 13. The terms go up by 3 each time, giving 16."),
        ],
        why: "Subtract consecutive terms to see the rule is add 3, so the next term after 13 is 16.",
        rule: "A sequence is an ordered list of terms, described by a term-to-term rule that gives the next term or a position-to-term rule that gives any term.",
        formula: {
          notation: "4, 7, 10, 13: +3 → next 16, 19   (arithmetic)\n3, 6, 12, 24: ×2 → next 48, 96   (geometric)\n1, 4, 9, 16: differences 3, 5, 7   (neither)",
          meaning: "An arithmetic sequence has a constant difference between terms. A geometric sequence has a constant ratio between terms.",
          example: "In 4, 7, 10, 13 the difference is always 3, so adding 3 twice gives 16 and 19. In 3, 6, 12, 24 dividing each term by the one before gives 2 every time.",
        },
        quickGo: q("What is the next term in 2, 6, 18, 54?", [
          c("162", true, "Each term is multiplied by 3: 54 × 3 = 162."),
          c("58", false, "This adds 4 to 54. The sequence multiplies by 3 each time, giving 162."),
          c("108", false, "This doubles 54. The common ratio is 18 ÷ 6 = 3, so 54 × 3 = 162."),
          c("62", false, "This adds 8. The terms do not add a constant amount; they multiply by 3, giving 162."),
        ]),
      },
      {
        heading: "The nth term turns a position into a term",
        paragraphs: [
          "The position of a term is its term number: the first term sits at position 1, the second at position 2, and the general position is n. A position-to-term rule, or nth term, gives the term directly from n.",
          "For 5, 9, 13, 17 the common difference is 4, so the rule starts with 4n. At n = 1, 4n gives 4 but the first term is 5, so add 1: the nth term is 4n + 1. The coefficient of n is the common difference because each step in position adds one more copy of that difference; the constant adjusts the first term.",
        ],
        keyTerms: ["position", "nth term", "coefficient"],
        question: "Find the nth term of 5, 9, 13, 17.",
        choices: [
          c("4n + 1", true, "The difference is 4, so start with 4n. At n = 1 that gives 4, so add 1 to reach 5; check n = 2 gives 9."),
          c("4n", false, "This gives 4, 8, 12, 16, one less than each term. Add 1 to match the first term 5."),
          c("4n − 1", false, "This gives 3 at n = 1, not 5. The adjustment must add 1, giving 4n + 1."),
          c("n + 4", false, "At n = 1 this gives 5, but at n = 2 it gives 6 instead of 9. The step must be 4, not 1."),
        ],
        why: "The common difference 4 gives 4n, and adding 1 matches the first term: 4(1) + 1 = 5.",
        rule: "For an arithmetic sequence, the coefficient of n in the nth term is the common difference, and the constant adjusts it to match the first term.",
        formula: {
          notation: "5, 9, 13, 17: difference = 4 → start 4n\nn = 1: 4(1) = 4, need 5, so +1\nnth term = 4n + 1\ncheck n = 4: 4(4) + 1 = 17",
          meaning: "The coefficient of n gives the amount added at each position. The constant shifts the whole sequence so the first term is correct.",
          example: "For the sequence 5, 9, 13, 17, the fourth position gives 4 × 4 + 1 = 17, matching the fourth term and confirming the rule.",
        },
        quickGo: q("Find the nth term of 6, 10, 14, 18.", [
          c("4n + 2", true, "The difference is 4, so start with 4n. At n = 1, 4n gives 4, so add 2 to get 6."),
          c("4n", false, "This gives 4, 8, 12, 16, which is two less than each term. The rule is 4n + 2."),
          c("4n − 2", false, "This gives 2 at n = 1, not 6. Add 2 instead to get 4n + 2."),
          c("4n + 6", false, "At n = 1 this gives 10, not 6. The adjustment needed is +2, giving 4n + 2."),
        ]),
      },
      {
        heading: "Not every sequence is arithmetic",
        paragraphs: [
          "A geometric sequence multiplies by a fixed ratio. In 3, 6, 12, 24 the ratio is 2, so the nth term is 3 × 2ⁿ⁻¹. The exponent is n − 1 because the first term has not been doubled yet; checking n = 4 gives 3 × 2³ = 24.",
          "A quadratic sequence has a constant second difference. For 1, 4, 9, 16 the first differences are 3, 5, 7, and the second differences are 2, 2, so the rule contains an n² term. Inspect the differences and ratios first: a constant first difference means arithmetic, a constant second difference means quadratic, and a constant ratio means geometric.",
        ],
        keyTerms: ["geometric sequence", "quadratic sequence", "second difference"],
        question: "The sequence 3, 6, 12, 24 is which kind?",
        choices: [
          c("Geometric with ratio 2.", true, "Each term is multiplied by 2: 6 ÷ 3 = 12 ÷ 6 = 24 ÷ 12 = 2, so the ratio is constant."),
          c("Arithmetic with difference 3.", false, "The differences are 3, 6 and 12, not constant. The constant factor is the ratio 2."),
          c("Quadratic with second difference 2.", false, "The first differences are 3, 6 and 12, which are not constant, and the second differences 3 and 6 are not constant either. The sequence multiplies by 2."),
          c("Neither arithmetic nor geometric.", false, "The sequence has a constant ratio of 2, so it is geometric."),
        ],
        why: "Divide each term by the one before: 6/3 = 12/6 = 24/12 = 2, so the sequence is geometric with ratio 2.",
        rule: "An arithmetic sequence has a constant first difference, a geometric sequence has a constant ratio, and a quadratic sequence has a constant second difference.",
        formula: {
          notation: "3, 6, 12, 24: ratio 2 → nth term 3 × 2ⁿ⁻¹\ncheck n = 4: 3 × 2³ = 24\n1, 4, 9, 16: first differences 3, 5, 7; second differences 2, 2 → n²",
          meaning: "A geometric rule uses a power of the common ratio. A quadratic sequence is spotted by the constant second difference rather than a constant first difference.",
          example: "For the square numbers 1, 4, 9, 16, the first differences grow by 2 each time. That constant second difference of 2 is the signature of an n² term.",
        },
        quickGo: q("What is the common ratio of the geometric sequence 2, 6, 18, 54?", [
          c("3", true, "Divide each term by the previous one: 6 ÷ 2 = 3, 18 ÷ 6 = 3 and 54 ÷ 18 = 3."),
          c("4", false, "4 is the first difference, 6 − 2. A geometric ratio is found by dividing, and 6 ÷ 2 = 3."),
          c("2", false, "2 is the first term, not the ratio. Each term is 3 times the one before."),
          c("9", false, "18 ÷ 2 = 9 does not compare consecutive terms. Consecutive terms divide to 3."),
        ]),
      },
    ],
    summary: [
      "Can you describe a sequence by a term-to-term rule and find the next terms?",
      "Can you find the nth term of an arithmetic sequence and explain the coefficient of n?",
      "Can you use an nth term to find a distant term and check it against the sequence?",
      "Can you recognise a geometric sequence from a constant ratio and write its nth term?",
      "Can you spot a quadratic sequence from a constant second difference?",
    ],
  },

  "standard-form": {
    hook:
      "The Sun is about 150,000,000 km from Earth. A human hair is about 0.00007 m wide. How can you write both with a short coefficient and a power of ten?",
    why:
      "Science uses sizes that differ by many powers of ten, where one missing zero changes the answer by a factor of ten. Standard form keeps the digits in a coefficient and records the scale as a power of ten.",
    sections: [
      {
        heading: "The coefficient holds the digits; the power holds the scale",
        paragraphs: [
          "A number is in standard form when it is written as A × 10ⁿ, where A is at least 1 and less than 10 and n is a whole number. The coefficient A carries the digits and 10ⁿ carries the size. The digits of 3,600,000 are 3 and 6, so A is 3.6; the point moves six places left, giving 3.6 × 10⁶. The exponent is positive because the number is bigger than 3.6.",
          "A number smaller than one moves the point the other way. In 0.00042 the first non-zero digit is 4, and the point moves four places right to give 4.2, so the number is 4.2 × 10⁻⁴. A negative exponent records division by tens; it does not make the value negative. The range 1 ≤ A < 10 makes the form unique, and zero is the exception, written as 0.",
        ],
        keyTerms: ["standard form", "coefficient", "exponent"],
        question: "Which number is written in standard form?",
        choices: [
          c("3.6 × 10⁶", true, "The coefficient 3.6 lies between 1 and 10 and the exponent 6 is a whole number, so this is standard form."),
          c("36 × 10⁵", false, "36 is not less than 10. Dividing the coefficient by 10 and adding 1 to the exponent gives 3.6 × 10⁶."),
          c("0.36 × 10⁷", false, "0.36 is less than 1. Multiplying it by 10 and reducing the exponent by 1 gives 3.6 × 10⁶."),
          c("10 × 10⁶", false, "10 is not less than 10. The coefficient must satisfy 1 ≤ A < 10, so write 1 × 10⁷."),
        ],
        why: "Standard form needs a coefficient from 1 up to but not including 10, so only 3.6 × 10⁶ qualifies.",
        rule: "A number is in standard form when it is written as A × 10ⁿ with 1 ≤ A < 10 and n a whole number.",
        formula: {
          notation: "3,600,000 = 3.6 × 10⁶\n0.00042 = 4.2 × 10⁻⁴\nrange: 1 ≤ A < 10\n−4.2 × 10⁴ is negative, while 4.2 × 10⁻⁴ is positive",
          meaning: "The coefficient keeps the digits between 1 and 10. A positive exponent makes the number larger; a negative exponent makes it smaller than the coefficient.",
          example: "Moving the point left from 3,600,000 to 3.6 takes six places, so the exponent is +6. Moving it right from 0.00042 to 4.2 takes four places, so the exponent is −4.",
        },
        quickGo: q("Write 0.00063 in standard form.", [
          c("6.3 × 10⁻⁴", true, "Put the point after the first non-zero digit, 6, giving 6.3. It moves four places right, so the exponent is −4."),
          c("6.3 × 10⁻³", false, "The point moves four places from 0.00063 to 6.3, not three. The exponent is −4."),
          c("63 × 10⁻⁵", false, "63 is not less than 10, so this is not standard form. It equals 6.3 × 10⁻⁴."),
          c("6.3 × 10⁴", false, "The original number is smaller than 1, so the exponent must be negative: 6.3 × 10⁻⁴."),
        ]),
      },
      {
        heading: "Converting back is placing digits, not counting zeros",
        paragraphs: [
          "To convert 5.08 × 10³ to an ordinary number, move the decimal point three places right: 5.08, 50.8, 508, then 5,080. The digits 5, 0 and 8 keep their order; only the point moves. The coefficient may hold a zero, so place the digits rather than counting zeros.",
          "A negative exponent moves the point left: 2.7 × 10⁻² becomes 0.027 after two places left. The zero before the point marks place value, not a significant digit. Check the size against the exponent: a positive exponent gives a number at least as large as the coefficient, while a negative exponent gives a number smaller than one.",
        ],
        keyTerms: ["decimal point", "ordinary number", "place value"],
        question: "Write 5.08 × 10³ as an ordinary number.",
        choices: [
          c("5,080", true, "Move the decimal point three places right: 5.08 → 50.8 → 508 → 5,080."),
          c("5,008", false, "This treats the zero in 5.08 as a place to shift. Moving three places gives 5,080."),
          c("508", false, "This moves the point only two places. Three places right from 5.08 gives 5,080."),
          c("50,800", false, "This moves the point four places. The exponent is 3, so the answer is 5,080."),
        ],
        why: "The exponent 3 moves the point three places right, turning 5.08 into 5,080.",
        rule: "To convert from standard form, move the decimal point the number of places given by the exponent: right for positive and left for negative.",
        formula: {
          notation: "5.08 × 10³: move 3 right → 5,080\n2.7 × 10⁻²: move 2 left → 0.027\n4.07 × 10³: move 3 right → 4,070",
          meaning: "The exponent tells how many places to move the point, and its sign tells which direction. Keep the coefficient's digits in order as you move it.",
          example: "In 5.08 × 10³ the zero sits between the 5 and the 8, so the answer is 5,080, not 5,008. The check is moving the point back three places to recover 5.08.",
        },
        quickGo: q("Write 3.4 × 10⁻³ as an ordinary number.", [
          c("0.0034", true, "Move the decimal point three places left from 3.4: 0.34, 0.034, 0.0034."),
          c("0.034", false, "This moves the point two places left. The exponent is −3, so move three places to 0.0034."),
          c("3,400", false, "This moves the point the wrong way. A negative exponent makes the number smaller than 1, giving 0.0034."),
          c("0.00034", false, "This moves the point four places left. The exponent is −3, giving 0.0034."),
        ]),
      },
      {
        heading: "Multiplying and dividing separates the digits from the powers",
        paragraphs: [
          "For multiplication in standard form, rearrange the parts: (3 × 10⁵) × (4 × 10⁻²) = (3 × 4) × (10⁵ × 10⁻²) = 12 × 10³. The coefficient 12 is not below 10, so write 12 = 1.2 × 10¹ and add the power to get 1.2 × 10⁴. The index laws combine the powers of ten while the coefficients multiply.",
          "For division, divide the coefficients and subtract the indices: (6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴. If the coefficient lands below 1, move a factor of ten: (2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³. For addition or subtraction, rewrite both numbers with the same power of ten first: 4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵.",
        ],
        keyTerms: ["index laws", "power of ten", "standard form"],
        question: "Work out (3 × 10⁵) × (4 × 10⁻²) in standard form.",
        choices: [
          c("1.2 × 10⁴", true, "Multiply coefficients: 3 × 4 = 12. Add indices: 5 + (−2) = 3, giving 12 × 10³ = 1.2 × 10⁴."),
          c("12 × 10³", false, "This is equal in value but not in standard form, because 12 is not less than 10. It becomes 1.2 × 10⁴."),
          c("1.2 × 10³", false, "Adjusting 12 to 1.2 removes a factor of ten from the coefficient, so the exponent must rise to 10⁴."),
          c("1.2 × 10⁷", false, "The index 5 + (−2) is 3, not 7. Adding 5 and 2 ignores the negative sign on −2."),
        ],
        why: "Multiply 3 and 4 to get 12, add the indices to get 10³, then write 12 × 10³ as 1.2 × 10⁴.",
        rule: "To multiply or divide numbers in standard form, combine the coefficients and apply the index laws to the powers of ten, then adjust the coefficient back into the range 1 to 10.",
        formula: {
          notation: "(3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴\n(6 × 10⁷) ÷ (3 × 10³) = 2 × 10⁴\n(2 × 10³) ÷ (8 × 10⁵) = 0.25 × 10⁻² = 2.5 × 10⁻³\n4.2 × 10⁵ + 3.5 × 10⁴ = 4.2 × 10⁵ + 0.35 × 10⁵ = 4.55 × 10⁵",
          meaning: "Coefficients multiply or divide as ordinary numbers. The powers of ten follow the index laws, and the coefficient is adjusted if it leaves the range 1 to 10.",
          example: "Dividing 2 by 8 gives 0.25, which is below 1. Writing 0.25 as 2.5 × 10⁻¹ adds one to the exponent, giving 2.5 × 10⁻³.",
        },
        quickGo: q("Work out (8 × 10⁶) ÷ (2 × 10²) in standard form.", [
          c("4 × 10⁴", true, "Divide coefficients: 8 ÷ 2 = 4. Subtract indices: 6 − 2 = 4, so the answer is 4 × 10⁴."),
          c("4 × 10⁸", false, "This adds the indices instead of subtracting them. Division subtracts: 6 − 2 = 4."),
          c("4 × 10³", false, "Subtracting the indices gives 6 − 2 = 4, not 3. The answer is 4 × 10⁴."),
          c("16 × 10⁴", false, "This multiplies 8 by 2 instead of dividing. The coefficient is 8 ÷ 2 = 4."),
        ]),
      },
      {
        heading: "The exponent is an order-of-magnitude label",
        paragraphs: [
          "Compare exponents before coefficients. 3.4 × 10⁴ is ten times 3.4 × 10³ because its exponent is one larger. 9 × 10³ is smaller than 1.1 × 10⁴ even though 9 is larger than 1.1, because the exponent multiplies by another ten. When the exponents match, the coefficients decide.",
          "One step in the exponent is a factor of ten, and three steps are a factor of a thousand, so an order of magnitude is an approximate comparison of scale. Standard form also makes significant figures visible: writing 150,000,000 km suggests every zero was measured, while 1.5 × 10⁸ km states two significant figures and a scale.",
        ],
        keyTerms: ["order of magnitude", "exponent", "significant figures"],
        question: "Which number is larger: 9 × 10³ or 1.1 × 10⁴?",
        choices: [
          c("1.1 × 10⁴, because its exponent is larger.", true, "9 × 10³ = 9,000 and 1.1 × 10⁴ = 11,000. The larger exponent outweighs the smaller coefficient."),
          c("9 × 10³, because 9 is greater than 1.1.", false, "The coefficients cannot be compared directly when the exponents differ. 9 × 10³ is 9,000, while 1.1 × 10⁴ is 11,000."),
          c("They are equal.", false, "9 × 10³ is 9,000 and 1.1 × 10⁴ is 11,000, so they are not equal."),
          c("9 × 10³, because 10³ has three zeros.", false, "1.1 × 10⁴ has the larger power of ten, 10,000, so it is the larger number."),
        ],
        why: "The exponent decides first: 10⁴ is ten times 10³, so 1.1 × 10⁴ = 11,000 is larger than 9 × 10³ = 9,000.",
        rule: "Compare numbers in standard form by their exponents first, because one step in the exponent is a factor of ten; only equal exponents need the coefficients compared.",
        formula: {
          notation: "9 × 10³ = 9,000\n1.1 × 10⁴ = 11,000\nso 1.1 × 10⁴ > 9 × 10³\nexponent one larger = ×10\n3.4 × 10⁴ = 34,000; 3.4 × 10³ = 3,400",
          meaning: "A larger exponent always makes the number larger, whatever the coefficients, because each exponent step multiplies by ten. Equal exponents are compared by their coefficients.",
          example: "A jump from 10² to 10³ is a factor of ten, just like 10⁰ to 10¹. That is why one exponent step in standard form dwarfs a small coefficient change.",
        },
        quickGo: q("Which is larger: 4.8 × 10⁵ or 8.1 × 10⁴?", [
          c("4.8 × 10⁵, because its exponent is larger.", true, "Compare exponents first: 10⁵ is ten times 10⁴, so 4.8 × 10⁵ = 480,000 is larger than 8.1 × 10⁴ = 81,000."),
          c("8.1 × 10⁴, because 8.1 is greater than 4.8.", false, "When the exponents differ, the exponent decides first. 8.1 × 10⁴ is 81,000, while 4.8 × 10⁵ is 480,000."),
          c("They are equal.", false, "480,000 and 81,000 are not equal. The larger exponent gives the larger number."),
          c("8.1 × 10⁴, because 10⁴ is a bigger power than 10⁵.", false, "10⁵ is larger than 10⁴, not smaller. The larger exponent belongs to 4.8 × 10⁵."),
        ]),
      },
    ],
    summary: [
      "Can you write large and small numbers in standard form and explain the sign of the exponent?",
      "Can you convert a number from standard form back to ordinary form without losing zeros?",
      "Can you multiply and divide numbers in standard form and adjust the coefficient?",
      "Can you add or subtract numbers in standard form by matching powers of ten?",
      "Can you compare numbers in standard form by exponent and explain orders of magnitude?",
    ],
  },

  "algebra-expand": {
    hook:
      "A garden is x + 3 metres long and x + 2 metres wide. The marks split it into four rectangles. What four areas make up the total area?",
    why:
      "Expanding brackets follows from the area model: every part of one bracket multiplies every part of the other. Factorising reverses that process and becomes a search for two numbers with a fixed product and sum.",
    sections: [
      {
        heading: "A bracket is one quantity. Every part gets multiplied.",
        paragraphs: [
          "An expression such as 4(2x − 5) means four copies of the whole bracket. The bracket holds two terms, so to expand it you multiply each part by 4: 4 × 2x = 8x and 4 × −5 = −20, giving 8x − 20. Writing 8x − 5 lets the 4 reach only the first term and changes the value.",
          "The distributive law is the formal name for this rule, and the area model is the reason it holds. The minus sign belongs to its term: −5 is multiplied along with its sign. A substitution checks the expansion: at x = 3, 4(2x − 5) = 4 × 1 = 4, and 8x − 20 = 24 − 20 = 4, while 8x − 5 gives 19.",
        ],
        keyTerms: ["distributive law", "expand", "term"],
        question: "Expand 4(2x − 5).",
        choices: [
          c("8x − 20", true, "Multiply both terms by 4: 4 × 2x = 8x and 4 × (−5) = −20."),
          c("8x − 5", false, "The 4 multiplied only 2x. It must also multiply −5, giving −20 and the expansion 8x − 20."),
          c("8x + 20", false, "The sign of −5 stays negative when multiplied by 4. The constant is −20."),
          c("2x − 20", false, "The 4 must multiply 2x as well as −5. Four copies of 2x give 8x."),
        ],
        why: "Multiply every term inside by 4: 4 × 2x = 8x and 4 × (−5) = −20.",
        rule: "A multiplier outside a bracket multiplies every term inside it.",
        formula: {
          notation: "4(2x − 5) = 4(2x) + 4(−5) = 8x − 20\ncheck x = 3: 4(2×3 − 5) = 4 × 1 = 4\n8×3 − 20 = 4",
          meaning: "The multiplier outside reaches each term inside, including its sign. A substitution should give the same value for the original and expanded forms.",
          example: "At x = 3 the bracket is 4(6 − 5) = 4, and the expansion is 24 − 20 = 4. The wrong expansion 8x − 5 gives 19, so substitution exposes it.",
        },
        quickGo: q("Expand 3(2x + 7).", [
          c("6x + 21", true, "Multiply both terms by 3: 3 × 2x = 6x and 3 × 7 = 21."),
          c("6x + 7", false, "The 3 multiplied only 2x. It must also multiply 7, giving 21 and the expansion 6x + 21."),
          c("6x + 10", false, "3 × 7 = 21, not 10. The expansion is 6x + 21."),
          c("2x + 21", false, "The 3 must multiply 2x as well as 7. Three copies of 2x give 6x."),
        ]),
      },
      {
        heading: "Two brackets make four products. Two are cross pieces.",
        paragraphs: [
          "(x + 3)(x + 2) is the area of a rectangle with each side split into two parts. The four small rectangles have areas x², 2x, 3x and 6: the first comes from x × x, the next two are cross terms, and the last is 3 × 2. Collecting like terms gives 2x + 3x = 5x, so the expansion is x² + 5x + 6. The middle coefficient 5 is the sum of 3 and 2, while the constant 6 is their product.",
          "A sign belongs to the term after it. For (x − 3)(x + 2), the four products are x², +2x, −3x and −6. The cross terms add to −x, giving x² − x − 6; the minus before 3 does not vanish when the term meets x.",
        ],
        keyTerms: ["cross term", "coefficient", "like terms"],
        question: "Expand (x + 3)(x + 2).",
        choices: [
          c("x² + 5x + 6", true, "The four products are x², 2x, 3x and 6. Collecting like terms gives x² + 5x + 6."),
          c("x² + 6", false, "This keeps only x² and 3 × 2 and drops the cross terms 2x and 3x. The missing part is 5x."),
          c("x² + 6x + 6", false, "The cross terms are 2x and 3x, which add to 5x, not 6x."),
          c("x² + 5x + 5", false, "The constant is the product 3 × 2 = 6, not 5. The middle coefficient is the sum, 5."),
        ],
        why: "Write all four products x², 2x, 3x and 6, then collect 2x + 3x to get x² + 5x + 6.",
        rule: "Expanding two brackets makes four products: the middle coefficient is the sum of the two constant terms, and the constant term is their product.",
        formula: {
          notation: "(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6\n(x − 3)(x + 2) = x² + 2x − 3x − 6 = x² − x − 6\ncheck x = 10: (13)(12) = 156 = 100 + 50 + 6",
          meaning: "Each term of the first bracket multiplies each term of the second, giving four products. Like terms are then collected.",
          example: "At x = 10 the brackets give 13 × 12 = 156, and x² + 5x + 6 gives 100 + 50 + 6 = 156. The two cross terms supply the missing 50.",
        },
        quickGo: q("Expand (x + 6)(x − 2).", [
          c("x² + 4x − 12", true, "The four products are x², −2x, 6x and −12. The cross terms give 4x, so the expansion is x² + 4x − 12."),
          c("x² + 8x − 12", false, "The cross terms are −2x and +6x, which add to +4x, not +8x."),
          c("x² + 4x + 12", false, "The constant is +6 × (−2) = −12, not +12."),
          c("x² − 4x − 12", false, "−2x + 6x = +4x, not −4x. The middle term is positive."),
        ]),
      },
      {
        heading: "Factorising reads the same rectangle from its area",
        paragraphs: [
          "To factorise x² + 5x + 6, ask which two numbers made the constant and the middle coefficient. The constant 6 is their product and the middle coefficient 5 is their sum. The pair 2 and 3 fits both, so x² + 5x + 6 = (x + 2)(x + 3). The order of the brackets does not matter, but both conditions must hold.",
          "A pair that meets only one condition is not a factorisation: 1 and 6 multiply to 6 but add to 7, so (x + 1)(x + 6) expands to x² + 7x + 6. Signs narrow the search. A positive constant means the numbers share a sign; a negative constant means opposite signs, and the middle coefficient says which is larger in size. For x² − x − 6, the negative number is larger, so the pair is −3 and +2, giving (x − 3)(x + 2).",
        ],
        keyTerms: ["factorise", "product", "sum"],
        question: "Factorise x² + 9x + 20.",
        choices: [
          c("(x + 4)(x + 5)", true, "4 × 5 = 20 and 4 + 5 = 9, so the factors are (x + 4)(x + 5)."),
          c("(x + 2)(x + 10)", false, "2 × 10 = 20, but 2 + 10 = 12, not 9. The middle coefficient is wrong."),
          c("(x + 1)(x + 20)", false, "1 × 20 = 20, but 1 + 20 = 21, not 9. This expands to x² + 21x + 20."),
          c("(x + 4)(x − 5)", false, "The product of 4 and −5 is −20, not +20. Both signs must be positive."),
        ],
        why: "Find two numbers with product 20 and sum 9: 4 and 5. So the factors are (x + 4)(x + 5).",
        rule: "To factorise x² + bx + c, find two numbers that multiply to c and add to b.",
        formula: {
          notation: "x² + 9x + 20\ntry 4 and 5: 4 × 5 = 20, 4 + 5 = 9\n= (x + 4)(x + 5)\ncheck: x² + 5x + 4x + 20 = x² + 9x + 20\nx² − x − 6: −3 × 2 = −6, −3 + 2 = −1 → (x − 3)(x + 2)",
          meaning: "The constant gives the product and the middle coefficient gives the sum of the two bracket numbers. Expanding the candidate checks both at once.",
          example: "For x² + 7x + 12, the pair 3 and 4 multiplies to 12 and adds to 7, giving (x + 3)(x + 4). The pair 2 and 6 fails the sum test because 2 + 6 = 8.",
        },
        quickGo: q("Factorise x² − 2x − 15.", [
          c("(x − 5)(x + 3)", true, "−5 × 3 = −15 and −5 + 3 = −2, so both the product and the sum match."),
          c("(x + 5)(x − 3)", false, "5 × (−3) = −15, but 5 + (−3) = +2, not −2. Reverse the signs."),
          c("(x − 3)(x − 5)", false, "(−3) × (−5) = +15, not −15. The constant needs opposite signs."),
          c("(x − 15)(x + 1)", false, "−15 × 1 = −15, but −15 + 1 = −14, not −2. The numbers must be 5 and 3."),
        ]),
      },
      {
        heading: "When the cross pieces cancel, the middle term goes",
        paragraphs: [
          "To factorise a difference of two squares such as (x + 5)(x − 5), notice the cross terms +5x and −5x cancel, leaving x² − 25. One squared quantity is subtracted from another squared quantity. The pattern is not an exception to expanding; it is what happens whenever the two brackets differ only in one sign.",
          "The pattern still works when the squared terms carry coefficients: 9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4). The square root of the first term gives the x-part of each bracket and the square root of the second gives the number. Writing (3x + 4)(3x + 4) squares the bracket and leaves a middle term, so expanding back is the check.",
        ],
        keyTerms: ["difference of two squares", "cross term", "factorise"],
        question: "Factorise x² − 25.",
        choices: [
          c("(x + 5)(x − 5)", true, "The cross terms +5x and −5x cancel, leaving x² − 25."),
          c("(x − 5)(x − 5)", false, "This expands to x² − 10x + 25, leaving a middle term and a positive constant."),
          c("(x + 5)(x + 5)", false, "This expands to x² + 10x + 25, not x² − 25."),
          c("(x − 25)(x + 1)", false, "This expands to x² − 24x − 25. The square roots of x² and 25 are x and 5."),
        ],
        why: "The factors must have opposite signs so the cross terms cancel: (x + 5)(x − 5) = x² − 25.",
        rule: "A difference of two squares a² − b² factorises as (a + b)(a − b) because the cross terms cancel.",
        formula: {
          notation: "(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25\n9x² − 16 = (3x)² − 4² = (3x + 4)(3x − 4)\ncheck: (3x + 4)(3x − 4) = 9x² − 12x + 12x − 16",
          meaning: "The two brackets are identical except for one sign, so the cross terms are equal and opposite and cancel. Only the difference of the squares remains.",
          example: "To factorise 16x² − 25, take the square roots 4x and 5 and use opposite signs: (4x + 5)(4x − 5). Expanding confirms the middle terms cancel.",
        },
        quickGo: q("Factorise 16x² − 25.", [
          c("(4x + 5)(4x − 5)", true, "16x² = (4x)² and 25 = 5², so the difference of two squares is (4x + 5)(4x − 5)."),
          c("(4x − 5)(4x − 5)", false, "This expands to 16x² − 40x + 25, leaving a middle term. The signs must be opposite."),
          c("(4x + 5)(4x + 5)", false, "This expands to 16x² + 40x + 25, not 16x² − 25."),
          c("(16x + 5)(x − 5)", false, "This expands to 16x² − 75x − 25. The square root of 16x² is 4x, not 16x."),
        ]),
      },
    ],
    summary: [
      "Can you expand a single bracket by multiplying every term?",
      "Can you expand two brackets and collect the cross terms?",
      "Can you factorise x² + bx + c by checking both product and sum?",
      "Can you handle signs correctly when expanding and factorising?",
      "Can you recognise and factorise a difference of two squares, then check by expanding?",
    ],
  },

  "straight-lines": {
    hook:
      "A taxi charges £3 to start and £2 for each kilometre. The fare for d kilometres is 3 + 2d. What does the 3 tell you about the graph, and what does the 2 tell you?",
    why:
      "A straight-line equation y = mx + c records two facts: m is the gradient, the constant rate of change, and c is the y-intercept, the starting value. Keeping the two apart explains why a line slopes, where it crosses the axes and where two lines meet.",
    sections: [
      {
        heading: "The gradient is a rate, not a slant you guess by eye",
        paragraphs: [
          "The gradient measures how steep a line is: it is the change in y divided by the change in x, also called rise over run. For the points (2, 5) and (6, 13), the change in y is 13 − 5 = 8 and the change in x is 6 − 2 = 4, so the gradient is 8 ÷ 4 = 2. The line rises two units for every one unit right.",
          "Subtract in the same order for both differences, or the sign flips. A line that falls left to right has a negative gradient, a flat line has gradient zero, and a vertical line has run zero so its gradient is undefined and it cannot be written as y = mx + c. The gradient is a rate, so its units come from the axes: metres per second on a distance–time graph, or pounds per item on a cost graph.",
        ],
        keyTerms: ["gradient", "rise over run", "rate"],
        question: "Find the gradient of the line through (2, 5) and (6, 13).",
        choices: [
          c("2", true, "The change in y is 13 − 5 = 8 and the change in x is 6 − 2 = 4, so the gradient is 8 ÷ 4 = 2."),
          c("1/2", false, "This divides run by rise, 4 ÷ 8. The gradient is change in y ÷ change in x = 8 ÷ 4 = 2."),
          c("4", false, "4 is the change in x. The gradient divides the change in y, 8, by the change in x, 4, giving 2."),
          c("8", false, "8 is only the change in y. Divide it by the change in x, 4, to get the gradient 2."),
        ],
        why: "Subtract in the same order: (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.",
        rule: "The gradient of a line is the change in y divided by the change in x, so it measures the rate of change and carries the units of the axes.",
        formula: {
          notation: "(2, 5) → (6, 13)\nchange in y: 13 − 5 = 8\nchange in x: 6 − 2 = 4\ngradient = 8 ÷ 4 = 2",
          meaning: "The gradient tells how much y changes for each one unit of x. A positive gradient climbs, a negative one falls, and a horizontal line has gradient zero.",
          example: "Between (2, 5) and (6, 13) the line rises 8 while moving 4 right, so it rises 2 for each 1 right. Reversing both subtractions gives (−8) ÷ (−4) = 2, the same answer.",
        },
        quickGo: q("Find the gradient of the line through (2, 1) and (5, 10).", [
          c("3", true, "The change in y is 10 − 1 = 9 and the change in x is 5 − 2 = 3, so the gradient is 9 ÷ 3 = 3."),
          c("1/3", false, "This divides run by rise, 3 ÷ 9. The gradient is change in y ÷ change in x = 9 ÷ 3 = 3."),
          c("9", false, "9 is only the change in y. Divide by the change in x, 3, to get the gradient 3."),
          c("6", false, "This subtracts the coordinates differently. Use the same order: (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3."),
        ]),
      },
      {
        heading: "The intercept says where the line starts, not where it crosses the other axis",
        paragraphs: [
          "Putting x = 0 into y = mx + c gives y = c, so the line crosses the upright axis at (0, c). For y = 3x − 4 the y-intercept is −4. The x-intercept is where y = 0: solving 3x − 4 = 0 gives x = 4/3, a different point. Calling both intercepts c mixes up two different questions.",
          "Here m is the gradient, the number in front of x: adding 1 to x changes y by m. A positive m climbs, a negative m falls. Changing c moves the whole line up or down without changing its steepness, so lines with the same gradient and different intercepts are parallel; if both m and c match, the lines coincide. A flat line has equation y = c with gradient zero, while an upright line x = a has undefined gradient.",
        ],
        keyTerms: ["y-intercept", "x-intercept", "parallel"],
        question: "For y = 3x − 4, what are the gradient and the y-intercept?",
        choices: [
          c("Gradient 3, y-intercept −4", true, "In y = mx + c, the coefficient of x is the gradient 3 and the constant is the y-intercept −4."),
          c("Gradient −4, y-intercept 3", false, "These are swapped. The coefficient of x is the gradient, 3, and the constant is the y-intercept, −4."),
          c("Gradient 3, y-intercept 4", false, "The constant is −4, including its minus sign, so the y-intercept is −4."),
          c("Gradient −3, y-intercept −4", false, "The coefficient of x is +3, so the line climbs with gradient 3, not −3."),
        ],
        why: "Compare with y = mx + c: m = 3 is the gradient and c = −4 is the y-intercept.",
        rule: "In y = mx + c, m is the gradient and c is the y-intercept, the value of y when x = 0.",
        formula: {
          notation: "y = mx + c\ny = 3x − 4\nm = 3 (gradient); c = −4 → crosses upright axis at (0, −4)\nx-intercept: 3x − 4 = 0 → x = 4/3 → (4/3, 0)",
          meaning: "The y-intercept is the value at x = 0 and can be read from c. The x-intercept is found separately by setting y = 0 and solving.",
          example: "For y = 3x − 4, x = 0 gives −4. Setting y = 0 gives 3x − 4 = 0, so x = 4/3. The two intercepts are different numbers on different axes.",
        },
        quickGo: q("State the gradient and y-intercept of y = −4x + 7.", [
          c("Gradient −4, y-intercept 7", true, "The coefficient of x is −4 and the constant is 7, so the gradient is −4 and the y-intercept is 7."),
          c("Gradient 4, y-intercept 7", false, "The sign belongs to the gradient. The coefficient of x is −4, so the line falls with gradient −4."),
          c("Gradient 7, y-intercept −4", false, "These are swapped. The gradient is the number multiplying x, −4, and the y-intercept is 7."),
          c("Gradient −4, y-intercept −7", false, "The constant is +7, not −7, so the y-intercept is 7."),
        ]),
      },
      {
        heading: "Two points fix the line, and so does one point plus a gradient",
        paragraphs: [
          "To find the equation from two points, find the gradient first and then substitute one point into y = mx + c. For (1, 3) and (4, 9), the gradient is (9 − 3) ÷ (4 − 1) = 2. Substituting x = 1 and y = 3 gives 3 = 2 + c, so c = 1 and the equation is y = 2x + 1. Checking (4, 9) gives 2 × 4 + 1 = 9.",
          "With one point and a gradient, only the y-intercept is unknown: a line with gradient −3 through (2, 7) satisfies 7 = −3 × 2 + c, so c = 13 and y = −3x + 13. Parallel lines share a gradient. Perpendicular gradients multiply to −1, so a line perpendicular to y = 2x + 1 has gradient −1/2: the reciprocal turns the angle and the minus sign turns a climb into a fall.",
        ],
        keyTerms: ["gradient", "y-intercept", "perpendicular"],
        question: "Find the equation of the straight line through (1, 3) and (4, 9).",
        choices: [
          c("y = 2x + 1", true, "The gradient is (9 − 3) ÷ (4 − 1) = 2. Using (1, 3): 3 = 2 + c gives c = 1, so y = 2x + 1."),
          c("y = 2x + 3", false, "This uses the y-coordinate 3 as the intercept. Substituting (1, 3) gives 3 = 2(1) + c, so c = 1."),
          c("y = 3x + 1", false, "The gradient is 6 ÷ 3 = 2, not 3. The change in y is 6 and the change in x is 3."),
          c("y = 2x − 1", false, "Substituting (1, 3) gives 3 = 2 + c, so c = +1, giving y = 2x + 1."),
        ],
        why: "The gradient is (9 − 3) ÷ (4 − 1) = 2, and substituting (1, 3) gives c = 1.",
        rule: "To find a line's equation from two points, first find the gradient, then substitute one point into y = mx + c to find c.",
        formula: {
          notation: "(1, 3), (4, 9): m = (9 − 3) ÷ (4 − 1) = 2\ny = 2x + c; 3 = 2(1) + c → c = 1\ny = 2x + 1; check (4, 9): 2(4) + 1 = 9\nperpendicular gradient: 2 × (−1/2) = −1",
          meaning: "The gradient fixes the steepness, then one point fixes the intercept. A perpendicular gradient is the negative reciprocal of the original gradient.",
          example: "Through (1, 3) and (4, 9) the line rises 6 over a run of 3, so m = 2. The unused point (4, 9) acts as a check that the equation fits both points.",
        },
        quickGo: q("Find the equation of the line through (2, 11) with gradient 3.", [
          c("y = 3x + 5", true, "Substitute x = 2 and y = 11 into y = 3x + c: 11 = 6 + c, so c = 5 and y = 3x + 5."),
          c("y = 3x + 11", false, "This uses 11 as the intercept. Substituting (2, 11) gives 11 = 6 + c, so c = 5."),
          c("y = 3x + 2", false, "This uses the x-coordinate as the intercept. Substituting gives 11 = 6 + c, so c = 5."),
          c("y = 3x − 5", false, "11 = 6 + c gives c = +5, not −5. Check: 3(2) + 5 = 11."),
        ]),
      },
      {
        heading: "A graph is a comparison you can read",
        paragraphs: [
          "Two lines can be compared through their equations. For tariffs 5 + 0.2d and 2 + 0.5d, setting them equal gives 5 + 0.2d = 2 + 0.5d, so 3 = 0.3d and d = 10. At 10 km both cost the same; below 10 km the second is cheaper, and above 10 km the first is cheaper. The intersection answers a real question.",
          "Science graphs use the same ideas: on a distance–time graph the gradient is speed and a flat section means the object is stationary; on a velocity–time graph the gradient is acceleration and the area under the line is displacement. Read the axes carefully, because a squashed upright scale can make a small gradient look steep, while a stretched flat scale can make a large gradient look flat. Trust the equation when the drawing disagrees.",
        ],
        keyTerms: ["intersection", "displacement", "gradient"],
        question: "Two tariffs are 5 + 0.2d and 2 + 0.5d. At what distance do they cost the same?",
        choices: [
          c("10 km", true, "Set 5 + 0.2d = 2 + 0.5d: then 3 = 0.3d, so d = 10 km."),
          c("3 km", false, "3 is the difference between the starting charges. Divide 3 by 0.3 to get d = 10 km."),
          c("30 km", false, "This misplaces the decimal in 3 ÷ 0.3. Since 0.3 × 10 = 3, the distance is 10 km."),
          c("0.3 km", false, "0.3 is the difference in gradients, not the distance. Solving 3 = 0.3d gives d = 10 km."),
        ],
        why: "Set the costs equal: 5 + 0.2d = 2 + 0.5d gives 3 = 0.3d, so d = 10 km.",
        rule: "Two linear models are compared by solving their equations simultaneously: the crossing gives the value where both give the same result.",
        formula: {
          notation: "5 + 0.2d = 2 + 0.5d\n3 = 0.3d\nd = 3 ÷ 0.3 = 10\ncheck d = 10: 5 + 2 = 7 and 2 + 5 = 7\nabove 10 km: 5 + 0.2d is cheaper",
          meaning: "The intersection is where the two models give the same output. On one side one model is larger, and on the other side the other is larger.",
          example: "At 10 km both tariffs cost £7. At 5 km the second costs £4.50 and the first £6, so the second is cheaper below the crossing.",
        },
        quickGo: q("A phone contract costs 12 + 0.10g and a second costs 20. At how many gigabytes do they cost the same?", [
          c("80", true, "Set 12 + 0.10g = 20: then 0.10g = 8 and g = 80."),
          c("8", false, "8 is the remaining cost after subtracting the monthly charge. Divide 8 by 0.10 to get g = 80."),
          c("200", false, "This divides 20 by 0.10 and ignores the £12 monthly charge. Solving 12 + 0.10g = 20 gives 80."),
          c("20", false, "20 is the second contract's cost. The first contract matches it when 12 + 0.10g = 20, giving g = 80."),
        ]),
      },
    ],
    summary: [
      "Can you find a gradient from two points and explain it as a rate with units?",
      "Can you name the gradient and y-intercept from y = mx + c and keep the two intercepts apart?",
      "Can you find a line's equation from two points or from a point and a gradient?",
      "Can you use parallel and perpendicular gradients and solve where two lines intersect?",
      "Can you read the gradient and intercept of a real graph with their meanings?",
    ],
  },

  inequalities: {
    hook:
      "A lift can carry at most 400 kg. Each crate weighs 25 kg and the porter weighs 80 kg. If the porter rides too, how many whole crates can the lift carry?",
    why:
      "An equation asks for one value, while an inequality asks for a range of values that satisfy a bound. Solving works like an equation except when multiplying or dividing by a negative, which reverses the order and reflects the number line.",
    sections: [
      {
        heading: "The solution is a range, not a single number",
        paragraphs: [
          "An inequality compares two expressions instead of saying they are equal. The statement x > 3 is true for every number above 3, so its solution set is a whole range. On a number line, an open circle at 3 marks the boundary as not included, while an arrow to the right shows which values work. For x ≥ 3 the circle is filled because 3 is included.",
          "Solve an inequality with the same steps as an equation: 4x − 3 ≤ 17 becomes 4x ≤ 20 and then x ≤ 5. Adding or subtracting the same amount moves both sides equally, and multiplying or dividing by a positive number scales both sides equally, so the order stays. Check with values rather than rereading: x = 5 gives 17 ≤ 17, which is true, while x = 6 gives 21, which is not.",
        ],
        keyTerms: ["inequality", "solution set", "boundary"],
        question: "Solve 4x − 3 ≤ 17.",
        choices: [
          c("x ≤ 5", true, "Add 3 to get 4x ≤ 20, then divide by 4 to get x ≤ 5."),
          c("x ≥ 5", false, "The inequality points the other way. Dividing by positive 4 keeps x ≤ 5; test x = 0: −3 ≤ 17 is true."),
          c("x ≤ 20", false, "This stops before dividing by 4. From 4x ≤ 20, divide both sides by 4 to get x ≤ 5."),
          c("x ≥ 20", false, "20 must be divided by 4 and the direction stays. The solution is x ≤ 5."),
        ],
        why: "Add 3 to both sides: 4x ≤ 20. Divide by 4: x ≤ 5.",
        rule: "Adding or subtracting the same amount, or multiplying or dividing by a positive number, keeps the direction of an inequality, so solve like an equation.",
        formula: {
          notation: "4x − 3 ≤ 17\n+3: 4x ≤ 20\n÷4: x ≤ 5\ncheck x = 5: 4(5) − 3 = 17 ✓\ncheck x = 6: 4(6) − 3 = 21 ✗",
          meaning: "The solution is every value on one side of the boundary. A filled circle at 5 with an arrow left shows x ≤ 5, while an open circle shows the boundary is excluded.",
          example: "At x = 5 the left side equals 17, so the boundary works. At x = 6 it is 21, which is greater than 17, so values above 5 fail.",
        },
        quickGo: q("Solve 7x + 2 < 30.", [
          c("x < 4", true, "Subtract 2 to get 7x < 28, then divide by 7 to get x < 4."),
          c("x > 4", false, "Dividing by positive 7 keeps the direction. Test x = 0: 2 < 30 is true, so the arrow points left: x < 4."),
          c("x < 28", false, "This stops before dividing by 7. From 7x < 28, divide both sides by 7 to get x < 4."),
          c("x ≤ 4", false, "The sign is strict, so 4 is not included. The solution is x < 4 with an open circle at 4."),
        ]),
      },
      {
        heading: "Multiplying by a negative reflects the number line",
        paragraphs: [
          "Multiplying both sides of an inequality by a negative number causes a reflection: the order flips because every point reflects across zero. On a number line 2 sits right of 1, but −2 sits left of −1, so the whole line turns around and you must reverse the inequality sign. That is why −3x > 9 becomes x < −3 after dividing by −3.",
          "The reversal applies only to multiplying or dividing by a negative, never to adding or subtracting. For −3x + 2 > 11, subtracting 2 keeps the order and gives −3x > 9; dividing by −3 then reverses it to x < −3. Test x = −4: −3(−4) + 2 = 14 > 11 is true, while x = 0 gives 2 > 11, which is false.",
        ],
        keyTerms: ["reverse the inequality", "reflection", "negative number"],
        question: "Solve −3x + 2 > 11.",
        choices: [
          c("x < −3", true, "Subtract 2: −3x > 9. Divide by −3 and reverse: x < −3."),
          c("x > −3", false, "Dividing by −3 must reverse the sign. The solution is x < −3; test x = −4 gives 14 > 11, which works."),
          c("x < 3", false, "9 ÷ (−3) = −3, not 3. The boundary is −3, and the sign reverses to x < −3."),
          c("x > 3", false, "The division gives −3 and the sign reverses. The solution is x < −3."),
        ],
        why: "Subtract 2 to get −3x > 9, then divide by −3 and reverse the sign to get x < −3.",
        rule: "Multiply or divide both sides of an inequality by a negative number only after reversing the inequality sign; adding or subtracting never reverses it.",
        formula: {
          notation: "−3x + 2 > 11\n−2: −3x > 9   (order stays)\n÷ (−3): x < −3   (order reverses)\ncheck x = −4: −3(−4) + 2 = 14 > 11 ✓\nreflection: 1 < 2 → ×(−1) → −1 > −2",
          meaning: "Dividing or multiplying by a negative reflects all values across zero, so the larger and smaller sides swap. Adding or subtracting only slides the number line.",
          example: "In −3x + 2 > 11, the first step subtracts 2 and keeps the sign; the second divides by −3 and reverses it. Testing x = −4 confirms the true side is below −3.",
        },
        quickGo: q("Solve −2x ≥ 10.", [
          c("x ≤ −5", true, "Divide by −2 and reverse the sign: x ≤ −5."),
          c("x ≥ −5", false, "Dividing by −2 reverses the sign. Test x = −6: −2(−6) = 12 ≥ 10 is true, so x ≤ −5."),
          c("x ≤ 5", false, "10 ÷ (−2) = −5, not 5. The solution is x ≤ −5."),
          c("x ≥ 5", false, "The division gives −5 and the sign reverses. The solution is x ≤ −5."),
        ]),
      },
      {
        heading: "A compound inequality is one interval with two boundaries",
        paragraphs: [
          "A compound inequality such as −2 ≤ 2x + 4 < 10 describes one interval with two boundaries. Apply every operation to all three parts: subtract 4 to get −6 ≤ 2x < 6, then divide by 2 to get −3 ≤ x < 3. The lower end is included and the upper end is not, so the integer solutions stop at 2.",
          "The two ends can follow different rules: −2 < 2x + 4 ≤ 10 gives −3 < x ≤ 3, leaving −3 out and 3 in. If you divide by a negative, reverse both signs; for example −6 ≤ −2x < 4 becomes 3 ≥ x > −2, which is −2 < x ≤ 3. Every boundary flips together.",
        ],
        keyTerms: ["compound inequality", "interval", "integer solutions"],
        question: "Solve −2 ≤ 2x + 4 < 10.",
        choices: [
          c("−3 ≤ x < 3", true, "Subtract 4 from all three parts: −6 ≤ 2x < 6. Divide by 2: −3 ≤ x < 3."),
          c("−3 < x ≤ 3", false, "This swaps which end is included. The original signs give ≤ at −3 and < at 3."),
          c("−3 ≤ x ≤ 3", false, "The upper sign is strict <, so 3 is not included. The solution is −3 ≤ x < 3."),
          c("−3 ≤ x < 6", false, "This divides only the middle and right parts by 2. Divide all three: −3 ≤ x < 3."),
        ],
        why: "Subtract 4 from all three parts, then divide all three by 2: −3 ≤ x < 3.",
        rule: "Apply every operation to all three parts of a compound inequality, and reverse both inequality signs if you multiply or divide by a negative.",
        formula: {
          notation: "−2 ≤ 2x + 4 < 10\n−4: −6 ≤ 2x < 6\n÷2: −3 ≤ x < 3\nintegers: −3, −2, −1, 0, 1, 2\nopen at 3, filled at −3",
          meaning: "All three parts change together, keeping the middle expression between the two ends. Each endpoint is included only if its sign allows equality.",
          example: "For −3 ≤ x < 3, the integer −3 works because of ≤, and 3 does not because of <. The integers are −3, −2, −1, 0, 1 and 2.",
        },
        quickGo: q("Solve 1 < 3x − 5 ≤ 13 and list the integer solutions.", [
          c("2 < x ≤ 6, so 3, 4, 5, 6", true, "Add 5 to all three: 6 < 3x ≤ 18. Divide by 3: 2 < x ≤ 6, so the integers are 3, 4, 5 and 6."),
          c("2 ≤ x < 6, so 2, 3, 4, 5", false, "The end signs are swapped. The original gives < at 2 and ≤ at 6, so 2 is out and 6 is in."),
          c("2 < x ≤ 6, so 3, 4, 5", false, "6 is included because of ≤, so the integer list is 3, 4, 5 and 6."),
          c("6 < x ≤ 18, so 7 to 18", false, "This stops before dividing by 3. Dividing all three parts by 3 gives 2 < x ≤ 6."),
        ]),
      },
      {
        heading: "The situation decides which values make sense",
        paragraphs: [
          "An inequality gives a mathematical range, but a real situation may allow only some of it: a constraint such as tickets being whole numbers, lengths positive or times non-negative cuts the range. For the lift, 25c + 80 ≤ 400 gives c ≤ 12.8; crates are a whole number, so the most is 12 and 13 would be too heavy. The algebra finds the boundary, and the situation says how to read it.",
          "A complete answer writes the inequality, solves it and states what it means, such as 'at most 12 crates' rather than 'c ≤ 12.8'. Watch the boundary words: 'no more than 400 kg' includes 400, while 'less than 400 kg' does not. Match the symbol to the words before solving, because a correct calculation from the wrong inequality is still wrong.",
        ],
        keyTerms: ["constraint", "whole number", "boundary"],
        question: "A lift can carry at most 400 kg. Crates weigh 25 kg and the porter weighs 80 kg. What is the most whole number of crates?",
        choices: [
          c("12", true, "25c + 80 ≤ 400 gives c ≤ 12.8, and crates are whole, so the most is 12."),
          c("13", false, "13 crates weigh 325 + 80 = 405 kg, over the 400 kg limit. The most is 12."),
          c("12.8", false, "12.8 is the algebra boundary, not a whole number of crates. The most whole crates is 12."),
          c("16", false, "16 comes from 400 ÷ 25 and ignores the porter's 80 kg. Including the porter gives c ≤ 12.8, so 12 crates."),
        ],
        why: "Solve 25c + 80 ≤ 400 to get c ≤ 12.8, then take the largest whole number, 12.",
        rule: "An inequality gives the mathematical range, then the real situation decides which values make sense, such as whole numbers or a non-negative amount.",
        formula: {
          notation: "25c + 80 ≤ 400\n−80: 25c ≤ 320\n÷25: c ≤ 12.8\nwhole crates: c ≤ 12\ncheck c = 12: 25(12) + 80 = 380 ≤ 400\ncheck c = 13: 25(13) + 80 = 405 > 400",
          meaning: "The solved inequality gives a range, and the context may cut it down further, for example by requiring a whole number. Check the boundary value in the original situation.",
          example: "At most 400 kg includes 400 kg, so ≤ is right. The answer c ≤ 12.8 rounds down to 12 because 13 crates would exceed the limit.",
        },
        quickGo: q("A school trip entry costs £5 per learner and the coach costs £40. The budget is £160. What is the greatest number of learners?", [
          c("24", true, "Solve 5n + 40 ≤ 160: then 5n ≤ 120 and n ≤ 24, so at most 24 learners."),
          c("32", false, "32 comes from 160 ÷ 5 and ignores the £40 coach. Subtracting the coach gives 5n ≤ 120, so n ≤ 24."),
          c("25", false, "25 learners cost 125 + 40 = 165, over the £160 budget. The greatest number is 24."),
          c("120", false, "120 is the money left for tickets after the coach. Divide 120 by 5 to get 24 learners."),
        ]),
      },
    ],
    summary: [
      "Can you solve a linear inequality and show its solution set on a number line?",
      "Can you explain why multiplying or dividing by a negative reverses the inequality?",
      "Can you solve a compound inequality and list its integer solutions?",
      "Can you check an inequality solution with values inside and outside the range?",
      "Can you turn a real constraint into an inequality and interpret the answer in context?",
    ],
  },

  surds: {
    hook:
      "A square has area 2 square metres. Its side is √2 metres. Why is √2 better than 1.414 in the middle of a calculation?",
    why:
      "Surds keep exact values when a calculation undoes a square. You can simplify, add, multiply and rationalise them using the product rule and the difference of two squares, and round only once at the end.",
    sections: [
      {
        heading: "An exact root is a number, not a decimal",
        paragraphs: [
          "The square root of a number is the value that gives that number when squared: √9 = 3 because 3² = 9. The square root of 2 is the positive number that squares to 2; no fraction squares to exactly 2, so √2 is irrational and its decimal never stops or repeats. A root left in root-sign form is called a surd, and it keeps the exact value, while 1.414 is only an approximation to four places.",
          "A side of √2 metres gives an area of exactly 2 square metres, but rounding to 1.414 gives 1.999396 and an error that grows when lengths are multiplied. A surd can be simplified without being approximated: 72 = 36 × 2 and √36 = 6, so √72 = 6√2. The value has not changed, only the way it is written.",
        ],
        keyTerms: ["surd", "irrational", "square root"],
        question: "Which statement about √2 is true?",
        choices: [
          c("It is irrational, so no fraction equals it exactly.", true, "No fraction squares to 2, so √2 is irrational and its decimal never stops or repeats."),
          c("It is exactly 1.414.", false, "1.414 is a rounded approximation. Squaring 1.414 gives 1.999396, not exactly 2."),
          c("It is rational because its decimal repeats.", false, "The decimal of √2 never repeats and never stops, so √2 is irrational."),
          c("It is not a number.", false, "√2 is the positive number whose square is 2, about 1.414. It is a real number, just not a fraction."),
        ],
        why: "No fraction squares to exactly 2, so √2 is irrational and its decimal never ends or repeats; 1.414 is only an approximation.",
        rule: "A surd is an exact root left in root form, such as √2; its decimal is only an approximation because it never terminates or repeats.",
        formula: {
          notation: "side √2 m: area = (√2)² = 2 m²\nside 1.414 m: area = 1.414² = 1.999396 m²\n√72 = √(36 × 2) = 6√2",
          meaning: "A surd names the exact number, while a decimal rounds it. Simplifying a root changes the form but not the value.",
          example: "Rounding √2 to 1.414 makes the square's area slightly too small. Keeping 6√2 instead of √72 keeps the exact value while using a smaller root.",
        },
        quickGo: q("Which of these is a surd?", [
          c("√7", true, "7 has no square factor and no fraction squares to 7, so √7 is irrational and stays as a surd."),
          c("√9", false, "√9 = 3 exactly, so it is a whole number, not a surd."),
          c("√16", false, "√16 = 4 exactly, so it is a whole number, not a surd."),
          c("√25", false, "√25 = 5 exactly, so it is a whole number, not a surd."),
        ]),
      },
      {
        heading: "The product rule takes a square factor out",
        paragraphs: [
          "The product rule says √(a × b) = √a × √b for a and b zero or more. It is true because squaring the right-hand side gives √a × √b × √a × √b = a × b, and both sides are non-negative. A perfect square is a whole number times itself, and the largest square factor gives the simplest form: √72 = √36 × √2 = 6√2. Using 9 × 8 gives 3√8, which is correct but unfinished because 8 still holds the square 4.",
          "The rule also works in reverse for multiplying: √3 × √12 = √36 = 6, and √5 × √5 = 5. A number in front is called the coefficient and multiplies on its own: 2√3 × 4√5 = 8√15, with coefficients multiplied together and numbers inside the roots multiplied together.",
        ],
        keyTerms: ["product rule", "perfect square", "factor"],
        question: "Simplify √72.",
        choices: [
          c("6√2", true, "The largest square factor of 72 is 36: √72 = √36 × √2 = 6√2."),
          c("3√8", false, "This is correct but not fully simplified, because 8 still contains the square 4. It becomes 6√2."),
          c("36√2", false, "√36 is 6, not 36. The correct simplification is 6√2."),
          c("8√3", false, "72 is not 64 × 3, so 8√3 is not equivalent. Use 36 × 2 to get 6√2."),
        ],
        why: "Write 72 as 36 × 2, take the root of each factor, and get 6√2.",
        rule: "√(a × b) = √a × √b for non-negative a and b, so simplify a root by taking out the largest square factor.",
        formula: {
          notation: "√(a × b) = √a × √b   (a, b ≥ 0)\n√72 = √36 × √2 = 6√2\n√3 × √12 = √36 = 6\n2√3 × 4√5 = 8√15",
          meaning: "A square factor can leave the root as its whole-number root. Coefficients multiply separately from the numbers inside roots.",
          example: "The factor 36 is a perfect square with root 6, leaving 2 under the root. The check is that 2 has no square factor greater than 1.",
        },
        quickGo: q("Simplify √50.", [
          c("5√2", true, "The largest square factor of 50 is 25: √50 = √25 × √2 = 5√2."),
          c("2√5", false, "This swaps the root and the coefficient. √50 = √25 × √2 = 5√2, and 2√5 is only about 4.47."),
          c("25√2", false, "√25 is 5, not 25. The correct simplification is 5√2."),
          c("10√2", false, "10√2 has square 200, not 50. Use √25 × √2 = 5√2."),
        ]),
      },
      {
        heading: "Only like surds can be added",
        paragraphs: [
          "Addition works like collecting like terms: 3√2 + 4√2 = 7√2 because there are seven copies of √2. But √2 + √3 is not √5: in decimals √2 + √3 ≈ 3.146, while √5 ≈ 2.236. Surds with the same number under the root after simplifying are called like surds.",
          "Simplify each root first because shared surds can hide: √18 = 3√2 and √8 = 2√2, so √18 + √8 = 5√2. If the parts under the roots match, collect the coefficients; if they do not, leave the exact sum as it is.",
        ],
        keyTerms: ["like surds", "coefficient", "simplify"],
        question: "Simplify √18 + √8.",
        choices: [
          c("5√2", true, "√18 = 3√2 and √8 = 2√2, so the sum is 5√2."),
          c("√26", false, "You cannot add the numbers under the roots. Simplify first: 3√2 + 2√2 = 5√2."),
          c("5√10", false, "This multiplies the numbers under the roots instead of leaving √2. The sum is 5√2."),
          c("6√2", false, "Simplify each root first: √18 = 3√2 and √8 = 2√2. Then 3 + 2 = 5, giving 5√2."),
        ],
        why: "Simplify to 3√2 + 2√2, then collect the coefficients to get 5√2.",
        rule: "Add or subtract surds only when they are like surds: simplify every root first, then collect the coefficients of matching roots.",
        formula: {
          notation: "3√2 + 4√2 = 7√2\n√2 + √3 stays as √2 + √3\n√18 + √8 = √(9×2) + √(4×2) = 3√2 + 2√2 = 5√2\ncheck: √18 ≈ 4.243, √8 ≈ 2.828, sum ≈ 7.071 = 5√2",
          meaning: "Surds behave like algebraic terms: matching roots are like terms whose coefficients add. Unlike roots cannot be combined into one root.",
          example: "Since √18 ≈ 4.243 and √8 ≈ 2.828, the sum is about 7.071, which matches 5√2. The decimal check confirms the simplified form.",
        },
        quickGo: q("Simplify √75 + √12.", [
          c("7√3", true, "√75 = 5√3 and √12 = 2√3, so the sum is 7√3."),
          c("√87", false, "You cannot add the numbers under the roots. Simplify to 5√3 + 2√3 = 7√3."),
          c("7√15", false, "This combines the numbers inside the roots wrongly. Both simplify to multiples of √3, giving 7√3."),
          c("5√3", false, "This keeps only √75. √12 simplifies to 2√3, so 5√3 + 2√3 = 7√3."),
        ]),
      },
      {
        heading: "Rationalising keeps the value",
        paragraphs: [
          "A root on the bottom of a fraction is allowed, but such fractions are awkward to compare or add. To rationalise a denominator is to rewrite it with a whole number on the bottom by multiplying top and bottom by the same thing, which is multiplying by 1. For 6/√3, multiply both by √3 to get 6√3/3 = 2√3.",
          "A two-term bottom such as 3 + √2 needs its conjugate, the same two terms with the middle sign swapped: 3 − √2. Their product is 9 − 2 = 7 because the cross terms cancel by the difference of two squares, (a + b)(a − b) = a² − b². Multiplying top and bottom gives 1/(3 + √2) = (3 − √2)/7; check the decimal value is unchanged.",
        ],
        keyTerms: ["rationalise", "denominator", "conjugate"],
        question: "Rationalise the denominator of 1/(3 + √2).",
        choices: [
          c("(3 − √2)/7", true, "Multiply top and bottom by 3 − √2. The bottom becomes 9 − 2 = 7, leaving (3 − √2)/7."),
          c("(3 + √2)/7", false, "The numerator must use the conjugate 3 − √2, not 3 + √2. The answer is (3 − √2)/7."),
          c("(3 − √2)/9", false, "The bottom is (3 + √2)(3 − √2) = 9 − 2 = 7, not 9. The answer is (3 − √2)/7."),
          c("1/(3 − √2)", false, "This changes the value without multiplying top and bottom by the same conjugate. Rationalising gives (3 − √2)/7."),
        ],
        why: "Multiply top and bottom by 3 − √2 so the bottom becomes 9 − 2 = 7.",
        rule: "To rationalise a denominator with two terms, multiply the numerator and denominator by the conjugate, which swaps the sign between the terms.",
        formula: {
          notation: "6/√3 × √3/√3 = 6√3/3 = 2√3\n1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7\n(5 − √3)(5 + √3) = 25 − 3 = 22",
          meaning: "Multiplying by a fraction equal to 1 changes the form without changing the value. The conjugate clears the root from a two-term denominator.",
          example: "The denominator (3 + √2)(3 − √2) is a difference of two squares, so the surd terms cancel and only 9 − 2 = 7 remains. The decimal value before and after is about 0.2265.",
        },
        quickGo: q("Rationalise 8/√2.", [
          c("4√2", true, "Multiply top and bottom by √2: 8√2/2 = 4√2."),
          c("8√2", false, "The denominator becomes 2, so 8√2 must be divided by 2 to give 4√2."),
          c("4", false, "The numerator still contains √2. The correct answer is 4√2, not 4."),
          c("2√2", false, "8 ÷ 2 = 4, so the answer is 4√2, not 2√2."),
        ]),
      },
    ],
    summary: [
      "Can you explain what a surd is and why an exact root can beat a decimal approximation?",
      "Can you simplify a square root by taking out the largest square factor?",
      "Can you add or multiply surds correctly and collect like surds?",
      "Can you rationalise a one-term denominator by multiplying by the surd?",
      "Can you rationalise a two-term denominator using its conjugate and check the value?",
    ],
  },

  simultaneous: {
    hook:
      "A cinema sells adult tickets for £9 and child tickets for £5. One evening 40 tickets are sold and the total is £260. How many adult and child tickets were sold?",
    why:
      "Two conditions often constrain the same two amounts. One linear equation with two unknowns has many pairs, but two independent equations can fix a single pair: their graphs cross at the solution, and elimination or substitution finds it algebraically.",
    sections: [
      {
        heading: "One equation is a relationship, not a value",
        paragraphs: [
          "An equation such as x + y = 10 holds for many pairs: (1, 9), (4, 6) and (10, 0) all work. It fixes a relationship, not one pair. A second equation adds another relationship: with x − y = 4, only (7, 3) satisfies both. Two equations that must hold together are simultaneous equations; they are independent when one cannot be rearranged into the other, whereas 2x + 2y = 20 would simply repeat the first.",
          "On a graph each linear equation is a straight line, and every point on it is a pair that fits. A solution sits on both lines, so it is their crossing point. Two non-parallel lines cross once, parallel lines never cross, and the same line twice crosses everywhere. A solution is a pair of values, so both values must be checked in both original equations.",
        ],
        keyTerms: ["simultaneous equations", "independent", "solution"],
        question: "How many solutions does x + y = 10 have on its own?",
        choices: [
          c("Infinitely many pairs.", true, "Any pair adding to 10 works, such as (1, 9), (4, 6) and (10, 0), so there are infinitely many pairs."),
          c("Exactly one pair.", false, "Many pairs add to 10, for example (1, 9) and (4, 6). One equation alone does not fix a single pair."),
          c("None.", false, "Pairs such as (1, 9) and (4, 6) satisfy x + y = 10, so solutions exist."),
          c("Exactly two pairs.", false, "There are far more than two. For instance (0, 10), (5, 5) and (10, 0) all work."),
        ],
        why: "Many pairs add to 10, such as (1, 9), (4, 6) and (10, 0), so one linear equation has infinitely many solutions.",
        rule: "One linear equation with two unknowns has infinitely many pairs; two independent linear equations can determine a single pair.",
        formula: {
          notation: "x + y = 10: (1, 9), (4, 6), (10, 0) all work\nadd x − y = 4:\nadd: 2x = 14 → x = 7\n7 + y = 10 → y = 3\ncheck: 7 − 3 = 4 ✓",
          meaning: "Each linear equation is a line of pairs. Adding a second independent equation selects the one point where the two lines meet.",
          example: "The equations x + y = 10 and x − y = 4 give (7, 3). Check both: 7 + 3 = 10 and 7 − 3 = 4, so the pair fits both relationships.",
        },
        quickGo: q("How many solutions does 2x + 2y = 20 have on its own?", [
          c("Infinitely many pairs.", true, "Dividing by 2 gives x + y = 10, so any pair adding to 10 works, such as (0, 10) or (5, 5)."),
          c("Exactly one pair.", false, "Many pairs work, for example (0, 10) and (5, 5). One equation gives a relationship, not a single pair."),
          c("None.", false, "Pairs such as (0, 10) satisfy 2x + 2y = 20, so solutions exist."),
          c("Exactly two pairs.", false, "There are infinitely many pairs, because 2x + 2y = 20 is the same as x + y = 10."),
        ]),
      },
      {
        heading: "Elimination removes one unknown by combining the equations",
        paragraphs: [
          "Adding equal amounts to both sides keeps an equation true, and two true equations can be added side by side. When one unknown has equal and opposite coefficients, it cancels: 2x + 3y = 12 plus 4x − 3y = 6 gives 6x = 18, so x = 3. Substitute x = 3 into either equation: 6 + 3y = 12 gives 3y = 6 and y = 2. Check (3, 2) in the second equation: 12 − 6 = 6.",
          "If the coefficients do not match, use elimination after multiplying one or both equations. For 3x + 2y = 16 and x + y = 6, doubling the second gives 2x + 2y = 12; subtracting from the first gives x = 4, then back-substitution gives y = 2. Multiply the whole equation, not just one term.",
        ],
        keyTerms: ["elimination", "coefficient", "substitute"],
        question: "Solve 2x + 3y = 12 and 4x − 3y = 6.",
        choices: [
          c("x = 3, y = 2", true, "Adding gives 6x = 18, so x = 3. Substituting gives 6 + 3y = 12, so y = 2."),
          c("x = 2, y = 3", false, "These are swapped. Adding gives 6x = 18, so x = 3, and then y = 2."),
          c("x = 3, y = 6", false, "This forgets to divide 6 by 3. From 6 + 3y = 12, 3y = 6 gives y = 2."),
          c("x = 2, y = 2", false, "Adding gives 6x = 18, not 12, so x = 3. Then y = 2, giving (3, 2)."),
        ],
        why: "Adding the equations cancels 3y: 6x = 18, so x = 3. Then 6 + 3y = 12 gives y = 2.",
        rule: "To eliminate an unknown, add the equations when its coefficients are equal and opposite, subtract when they are equal, and scale an equation first when they differ.",
        formula: {
          notation: "2x + 3y = 12\n4x − 3y = 6\nadd: 6x = 18 → x = 3\nsubstitute: 6 + 3y = 12 → 3y = 6 → y = 2\ncheck: 4(3) − 3(2) = 6 ✓",
          meaning: "Adding or subtracting the two equations removes one unknown. Back-substitution into an original equation then finds the other value.",
          example: "For 3x + 2y = 16 and x + y = 6, doubling the second gives 2x + 2y = 12. Subtracting from the first leaves x = 4, then 4 + y = 6 gives y = 2.",
        },
        quickGo: q("Solve 2x + 3y = 19 and 4x − 3y = 11.", [
          c("x = 5, y = 3", true, "Adding cancels 3y: 6x = 30, so x = 5. Then 10 + 3y = 19 gives 3y = 9, so y = 3."),
          c("x = 3, y = 5", false, "Check both equations: 2(3) + 3(5) = 21, not 19. Adding gives x = 5, then y = 3."),
          c("x = 5, y = 2", false, "With x = 5, 10 + 3y = 19 gives 3y = 9, so y = 3, not 2."),
          c("x = 6, y = 3", false, "Adding gives 6x = 30, so x = 5, not 6. Then y = 3."),
        ]),
      },
      {
        heading: "Substitution uses one equation to name an unknown",
        paragraphs: [
          "When one equation says y = ..., substitution is often quicker. For y = 2x + 1 and 3x + 2y = 16, replace y in the second equation with 2x + 1: 3x + 2(2x + 1) = 16. Expanding gives 3x + 4x + 2 = 16, so 7x = 14 and x = 2; then y = 2 × 2 + 1 = 5, giving the pair (2, 5).",
          "Treat the substituted expression as one quantity and keep the brackets, because writing 2(2x + 1) as 4x + 1 loses the doubling of the 1. Substitution also works when no equation starts as y = ...: rearrange one equation to make x or y the subject, choosing a coefficient of 1 or −1 to avoid fractions. Each method reduces the pair to one equation in one unknown.",
        ],
        keyTerms: ["substitution", "expression", "subject"],
        question: "Solve y = 2x + 1 and 3x + 2y = 16.",
        choices: [
          c("x = 2, y = 5", true, "Substitute: 3x + 2(2x + 1) = 16 gives 7x + 2 = 16, so x = 2 and y = 2(2) + 1 = 5."),
          c("x = 5, y = 2", false, "These are swapped. Substitution gives x = 2, and then y = 2(2) + 1 = 5."),
          c("x = 2, y = 1", false, "This uses only the +1 in y = 2x + 1 and forgets the 2x. With x = 2, y = 4 + 1 = 5."),
          c("x = 3, y = 7", false, "Check in 3x + 2y = 16: 9 + 14 = 23, not 16. Substitution gives x = 2 and y = 5."),
        ],
        why: "Replacing y gives 3x + 2(2x + 1) = 16, so 7x = 14, x = 2 and y = 5.",
        rule: "Substitution replaces one unknown with an expression from the other equation, reducing the pair to a single-variable equation.",
        formula: {
          notation: "y = 2x + 1 and 3x + 2y = 16\n3x + 2(2x + 1) = 16\n3x + 4x + 2 = 16 → 7x = 14 → x = 2\ny = 2(2) + 1 = 5\ncheck: 3(2) + 2(5) = 16 ✓",
          meaning: "The bracket keeps the whole expression together while it replaces y. Expanding then gives a one-variable equation, and the linear expression gives y.",
          example: "In 3x + 2(2x + 1) the 2 multiplies both terms, giving 4x + 2 rather than 4x + 1. The check in the second equation confirms the pair (2, 5).",
        },
        quickGo: q("Solve 3x + y = 11 and y = x + 3.", [
          c("x = 2, y = 5", true, "Replace y: 3x + (x + 3) = 11, so 4x = 8 and x = 2. Then y = 2 + 3 = 5."),
          c("x = 5, y = 2", false, "These are swapped. Substitution gives x = 2, then y = 2 + 3 = 5."),
          c("x = 2, y = 3", false, "This copies the +3 but drops the x in y = x + 3. With x = 2, y = 2 + 3 = 5."),
          c("x = 4, y = 7", false, "Check 3x + y = 11: 12 + 7 = 19, not 11. Substitution gives x = 2 and y = 5."),
        ]),
      },
      {
        heading: "No solution and infinitely many are real answers",
        paragraphs: [
          "Two parallel lines with the same gradient but different intercepts never meet, so the pair has no solution. Elimination shows this as a false statement such as 0 = 5, which is not an arithmetic mistake: the equations are saying no pair fits both. Do not force a value for x at that point.",
          "Two coincident equations for the same line have infinitely many solutions: multiplying x + y = 4 by 2 gives 2x + 2y = 8, the same relationship, and elimination gives 0 = 0, true for every point on the line. In context, one crossing is a single break-even point, no crossing means two cost models never meet, and infinitely many means the two descriptions are the same.",
        ],
        keyTerms: ["parallel lines", "infinitely many solutions", "coincident"],
        question: "What happens when you solve x + y = 4 and 2x + 2y = 8?",
        choices: [
          c("Infinitely many solutions because the equations describe the same line.", true, "Dividing 2x + 2y = 8 by 2 gives x + y = 4, so every point on that line satisfies both equations."),
          c("No solution because the lines are parallel.", false, "The equations are equivalent, not parallel. Multiplying x + y = 4 by 2 gives exactly 2x + 2y = 8."),
          c("One solution (0, 4).", false, "(0, 4) works, but so does every other point on x + y = 4, so there are infinitely many solutions."),
          c("One solution (1, 3).", false, "(1, 3) works, but it is not the only one. The two equations describe the same line, so every point works."),
        ],
        why: "The second equation is just the first multiplied by 2, so elimination gives 0 = 0 and every point on the line is a solution.",
        rule: "Parallel lines give no solution, the same line twice gives infinitely many solutions, and lines that cross once give exactly one solution.",
        formula: {
          notation: "parallel, different intercepts → no solution; elimination gives 0 = 5 (false)\nx + y = 4 and 2x + 2y = 8 → elimination gives 0 = 0 (always true) → infinitely many pairs\ncrossing pair 2x + 3y = 12 and 4x − 3y = 6 → one pair (3, 2)",
          meaning: "The result of elimination tells how many solutions there are: a false equation means none, an identity means infinitely many, and a definite value for one unknown means one pair.",
          example: "Because 2(x + y = 4) is 2x + 2y = 8, the second equation adds no new condition. Every point on x + y = 4 is a solution.",
        },
        quickGo: q("How many solutions do y = 2x + 1 and y = 2x + 4 have?", [
          c("None, because the lines are parallel.", true, "Both lines have gradient 2 but different intercepts, so they never meet and there is no solution."),
          c("One, because they cross.", false, "Equal gradients make the lines parallel, so they never cross. There is no solution."),
          c("Infinitely many, because the gradients match.", false, "Matching gradients alone makes the lines parallel. Their different intercepts mean they never meet."),
          c("Two, because they are straight lines.", false, "Two straight lines meet at most once; these are parallel and never meet, so there is no solution."),
        ]),
      },
    ],
    summary: [
      "Can you explain why one linear equation with two unknowns does not fix a single pair?",
      "Can you solve simultaneous equations by elimination, scaling an equation when needed?",
      "Can you solve simultaneous equations by substitution when y is given as an expression?",
      "Can you interpret a solution as the intersection of two lines?",
      "Can you distinguish one solution from no solution or infinitely many and check the pair in both equations?",
    ],
  },

  "sim-equations-quad": {
    hook:
      "A straight ramp is y = x + 3 and a curved bank is y = x² + 1. Where do the two graphs meet?",
    why:
      "A line and a quadratic meet at most twice. Substituting the line into the quadratic gives a quadratic in x whose discriminant and roots decide whether there are two points, one tangent point or none.",
    sections: [
      {
        heading: "Substitution turns two equations into one quadratic",
        paragraphs: [
          "Rearrange the line, because it has no squared term, and substitute it for y in the quadratic. For y = x + 3 and y = x² + 1, replacing y gives x + 3 = x² + 1, so y has gone and one equation in x remains. Collect every term on one side before solving: subtracting x and 3 from both sides gives x² − x − 2 = 0.",
          "Factorising gives (x − 2)(x + 1) = 0, so the roots are x = 2 or x = −1. These roots are the x-coordinates of the crossings, not the final answer, because a point on a graph has two coordinates.",
        ],
        keyTerms: ["substitute", "quadratic", "roots"],
        question: "What are the x-coordinates of the intersections of y = x + 3 and y = x² + 1?",
        choices: [
          c("x = 2 or x = −1", true, "Substituting gives x² − x − 2 = 0, which factorises as (x − 2)(x + 1) = 0, so x = 2 or x = −1."),
          c("x = −2 or x = 1", false, "These have the wrong signs: (x − 2)(x + 1) gives x = 2 and x = −1, not −2 and 1."),
          c("x = 2 or x = 1", false, "Check x = 1 in x² − x − 2: 1 − 1 − 2 = −2, not 0. The second root is x = −1."),
          c("x = 3 or x = 1", false, "3 and 1 are the coefficients from the equations, not roots. Solving x² − x − 2 = 0 gives x = 2 or x = −1."),
        ],
        why: "Substituting x + 3 for y gives x² − x − 2 = 0, which factorises to (x − 2)(x + 1) = 0.",
        rule: "Substitute the linear expression into the quadratic, collect every term on one side, and solve the resulting quadratic for x.",
        formula: {
          notation: "y = x + 3 and y = x² + 1\nx + 3 = x² + 1\nx² − x − 2 = 0\n(x − 2)(x + 1) = 0 → x = 2 or x = −1",
          meaning: "Both expressions equal y, so they equal each other. A quadratic must equal zero before factorising, so move every term to one side.",
          example: "In x² − x − 2 = 0, subtracting x and 3 from both sides changes every term. The two roots are only the x-coordinates of the crossings, not the points.",
        },
        quickGo: q("Which quadratic comes from y = x + 6 and y = x²?", [
          c("x² − x − 6 = 0", true, "Setting x + 6 = x² and collecting on one side gives x² − x − 6 = 0."),
          c("x² + x − 6 = 0", false, "This moves x to the wrong side. x + 6 = x² becomes x² − x − 6 = 0."),
          c("x² − x + 6 = 0", false, "Subtracting 6 from both sides gives −6, not +6. The equation is x² − x − 6 = 0."),
          c("x² − 6 = 0", false, "This drops the −x term. Setting x + 6 = x² gives x² − x − 6 = 0."),
        ]),
      },
      {
        heading: "Each x becomes a point through the line",
        paragraphs: [
          "Substitute each x-value into the simpler equation, which is the line, to get the coordinates of each intersection. For x = 2, y = 2 + 3 = 5 gives (2, 5); for x = −1, y = −1 + 3 = 2 gives (−1, 2). Keep each x with its own y: (2, 5) uses the root x = 2, and it is not (2, 2) or (−1, 5).",
          "Check each point in both original equations. For (2, 5): 5 = 2 + 3 and 5 = 2² + 1; for (−1, 2): 2 = −1 + 3 and 2 = (−1)² + 1. The check catches a sign error or a lost root, because a point on the line alone is not a crossing.",
        ],
        keyTerms: ["coordinates", "intersection", "substitute"],
        question: "Find the two intersection points of y = x + 3 and y = x² + 1.",
        choices: [
          c("(2, 5) and (−1, 2)", true, "The roots x = 2 and x = −1 give y = 5 and y = 2 through y = x + 3, so the points are (2, 5) and (−1, 2)."),
          c("(2, 2) and (−1, 5)", false, "The y-values are paired with the wrong x. y = x + 3 gives 5 for x = 2 and 2 for x = −1."),
          c("(2, 5) and (1, 2)", false, "The second root is x = −1, not 1. Substituting x = −1 into y = x + 3 gives y = 2."),
          c("(5, 2) and (2, −1)", false, "These swap x and y. The roots are x = 2 and x = −1, giving points (2, 5) and (−1, 2)."),
        ],
        why: "Substitute x = 2 and x = −1 into y = x + 3 to get y = 5 and y = 2, giving (2, 5) and (−1, 2).",
        rule: "To convert each x-root into an intersection point, substitute it into the line to find its own matching y-coordinate.",
        formula: {
          notation: "x = 2 → y = 2 + 3 = 5 → (2, 5)\nx = −1 → y = −1 + 3 = 2 → (−1, 2)\ncheck (2, 5): 2 + 3 = 5 and 2² + 1 = 5 ✓\ncheck (−1, 2): −1 + 3 = 2 and (−1)² + 1 = 2 ✓",
          meaning: "Each root gives an x-coordinate, and the line gives its matching y. The pair is a solution only if it satisfies both original equations.",
          example: "Using the line is easier than squaring each root again. Writing x = −1 → y = 2 keeps the pairing clear and avoids mixing the y-values up.",
        },
        quickGo: q("What are the intersection points of y = x + 2 and y = x²?", [
          c("(2, 4) and (−1, 1)", true, "x + 2 = x² gives x² − x − 2 = 0, so x = 2 or x = −1. The line gives y = 4 and y = 1."),
          c("(2, 1) and (−1, 4)", false, "The y-values are paired with the wrong x. x = 2 gives y = 4 and x = −1 gives y = 1."),
          c("(2, 4) and (1, 1)", false, "The second root is x = −1, not 1. The points are (2, 4) and (−1, 1)."),
          c("(−2, 0) and (1, 3)", false, "Check in y = x²: (−2)² = 4, not 0, and 1² = 1, not 3. Neither point lies on the parabola."),
        ]),
      },
      {
        heading: "The discriminant counts the crossings",
        paragraphs: [
          "A line and a quadratic cross twice, touch once or miss. After substitution, the discriminant b² − 4ac reports which case is real. For x² − x − 2 = 0 it is (−1)² − 4(1)(−2) = 9, positive, so there are two distinct crossings.",
          "When the discriminant is zero the quadratic has one repeated root and the line is a tangent: y = 2x − 3 and y = x² − 4x + 6 give x² − 6x + 9 = 0 with discriminant 36 − 36 = 0 and root x = 3, giving the single point (3, 3). When the discriminant is negative there are no real roots: y = x + 1 and y = x² + 2 give x² − x + 1 = 0 with discriminant 1 − 4 = −3, so the line misses the parabola.",
        ],
        keyTerms: ["discriminant", "tangent", "repeated root"],
        question: "How many real intersection points do y = 2x − 3 and y = x² − 4x + 6 have?",
        choices: [
          c("One tangent point.", true, "Substitution gives x² − 6x + 9 = 0 with discriminant 36 − 36 = 0, so there is one repeated root and one tangent point."),
          c("Two distinct points.", false, "The discriminant is 36 − 36 = 0, not positive. That gives one repeated root and a single tangent point."),
          c("No real points.", false, "The discriminant is 0, which gives one tangent point. No real points would need a negative discriminant."),
          c("Infinitely many.", false, "A line and a parabola cannot coincide in infinitely many points; here the discriminant is 0, giving one point."),
        ],
        why: "Substitution gives x² − 6x + 9 = 0, whose discriminant is 36 − 36 = 0, so the line touches the curve at one point.",
        rule: "For the quadratic formed after substitution, a positive discriminant gives two intersection points, zero gives one tangent point, and a negative discriminant gives none.",
        formula: {
          notation: "x² − x − 2 = 0: b² − 4ac = (−1)² − 4(1)(−2) = 9 > 0 → two points\nx² − 6x + 9 = 0: 36 − 36 = 0 → one tangent point\nx² − x + 1 = 0: 1 − 4 = −3 < 0 → no real point",
          meaning: "The discriminant b² − 4ac tells you how many real roots the substituted quadratic has, and therefore how many real crossings the graphs have, before you solve.",
          example: "The tangent case x² − 6x + 9 = (x − 3)² has x = 3 as a repeated root. The line gives y = 2(3) − 3 = 3, so the single point is (3, 3).",
        },
        quickGo: q("How many real intersection points do y = x and y = x² + 4 have?", [
          c("No real intersection points.", true, "Substitution gives x² − x + 4 = 0 with discriminant 1 − 16 = −15, which is negative, so there are no real roots."),
          c("One tangent point.", false, "A tangent point needs discriminant 0. Here the discriminant is −15, so the line misses the parabola."),
          c("Two distinct intersection points.", false, "The discriminant is negative, not positive, so there are no real intersections."),
          c("Infinitely many intersection points.", false, "The line and parabola are different curves and the discriminant is negative, so there are no real intersections."),
        ]),
      },
      {
        heading: "Do not lose a root by dividing",
        paragraphs: [
          "Some substitutions give a quadratic with no constant term. For y = x and y = x², substituting gives x = x², so x² − x = 0. Factorising gives x(x − 1) = 0, so x = 0 or x = 1, giving the points (0, 0) and (1, 1).",
          "Dividing both sides of x = x² by x leaves only x = 1 and deletes the crossing at (0, 0). Dividing by a variable is safe only when it cannot be zero, so move every term to one side and factorise. A repeated root is not a lost root: (x − 3)² = 0 has two equal roots, x = 3 and x = 3, describing one point.",
        ],
        keyTerms: ["factorise", "root", "repeated root"],
        question: "How many points solve y = x and y = x²?",
        choices: [
          c("Two: (0, 0) and (1, 1).", true, "x = x² becomes x² − x = x(x − 1) = 0, giving x = 0 or x = 1 and the points (0, 0) and (1, 1)."),
          c("One: (1, 1).", false, "This loses the origin by dividing by x. Factorising x² − x = x(x − 1) keeps x = 0 as well."),
          c("One: (0, 0).", false, "(1, 1) also satisfies both equations. The two points are (0, 0) and (1, 1)."),
          c("None.", false, "Both (0, 0) and (1, 1) satisfy y = x and y = x², so there are two solutions."),
        ],
        why: "x² − x = x(x − 1) = 0 gives x = 0 and x = 1, so both (0, 0) and (1, 1) are solutions.",
        rule: "Never divide both sides of an equation by a variable that could be zero; move all terms to one side and factorise to keep every root.",
        formula: {
          notation: "y = x and y = x² → x = x² → x² − x = 0 → x(x − 1) = 0\nx = 0 → y = 0 → (0, 0)\nx = 1 → y = 1 → (1, 1)\n(x − 3)² = 0 → repeated root x = 3 → one point",
          meaning: "Factorising keeps every root, including x = 0. Dividing by x assumes x is non-zero and can delete a valid intersection point.",
          example: "Dividing x = x² by x gives x = 1 only, losing (0, 0). Moving terms to get x(x − 1) = 0 keeps both roots.",
        },
        quickGo: q("How many intersection points do y = 2x and y = x² have?", [
          c("Two: (0, 0) and (2, 4).", true, "2x = x² gives x² − 2x = x(x − 2) = 0, so x = 0 or x = 2 and the points are (0, 0) and (2, 4)."),
          c("One: (2, 4).", false, "This loses (0, 0) by dividing by x. Factorising x(x − 2) = 0 keeps both roots."),
          c("One: (0, 0).", false, "(2, 4) also satisfies y = 2x and y = x². There are two intersection points."),
          c("None.", false, "(0, 0) and (2, 4) both satisfy 2x = x², so there are two intersections."),
        ]),
      },
      {
        heading: "Read the answer as a statement about the graph",
        paragraphs: [
          "Each intersection is a solution that lies on both graphs. Two points mean the line cuts the parabola twice, one point means it is tangent, and no real point means the line misses. The discriminant tells you the count before you solve. A line cannot cut a parabola three times: substitution gives a quadratic, and a quadratic has at most two real roots.",
          "In a modelling question the coordinates need meaning. If x is time and y is height, a negative x may be outside the real situation; reject that root with a reason. Rejecting a root is not the same as losing one: the algebra found it, and the context ruled it out.",
        ],
        keyTerms: ["tangent", "discriminant", "intersection"],
        question: "How many times can a straight line meet a parabola?",
        choices: [
          c("At most twice.", true, "Substitution gives a quadratic in x, which has at most two real roots, so the graphs meet at most twice."),
          c("Exactly twice.", false, "The line can also touch at one tangent point or miss completely. Two is the maximum, not a promise."),
          c("At most three times.", false, "Substitution gives a quadratic, not a cubic. A quadratic has at most two real roots, so at most two meetings."),
          c("Exactly once.", false, "A line can cut a parabola at two points, touch at one, or miss. It is not always once."),
        ],
        why: "Substituting the line into the parabola gives a quadratic with at most two real roots, so at most two intersection points.",
        rule: "A line and a parabola meet at most twice, because substitution gives a quadratic with at most two real roots; the discriminant tells which case applies.",
        formula: {
          notation: "discriminant > 0 → 2 distinct roots → line cuts curve twice\ndiscriminant = 0 → 1 repeated root → tangent, one point\ndiscriminant < 0 → no real roots → no real intersection\nquadratic has at most 2 real roots → line meets parabola at most twice",
          meaning: "The number of real roots of the substituted quadratic equals the number of real intersection points. A repeated root counts one point, not two.",
          example: "The tangent example x² − 6x + 9 = 0 has a repeated root x = 3 and only one point (3, 3). In a model, a root outside the situation is rejected with a reason, not forgotten.",
        },
        quickGo: q("The line y = 5 meets y = x² + 1 at two points. How many real roots does the substituted quadratic have?", [
          c("Two distinct real roots.", true, "5 = x² + 1 gives x² − 4 = 0, so x = 2 or x = −2: two distinct real roots and two points."),
          c("One repeated real root.", false, "x² − 4 = 0 has two different roots, 2 and −2, not a repeated root. One repeated root would be a tangent."),
          c("No real roots.", false, "x² − 4 = 0 solves to x = 2 or x = −2, so there are two real roots."),
          c("Three real roots.", false, "The substituted equation x² − 4 = 0 is quadratic, so it has at most two real roots."),
        ]),
      },
    ],
    summary: [
      "Can you substitute a line into a quadratic and rearrange to a quadratic in x?",
      "Can you find both roots of the resulting quadratic without losing one?",
      "Can you turn each x-value into its own coordinate pair using the line?",
      "Can you check each intersection point in both original equations?",
      "Can you use the discriminant to decide whether there are two, one or no intersections?",
      "Can you interpret intersections and rejected roots in the context of a graph or model?",
    ],
  },
};
