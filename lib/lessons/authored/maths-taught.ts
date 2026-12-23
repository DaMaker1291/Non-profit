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
          "To test a fraction against one half, double the numerator and compare the result with the denominator. For 3/8, doubling 3 gives 6, which is less than 8, so 3/8 is below one half. This works when the denominator is positive, and it gives a quick check before converting fractions to compare them. To add fractions with the same denominator, add only the top numbers. One half plus one half is two halves, which is one whole, not two quarters, because the pieces stay the same size.",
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

  functions: {
    hook:
      "A vending machine gives one item for each code. Type the same code twice and you get the same item. A function works like that: each allowed input has exactly one output. For f(x) = 2x + 3, does f(4) mean f times 4, or the output when the input is 4?",
    why:
      "Function notation is the language of rules, graphs and later calculus. Reading the bracket as an input slot makes substitution, composition and inverses reliable. Domain and range state the limits that keep a model honest.",
    sections: [
      {
        heading: "The bracket is the input, not a multiplication",
        paragraphs: [
          "The statement f(x) = 2x + 3 defines a rule. To find f(4), put 4 everywhere the rule has x. So f(4) = 2(4) + 3 = 11. The brackets around the 4 are function notation: they mark the input and do not mean multiply. Writing f × 4 would be a different operation.",
          "The same substitution works when the input is an expression. f(x + 1) means put the whole of x + 1 where the rule has x. Then f(x + 1) = 2(x + 1) + 3 = 2x + 2 + 3 = 2x + 5, not f(x) + 1 = 2x + 4. The function acts on the whole bracket, so the 1 is doubled as well. For f(x) = x², f(x + 2) = (x + 2)² = x² + 4x + 4, not x² + 4.",
        ],
        keyTerms: ["function notation", "input", "substitution"],
        question: "For f(x) = 3x − 1, what is f(4)?",
        choices: [
          c("11", true, "Put 4 in place of x: 3(4) − 1 = 12 − 1 = 11."),
          c("13", false, "This adds 1 instead of subtracting it: 3(4) + 1 = 13. The rule is 3x − 1."),
          c("9", false, "This works out 3(4 − 1) = 9, subtracting before multiplying. Multiply 3 by 4 first, then subtract 1."),
          c("7", false, "This adds 3 and 4. The rule multiplies the input by 3: 3(4) − 1 = 11."),
        ],
        why: "Substituting 4 for x gives 3(4) − 1 = 11. The bracket marks the input; it does not mean multiply f by 4.",
        rule: "A function replaces every x in its rule with the whole input inside the bracket, so f(x + 1) is not f(x) + 1.",
        formula: {
          notation: "f(x) = 2x + 3\nf(4) = 2(4) + 3 = 11\nf(x + 1) = 2(x + 1) + 3 = 2x + 5\nf(x) + 1 = 2x + 4",
          meaning: "The whole bracket replaces x. Expanding multiplies both terms inside the bracket by 2.",
          example: "For g(x) = x², g(x + 2) = (x + 2)² = x² + 4x + 4. The cross term 4x appears because the whole bracket is squared.",
        },
        quickGo: q("For f(x) = 4x + 5, what is f(2)?", [
          c("13", true, "4(2) + 5 = 8 + 5 = 13."),
          c("9", false, "This adds 4 and 5, ignoring the input 2. Multiply 4 by 2 first to get 8, then add 5."),
          c("28", false, "This computes 4(2 + 5) = 28, adding before multiplying. The rule multiplies x by 4 first: 4(2) + 5 = 13."),
          c("3", false, "This subtracts 5 from 8. The rule adds 5: 8 + 5 = 13."),
        ]),
      },
      {
        heading: "Composition is a row of machines, read inside out",
        paragraphs: [
          "The composite g(f(x)) means do f first, then feed the result into g. With f(x) = 2x + 3 and g(x) = x², f(2) = 7, so g(f(2)) = g(7) = 49. The inner function runs first because its output becomes the outer input.",
          "The other order usually gives a different answer: f(g(2)) = f(4) = 11, not 49. Composition does not generally commute. You can form an algebraic composite before choosing a number: g(f(x)) = g(2x + 3) = (2x + 3)². Keep the whole inner expression in the outer slot, and expand only if the question asks.",
        ],
        keyTerms: ["composite", "inner function", "outer input", "commute"],
        question: "With f(x) = x + 1 and g(x) = 3x, what is g(f(2))?",
        choices: [
          c("9", true, "Work from inside out: f(2) = 3, then g(3) = 3 × 3 = 9."),
          c("7", false, "This computes f(g(2)): g(2) = 6, then f(6) = 7. The order is reversed."),
          c("6", false, "This stops at g(2) = 6. The outer function g must act on f(2) = 3, giving 9."),
          c("4", false, "This applies f twice instead of feeding f(2) = 3 into g: g(3) = 9."),
        ],
        why: "Work from inside out: f(2) = 2 + 1 = 3, then g(3) = 3 × 3 = 9.",
        rule: "In a composite function the inner function runs first, so g(f(x)) and f(g(x)) are usually different.",
        formula: {
          notation: "f(x) = 2x + 3, g(x) = x²\ng(f(2)) = g(7) = 49\nf(g(2)) = f(4) = 11\ng(f(x)) = (2x + 3)²",
          meaning: "The output of the inner function is the input of the outer function. Swapping the order changes which machine runs first.",
          example: "g(f(x)) = (2x + 3)² keeps the whole of 2x + 3 inside the bracket. Expanding gives 4x² + 12x + 9.",
        },
        quickGo: q("With p(x) = x² and q(x) = x − 1, what is p(q(5))?", [
          c("16", true, "q(5) = 5 − 1 = 4, then p(4) = 4² = 16."),
          c("24", false, "This computes q(p(5)) = 25 − 1 = 24, applying the functions in the wrong order. q runs first."),
          c("8", false, "This doubles 5 − 1 = 4 instead of squaring it: p(4) = 4² = 16."),
          c("26", false, "This computes p(5) + 1 = 26 instead of p(5 − 1) = 16."),
        ]),
      },
      {
        heading: "An inverse runs the machine backwards",
        paragraphs: [
          "The inverse function f⁻¹ undoes f. If f(4) = 11, then f⁻¹(11) = 4. To find it, write y = f(x), swap x and y, then solve for the new y. For f(x) = 2x + 3: y = 2x + 3 becomes x = 2y + 3, so x − 3 = 2y and y = (x − 3)/2. Thus f⁻¹(x) = (x − 3)/2.",
          "The notation f⁻¹(x) does not mean 1/f(x). The reciprocal 1/(2x + 3) is a different function. Composition is the test: f(f⁻¹(x)) = 2((x − 3)/2) + 3 = x, and f⁻¹(f(x)) = ((2x + 3) − 3)/2 = x. A claimed inverse that fails either test is not the inverse.",
        ],
        keyTerms: ["inverse function", "reciprocal", "composition"],
        question: "For f(x) = 2x + 3, what is f⁻¹(11)?",
        choices: [
          c("4", true, "f⁻¹(11) asks which input gives 11. Solve 2x + 3 = 11 to get 2x = 8 and x = 4."),
          c("25", false, "This is f(11) = 25, not the inverse. The inverse asks which input gives 11."),
          c("1/25", false, "This is 1/f(11), the reciprocal, not the inverse function."),
          c("22", false, "This doubles 11. The inverse must undo the rule, so solve 2x + 3 = 11 to get x = 4."),
        ],
        why: "f⁻¹(11) asks which input gives 11: 2x + 3 = 11 gives x = 4.",
        rule: "An inverse undoes a function: swap x and y, solve for y, and check both compositions return x.",
        formula: {
          notation: "f(x) = 2x + 3 → y = 2x + 3\nswap: x = 2y + 3\nx − 3 = 2y → y = (x − 3)/2\nf(f⁻¹(x)) = 2((x − 3)/2) + 3 = x\nf⁻¹(f(x)) = ((2x + 3) − 3)/2 = x",
          meaning: "Swapping x and y exchanges the roles of input and output. Solving for the new y gives the rule that undoes the original function.",
          example: "f(4) = 11, so f⁻¹(11) = 4. The reciprocal 1/(2(11) + 3) = 1/25 does not return the input.",
        },
        quickGo: q("For f(x) = 5x − 2, what is f⁻¹(x)?", [
          c("(x + 2)/5", true, "Write x = 5y − 2, then x + 2 = 5y, so y = (x + 2)/5."),
          c("1/(5x − 2)", false, "This is the reciprocal, not the inverse. Undo the operations: add 2, then divide by 5."),
          c("5x + 2", false, "This changes the sign but does not divide by 5. Undo ×5 and −2 in reverse order: add 2, then divide by 5."),
          c("(x − 2)/5", false, "This subtracts 2 instead of adding it. To undo −2, add 2 before dividing by 5."),
        ]),
      },
      {
        heading: "Domain and range are part of the rule",
        paragraphs: [
          "The domain is the set of inputs a function accepts; the range is the set of outputs it gives. For f(x) = 1/(x − 5), the denominator cannot be zero, so x = 5 is excluded and the domain is all real numbers except 5. For f(x) = √(x + 3), the root cannot be negative, so x + 3 ≥ 0 and x ≥ −3.",
          "On a graph, the domain is the horizontal spread and the range is the vertical spread. The vertical line test asks whether any input has two outputs: a vertical line that crosses twice means the rule is not a function. The horizontal line test asks about the inverse: if a horizontal line crosses twice, two inputs share an output and the inverse cannot choose one. For f(x) = x², f(2) = f(−2) = 4, so restrict the domain to x ≥ 0 to make the inverse √x a function.",
        ],
        keyTerms: ["domain", "range", "vertical line test", "horizontal line test"],
        question: "What is the domain of f(x) = √(x − 4)?",
        choices: [
          c("x ≥ 4", true, "The expression under the root must be at least zero: x − 4 ≥ 0, so x ≥ 4."),
          c("x > 4", false, "x = 4 is allowed because √0 = 0 is defined. Include 4."),
          c("x ≥ −4", false, "Check the inequality: x − 4 ≥ 0 gives x ≥ 4, not x ≥ −4."),
          c("All real numbers", false, "A square root of a negative number is not real, so x < 4 must be excluded."),
        ],
        why: "The expression under the square root must be at least zero: x − 4 ≥ 0, so x ≥ 4.",
        rule: "The domain lists the allowed inputs and the range lists the outputs; exclude values that make a denominator zero or a square-root argument negative.",
        formula: {
          notation: "f(x) = 1/(x − 5): x ≠ 5\nf(x) = √(x + 3): x + 3 ≥ 0 → x ≥ −3\nf(x) = x² on x ≥ 0: range y ≥ 0, inverse √x\nvertical line test: one output per input",
          meaning: "A denominator cannot be zero and a square-root argument cannot be negative. A restricted domain can make a function one-to-one so its inverse is also a function.",
          example: "The graph of y = x² passes the vertical line test, so it is a function, but fails the horizontal line test at y = 4 because x = 2 and x = −2 share that output.",
        },
        quickGo: q("What is the domain of f(x) = 1/(x + 2)?", [
          c("x ≠ −2", true, "The denominator is zero when x + 2 = 0, so x = −2 is excluded."),
          c("x ≠ 2", false, "The denominator is zero when x = −2, not x = 2. Solve x + 2 = 0."),
          c("x ≥ −2", false, "This is the restriction for a square root. A denominator only excludes the value that makes it zero."),
          c("All real numbers", false, "At x = −2 the denominator is zero, so −2 must be excluded."),
        ]),
      },
      {
        heading: "Functions describe relationships, not only formulas",
        paragraphs: [
          "A function can be given as a formula, a table, a graph or a rule in words. Each allowed input must have exactly one output. A table of train fares by destination is a function when each destination has exactly one fare. A graph is a function when it passes the vertical line test, and the notation f(x) names the output rather than one particular formula.",
          "In a model, the domain is often narrower than the algebra. A cost function C(n) = 3n + 20 fits whole numbers of items, not n = −4 or n = 2.5; the formula can be evaluated there, but the model cannot. The range follows from the domain and the rule: for f(x) = x² with x ≥ 0, the range is y ≥ 0. A one-to-one function has an inverse on its domain.",
        ],
        keyTerms: ["vertical line test", "domain", "range", "one-to-one"],
        question: "A table gives each student one test score. Is the table a function from student to score?",
        choices: [
          c("Yes, because each student has exactly one score.", true, "Every input (student) has exactly one output (score), so the table is a function."),
          c("No, because several students can have the same score.", false, "Two inputs sharing an output is allowed. A function fails only when one input has two outputs."),
          c("No, because a function must be a formula.", false, "A table or graph can define a function as long as each input has exactly one output."),
          c("Only if all the scores are different.", false, "Different students may share a score; each student still has one output."),
        ],
        why: "Each student (input) has exactly one score (output), so the table defines a function.",
        rule: "A function gives exactly one output for each allowed input, whether it is shown as a formula, table, graph or rule in words.",
        formula: {
          notation: "C(n) = 3n + 20: n = 0, 1, 2, …\nC(4) = 3(4) + 20 = 32\nC(2.5) = 27.5 (formula works, model does not)\nf(x) = x², x ≥ 0 → range y ≥ 0",
          meaning: "The algebra may work for values the real model cannot use. State the domain and range that fit the situation.",
          example: "A taxi fare C(n) = 3n + 20 only makes sense for whole numbers of kilometres n; negative or fractional values are outside the model.",
        },
        quickGo: q("A graph passes the vertical line test. What does that tell you?", [
          c("Every input has at most one output, so it is a function.", true, "That is what the vertical line test checks: no vertical line meets the graph twice."),
          c("Every output has at most one input, so its inverse is a function.", false, "That is the horizontal line test. The vertical test only checks that each input has one output."),
          c("The graph is a straight line.", false, "The vertical line test applies to any shape; passing it does not imply a straight line."),
          c("The graph must pass through the origin.", false, "The test only checks outputs for each input, not where the graph crosses the axes."),
        ]),
      },
    ],
    summary: [
      "Can you evaluate a function and substitute an expression into the input bracket?",
      "Can you apply composite functions in the correct order and explain why the order matters?",
      "Can you find an inverse function by swapping x and y, and check it by composition?",
      "Can you explain why f⁻¹(x) is not the reciprocal 1/f(x)?",
      "Can you state the domain and range and apply the vertical and horizontal line tests?",
      "Can you explain why a function needs a restricted domain for an inverse, and state a sensible domain for a model?",
    ],
  },

  "trig-ratios": {
    hook:
      "A ladder leans on a wall. Its foot is 2.1 m from the wall and the ladder is 6 m long. How high does it reach, and how steep is it? Could you find both from one ratio linked to the angle at the ground?",
    why:
      "Right triangles appear in ramps, roofs, maps and waves. For a fixed angle, every right triangle is a scaled copy, so a ratio of two sides depends only on the angle. Similar triangles explain why the three ratios work for every right triangle.",
    sections: [
      {
        heading: "Similar triangles make the ratios constant",
        paragraphs: [
          "Two right triangles with the same acute angle are similar: one is an enlargement of the other. Every side of the large triangle is the same multiple of the small one, and that multiplier cancels inside a ratio. In a 3-4-5 triangle, opposite ÷ hypotenuse is 3/5 for the angle facing the side of length 3; in a 6-8-10 triangle it is 6/10 = 3/5. So the ratio depends on the angle, not the size.",
          "Each ratio needs one right triangle and one chosen acute angle. The hypotenuse is opposite the right angle and is always the longest side. The opposite side faces the chosen angle and does not touch it. The adjacent side touches the angle but is not the hypotenuse. Mark the angle first, then name the sides from it; turning the triangle moves the labels with the angle.",
        ],
        keyTerms: ["similar", "hypotenuse", "opposite side", "adjacent side", "acute angle"],
        question: "In a right triangle, which side is the hypotenuse?",
        choices: [
          c("The side opposite the right angle.", true, "The hypotenuse faces the right angle and is always the longest side."),
          c("The side opposite the chosen acute angle.", false, "That is the opposite side. The hypotenuse faces the right angle."),
          c("The side touching the chosen acute angle.", false, "The adjacent side touches the angle, but the hypotenuse faces the right angle."),
          c("The shortest side.", false, "The hypotenuse is always the longest side because it faces the largest angle."),
        ],
        why: "The hypotenuse is opposite the right angle and is always the longest side.",
        rule: "For a fixed acute angle, the ratios of sides in a right triangle are constant because every such triangle is similar.",
        formula: {
          notation: "same acute angle θ: triangles 5-12-13 and 10-24-26\nshort side ÷ hypotenuse: 5/13 = 10/26 ≈ 0.385\nhypotenuse faces the right angle\nopposite faces θ; adjacent touches θ",
          meaning: "Multiplying every side by the same factor leaves the ratio unchanged. That shared ratio depends only on the angle.",
          example: "The 5-12-13 triangle doubled gives 10-24-26. The angle facing the short side has opposite ÷ hypotenuse = 5/13 in the first triangle and 10/26 = 5/13 in the second.",
        },
        quickGo: q("A right triangle has sides 6 cm, 8 cm and 10 cm, with a right angle between the 6 cm and 8 cm sides. What is sin θ for the angle facing the 6 cm side?", [
          c("3/5", true, "The side opposite θ is 6 cm and the hypotenuse is 10 cm, so sin θ = 6/10 = 3/5."),
          c("4/5", false, "This uses the 8 cm adjacent side over the hypotenuse: cos θ = 8/10 = 4/5."),
          c("6/8", false, "This is opposite ÷ adjacent, tan θ = 6/8 = 3/4, not sin θ."),
          c("10/6", false, "This is hypotenuse ÷ opposite, the reciprocal of sin θ. Sine is opposite ÷ hypotenuse = 6/10 = 3/5."),
        ]),
      },
      {
        heading: "SOH-CAH-TOA picks one of three side pairs",
        paragraphs: [
          "Sine compares the opposite side with the hypotenuse: sin θ = opposite/hypotenuse. Cosine compares the adjacent side with the hypotenuse: cos θ = adjacent/hypotenuse. Tangent compares opposite with adjacent: tan θ = opposite/adjacent. SOH-CAH-TOA names those three pairs; choose the ratio that connects the two sides in the question.",
          "Mark the known side and the side you need. Opposite and hypotenuse means sine, adjacent and hypotenuse means cosine, and opposite and adjacent means tangent. A ratio that uses a side the question never mentions is the wrong choice, even if the arithmetic is right. The angle must be an acute angle, not the right angle; redraw the triangle with the chosen angle marked if the labels are unclear.",
        ],
        keyTerms: ["sine", "cosine", "tangent", "SOH-CAH-TOA"],
        question: "A right triangle has a 30° angle. The side opposite the 30° angle is 5 cm and the hypotenuse is 10 cm. Which ratio equals 5/10?",
        choices: [
          c("sin 30°", true, "Sine is opposite ÷ hypotenuse = 5/10, so 5/10 = sin 30°."),
          c("cos 30°", false, "Cosine uses adjacent ÷ hypotenuse. The 5 cm side faces the 30° angle, so it is opposite."),
          c("tan 30°", false, "Tangent uses opposite ÷ adjacent; the adjacent side is not 10 cm, the hypotenuse is."),
          c("sin 60°", false, "The ratio 5/10 = 1/2 is sin 30°, not sin 60° (which is √3/2)."),
        ],
        why: "The 5 cm side is opposite the 30° angle and 10 cm is the hypotenuse, so 5/10 = sin 30°.",
        rule: "Choose sine for opposite and hypotenuse, cosine for adjacent and hypotenuse, and tangent for opposite and adjacent.",
        formula: {
          notation: "sin θ = opposite/hypotenuse\ncos θ = adjacent/hypotenuse\ntan θ = opposite/adjacent\nopposite 7, hypotenuse 25 → sin θ = 7/25",
          meaning: "SOH-CAH-TOA links each ratio to one pair of sides. Pick the pair that matches the known and wanted sides.",
          example: "If the adjacent side is 24 and the hypotenuse is 25, cos θ = 24/25. If the opposite side is 7 and the adjacent is 24, tan θ = 7/24.",
        },
        quickGo: q("In a right triangle with acute angle θ, the side adjacent to θ is 9 cm and the hypotenuse is 12 cm. Which ratio is cos θ?", [
          c("9/12", true, "Cosine is adjacent ÷ hypotenuse = 9/12."),
          c("12/9", false, "This is hypotenuse ÷ adjacent, the reciprocal. Cosine is adjacent ÷ hypotenuse = 9/12."),
          c("opposite/12", false, "This is sine: opposite ÷ hypotenuse, not cosine."),
          c("9/opposite", false, "This is adjacent ÷ opposite, the reciprocal of tangent. Cosine is adjacent ÷ hypotenuse = 9/12."),
        ]),
      },
      {
        heading: "Rearrange before you substitute",
        paragraphs: [
          "A trig equation is an equation like any other. For sin 35° = x/12, multiply both sides by 12 to get x = 12 sin 35° ≈ 6.88. For cos 62° = 15/x, the unknown is underneath: multiply by x and divide by cos 62° to get x = 15/cos 62° ≈ 31.95. For tan 40° = 7/x, the same steps give x = 7/tan 40°. Isolate the unknown first, then evaluate.",
          "Substituting numbers before rearranging hides mistakes. Writing x = sin 35°/12 divides when the equation requires multiplication, so the answer is far too small. Keep the full calculator value until the final rounding: rounding sin 35° to 0.57 gives 6.84 instead of 6.88. Both lengths must use the same unit before forming the ratio, and the answer needs that unit.",
        ],
        keyTerms: ["rearranging", "unknown", "sin", "cos"],
        question: "For sin 40° = x/15, which rearrangement gives x?",
        choices: [
          c("x = 15 sin 40°", true, "x is divided by 15, so multiply both sides by 15 to get x = 15 sin 40°."),
          c("x = sin 40° ÷ 15", false, "x is divided by 15, so multiply both sides by 15: x = 15 sin 40°."),
          c("x = 15 ÷ sin 40°", false, "This divides by sin 40° instead of multiplying. The unknown is in the numerator, so multiplication undoes it."),
          c("x = sin 40° − 15", false, "The fraction bar means divide, not subtract. Multiply both sides by 15."),
        ],
        why: "x is divided by 15, so multiply both sides by 15: x = 15 sin 40°.",
        rule: "Rearrange the trig ratio to make the unknown the subject before you substitute and evaluate.",
        formula: {
          notation: "sin 35° = x/12 → x = 12 sin 35° ≈ 6.88\ncos 62° = 15/x → x = 15/cos 62° ≈ 31.95\ntan 40° = 7/x → x = 7/tan 40° ≈ 8.34\nwrong: sin 35°/12 ≈ 0.048",
          meaning: "Multiply to undo a denominator of a known number, and divide when the unknown itself is in the denominator.",
          example: "In cos 62° = 15/x, multiplying by x gives x cos 62° = 15. Dividing by cos 62° leaves x = 15/cos 62°.",
        },
        quickGo: q("For cos 50° = 8/x, which rearrangement gives x?", [
          c("x = 8/cos 50°", true, "Multiply by x and divide by cos 50°: x = 8/cos 50°."),
          c("x = 8 cos 50°", false, "Multiplying by cos 50° puts x on top and gives x cos 50° = 8. Divide instead: x = 8/cos 50°."),
          c("x = cos 50°/8", false, "This divides when the unknown is underneath. Multiply by x and divide by cos 50°."),
          c("x = cos 50° − 8", false, "The fraction bar means divide, not subtract. Rearrange to x = 8/cos 50°."),
        ]),
      },
      {
        heading: "An inverse trig function returns an angle",
        paragraphs: [
          "When two sides are known and the angle is not, the ratio gives a number and the inverse function turns that number back into an angle. If sin θ = 5/13, then θ = sin⁻¹(5/13) ≈ 22.6°. The symbol sin⁻¹ means “the angle whose sine is”; it does not mean 1 divided by sin. Undoing and taking the reciprocal are different operations.",
          "Inverse sine and inverse cosine accept values from −1 to 1, because a right-triangle side ratio cannot exceed 1; sin θ = 1.2 is impossible. Inverse tangent accepts any number, since the two legs can be in any proportion. Check that the result is an acute angle between 0° and 90°. The inverse also recovers an angle from a gradient: a line with gradient 0.7 makes an angle of tan⁻¹(0.7) ≈ 35° with the horizontal.",
        ],
        keyTerms: ["inverse function", "sin⁻¹", "acute angle", "gradient"],
        question: "A right triangle has an opposite side of 4 cm and an adjacent side of 3 cm to an acute angle θ. Which calculation finds θ?",
        choices: [
          c("θ = tan⁻¹(4/3)", true, "Opposite ÷ adjacent gives tan θ = 4/3, so θ = tan⁻¹(4/3)."),
          c("θ = tan⁻¹(3/4)", false, "This puts adjacent over opposite. Tangent is opposite ÷ adjacent = 4/3."),
          c("θ = 1/tan(4/3)", false, "This takes a reciprocal, not an inverse. Use tan⁻¹ to turn the ratio back into an angle."),
          c("θ = sin⁻¹(4/3)", false, "Sine needs opposite ÷ hypotenuse, and 4/3 is greater than 1. Use tangent with opposite and adjacent."),
        ],
        why: "Opposite and adjacent give tan θ = 4/3, so θ = tan⁻¹(4/3).",
        rule: "Use the inverse trig function to turn a side ratio back into an angle; sin⁻¹(x) is not 1/sin(x).",
        formula: {
          notation: "sin θ = 5/13 → θ = sin⁻¹(5/13) ≈ 22.6°\ntan θ = 7/10 = 0.7 → θ = tan⁻¹(0.7) ≈ 35.0°\nhypotenuse 13, opposite 5, adjacent 12\ngradient 1 → tan⁻¹(1) = 45°",
          meaning: "The inverse function answers the question “which angle has this ratio?” and returns an angle in degrees or radians.",
          example: "For a right triangle with opposite 7 and adjacent 10, tan θ = 0.7 and θ ≈ 35.0°. The reciprocal 1/tan(0.7) is a different number, not an angle.",
        },
        quickGo: q("A right triangle has an opposite side of 9 cm and a hypotenuse of 15 cm. Which calculation gives the acute angle θ facing the 9 cm side?", [
          c("θ = sin⁻¹(9/15)", true, "sin θ = opposite ÷ hypotenuse = 9/15, so θ = sin⁻¹(9/15)."),
          c("θ = sin⁻¹(15/9)", false, "This ratio is greater than 1, so it has no real inverse sine. Sine is opposite ÷ hypotenuse = 9/15."),
          c("θ = 1/sin(9/15)", false, "This is a reciprocal, not an inverse. Use sin⁻¹(9/15) to get the angle."),
          c("θ = cos⁻¹(9/15)", false, "The 9 cm side is opposite θ, not adjacent. Use sine: sin⁻¹(9/15)."),
        ]),
      },
      {
        heading: "The calculator's angle mode is part of the answer",
        paragraphs: [
          "Sine, cosine and tangent work in degrees or radians, which are two units for angle. In degree mode, sin 30° = 0.5. In radian mode the calculator reads 30 as 30 radians, which is many turns, and returns about −0.988. That value is right for 30 radians and wrong for the angle in the question.",
          "Check the mode before evaluating. A quick test is sin 30° = 0.5; a value near −0.988 means radian mode. Use degree mode for a question in degrees and radian mode for a question in radians, never mixing the two in one calculation. SOH-CAH-TOA also works only in right triangles: a triangle without a right angle needs the sine rule or cosine rule, so check for a right angle first.",
        ],
        keyTerms: ["degrees", "radians", "degree mode", "radian mode"],
        question: "A calculator in radian mode shows sin 30 ≈ −0.988. What should you do to find sin 30°?",
        choices: [
          c("Switch to degree mode, then evaluate sin 30° = 0.5.", true, "The calculator read 30 radians; in degree mode, sin 30° = 0.5."),
          c("Use −0.988, because the calculator is always right.", false, "The calculator evaluated 30 radians, not 30 degrees. Switch to degree mode."),
          c("Divide −0.988 by 30.", false, "This is not a unit conversion of the angle; switch the calculator to degree mode."),
          c("Use sin⁻¹(−0.988).", false, "That would return an angle whose sine is −0.988, not sin 30°. Change the mode."),
        ],
        why: "The calculator read 30 radians; in degree mode, sin 30° = 0.5.",
        rule: "Check that the calculator is in degree or radian mode to match the angle unit in the question, and use SOH-CAH-TOA only in right triangles.",
        formula: {
          notation: "degree mode: sin 30° = 0.5\nradian mode: sin 30 rad ≈ −0.988\n30° = π/6 rad ≈ 0.524 rad\nright triangle only: SOH-CAH-TOA",
          meaning: "The mode tells the calculator which unit to use for the angle. A radians input is a different angle from the same number of degrees.",
          example: "In degree mode, cos 60° = 0.5. In radian mode, cos 60 ≈ −0.952, because the calculator evaluates 60 radians.",
        },
        quickGo: q("Which triangle can be solved with SOH-CAH-TOA?", [
          c("A triangle with a 90° angle.", true, "SOH-CAH-TOA is defined for right triangles, so one angle must be 90°."),
          c("Any triangle with two known sides.", false, "Without a right angle the opposite and adjacent labels do not fix a pair. Use the sine or cosine rule."),
          c("An equilateral triangle.", false, "Its angles are 60°, with no right angle, so SOH-CAH-TOA does not apply."),
          c("A triangle with sides 7, 8 and 12.", false, "Check 7² + 8² = 113 ≠ 144 = 12², so it is not right-angled."),
        ]),
      },
      {
        heading: "Check the answer against the triangle",
        paragraphs: [
          "The hypotenuse is longer than either leg, so a calculated hypotenuse shorter than a leg means the ratio is upside down. Sine and cosine of an acute angle lie between 0 and 1, so a value outside that range cannot be a side ratio; tangent of an acute angle is positive and large when the opposite side is long. The angles of a right triangle add to 180°, with 90° at the right angle, so the two acute angles add to 90°; if one is 35°, the other is 55°.",
          "Check the units and the wording at the end. A height is a length, an angle is in degrees or radians, and a ratio has no unit. If the question asks for the angle, do not stop at the side; if it asks for a side, do not stop at the ratio. Name what the answer is, add the unit, and round sensibly.",
        ],
        keyTerms: ["hypotenuse", "acute angle", "ratio", "degrees"],
        question: "A right triangle has an angle of 35° and a hypotenuse of 12 cm. A student calculates the side adjacent to 35° as 12/cos 35° ≈ 14.65 cm. What is wrong with the answer?",
        choices: [
          c("The adjacent side must be shorter than the 12 cm hypotenuse, so the ratio is upside down.", true, "The adjacent side is 12 cos 35° ≈ 9.83 cm; a leg cannot be longer than the hypotenuse."),
          c("Nothing is wrong; 14.65 cm is correct.", false, "The adjacent side cannot be longer than the hypotenuse. It is 12 cos 35° ≈ 9.83 cm."),
          c("The unit should be square centimetres.", false, "A side length is in centimetres, not square centimetres. The value 14.65 cm is also too long."),
          c("The angle must be 55° instead.", false, "The other acute angle is 55°, but that does not fix the calculation: adjacent = 12 cos 35° ≈ 9.83 cm."),
        ],
        why: "The adjacent side is 12 cos 35° ≈ 9.83 cm; a leg cannot be longer than the hypotenuse.",
        rule: "Check the answer against the triangle: the hypotenuse is longest, acute sines and cosines are below 1, and the two acute angles add to 90°.",
        formula: {
          notation: "hypotenuse 12 cm, angle 35°\nopposite = 12 sin 35° ≈ 6.88 cm\nadjacent = 12 cos 35° ≈ 9.83 cm\ncheck: 6.88² + 9.83² ≈ 144 = 12²\nacute angles: 35° + 55° = 90°",
          meaning: "The legs are both shorter than the hypotenuse, and their squares add to the hypotenuse square. An angle outside 0° to 90° cannot be the acute angle of a right triangle.",
          example: "In a right triangle with one acute angle 35°, the other acute angle is 90° − 35° = 55°. The side adjacent to 35° is opposite 55°.",
        },
        quickGo: q("A right triangle has hypotenuse 10 cm and an angle of 60°. Which side length is possible for the side adjacent to the 60° angle?", [
          c("5 cm", true, "adjacent = 10 cos 60° = 10 × 0.5 = 5 cm, shorter than the hypotenuse."),
          c("8.66 cm", false, "8.66 cm is 10 sin 60°, the opposite side. The adjacent side is 10 cos 60° = 5 cm."),
          c("10 cm", false, "The hypotenuse is 10 cm and the adjacent side is a leg, which must be shorter: 10 cos 60° = 5 cm."),
          c("12 cm", false, "A leg cannot be longer than the hypotenuse; 10 cos 60° = 5 cm."),
        ]),
      },
    ],
    summary: [
      "Can you explain why the three trig ratios depend only on the angle, not on the size of the triangle?",
      "Can you label opposite, adjacent and hypotenuse from a chosen acute angle and choose the right ratio?",
      "Can you rearrange a trig equation before substituting, especially when the unknown is in the denominator?",
      "Can you use inverse sine, cosine or tangent to find an angle and explain why sin⁻¹(x) is not 1/sin(x)?",
      "Can you check the calculator's angle mode and use SOH-CAH-TOA only in a right triangle?",
      "Can you check a trig answer against the hypotenuse, the acute angles and the units?",
    ],
  },

  "trig-identity": {
    hook:
      "A point moves anticlockwise around a circle of radius 1. Its coordinates are (cos θ, sin θ). At 0° it is at (1, 0); at 90° it is at (0, 1); at 180° it is at (−1, 0). Why do the squares of its coordinates always add to 1, and why does tangent have no value at 90°?",
    why:
      "The unit circle extends sine and cosine from right triangles to every angle. The identities let one ratio replace another, the exact values avoid a calculator, and the graphs show why a trig equation can have two answers in one turn.",
    sections: [
      {
        heading: "The unit circle extends the triangle ratios to every angle",
        paragraphs: [
          "A unit circle has its centre at the origin and radius 1. Start at (1, 0) and turn anticlockwise by θ; the point you reach has coordinates (cos θ, sin θ). So at 0°, cos 0° = 1 and sin 0° = 0; at 90°, cos 90° = 0 and sin 90° = 1; at 180°, cos 180° = −1 and sin 180° = 0. These values agree with right-triangle ratios in the first quadrant and also cover angles no right triangle can show.",
          "The x-coordinate is the cosine and the y-coordinate is the sine. In the second quadrant x is negative and y is positive, so cos θ is negative and sin θ is positive; the third has both negative, and the fourth has positive cosine and negative sine. Tangent is the ratio of the coordinates: tan θ = y/x = sin θ/cos θ, the gradient of the line from the origin. On the y-axis x = 0, so tangent is undefined at 90°, 270° and every angle on that line.",
        ],
        keyTerms: ["unit circle", "coordinates", "quadrant", "tangent"],
        question: "A point on the unit circle is in the second quadrant. What are the signs of its coordinates (cos θ, sin θ)?",
        choices: [
          c("Negative, positive", true, "In the second quadrant x is negative and y is positive, so cos θ < 0 and sin θ > 0."),
          c("Positive, negative", false, "That is the fourth quadrant, where x is positive and y is negative. The second quadrant has negative x and positive y."),
          c("Negative, negative", false, "Both coordinates are negative in the third quadrant. In the second, only cosine is negative."),
          c("Positive, positive", false, "Both positive is the first quadrant. The second quadrant lies left of the y-axis and above the x-axis."),
        ],
        why: "In the second quadrant x is negative and y is positive, so cos θ < 0 and sin θ > 0.",
        rule: "On the unit circle, a point at angle θ has coordinates (cos θ, sin θ), and tan θ = sin θ/cos θ wherever cos θ is not zero.",
        formula: {
          notation: "unit circle: x² + y² = 1\nθ = 0° → (1, 0)\nθ = 90° → (0, 1)\nθ = 180° → (−1, 0)\ntan θ = y/x = sin θ/cos θ\ntan 90° undefined (cos 90° = 0)",
          meaning: "The x-coordinate is cos θ and the y-coordinate is sin θ. Tangent is the quotient of the coordinates, so it is undefined when x = 0.",
          example: "At 360° the point is (1, 0), so cos 360° = 1, sin 360° = 0 and tan 360° = 0/1 = 0; tangent is zero whenever the y-coordinate is zero.",
        },
        quickGo: q("What is tan 180°?", [
          c("0", true, "At 180° the point is (−1, 0), so tan 180° = 0/(−1) = 0."),
          c("Undefined", false, "cos 180° = −1, not 0, so the quotient is defined and equals 0."),
          c("1", false, "At 180° the point is (−1, 0), so y/x = 0/(−1) = 0."),
          c("−1", false, "−1 is the x-coordinate (cos 180°), not the tangent. tan 180° = 0."),
        ]),
      },
      {
        heading: "The Pythagorean identity is a distance that does not change",
        paragraphs: [
          "The point (cos θ, sin θ) lies on the unit circle, so its distance from the origin is 1. Pythagoras gives x² + y² = 1², so cos²θ + sin²θ = 1. The note sin²θ means (sin θ)², not sin(θ²). The identity holds for every angle, not only acute ones, because the point stays on the circle through every quadrant.",
          "The identity replaces one squared ratio with the other. If sin θ = 3/5, then (3/5)² + cos²θ = 1, so cos²θ = 1 − 9/25 = 16/25. The acute angle has positive cosine, so cos θ = 4/5; in the second quadrant the square gives cos θ = −4/5 because the x-coordinate is negative. The identity fixes the size of the cosine and the quadrant fixes its sign. It does not say sin θ + cos θ = 1: at 30°, 0.5 + 0.866 ≈ 1.366, while 0.5² + 0.866² = 1.",
        ],
        keyTerms: ["Pythagoras", "identity", "quadrant"],
        question: "Given sin θ = 5/13 and θ is acute, what is cos θ?",
        choices: [
          c("12/13", true, "cos²θ = 1 − 25/169 = 144/169, and cosine is positive in the first quadrant, so cos θ = 12/13."),
          c("8/13", false, "This subtracts 5 from 13 instead of using squares: cos²θ = 1 − (5/13)² = 144/169, so cos θ = 12/13."),
          c("−12/13", false, "θ is acute, so its point is in the first quadrant and cosine is positive."),
          c("13/12", false, "Cosine is at most 1, so 13/12 is impossible. The answer is 12/13."),
        ],
        why: "cos²θ = 1 − (5/13)² = 144/169, and cosine is positive for an acute angle, so cos θ = 12/13.",
        rule: "For every angle, cos²θ + sin²θ = 1; the identity gives the size of a missing ratio and the quadrant gives its sign.",
        formula: {
          notation: "cos²θ + sin²θ = 1\nsin θ = 3/5 → cos²θ = 1 − 9/25 = 16/25\nacute: cos θ = 4/5\nsecond quadrant: cos θ = −4/5\nsin²θ means (sin θ)²",
          meaning: "Subtracting the known square from 1 leaves the other square. The square root gives two signs; the quadrant selects one.",
          example: "At θ = 30°, sin 30° + cos 30° ≈ 0.5 + 0.866 = 1.366, which is not 1. Their squares give 0.25 + 0.75 = 1, so the identity is about squares.",
        },
        quickGo: q("Given sin θ = 8/17 and θ is acute, what is cos θ?", [
          c("15/17", true, "1 − (8/17)² = 289/289 − 64/289 = 225/289, and cos θ = 15/17."),
          c("9/17", false, "This subtracts 8 from 17 instead of squaring. 1 − 64/289 = 225/289 gives 15/17."),
          c("−15/17", false, "θ is acute, so cosine is positive. The answer is 15/17."),
          c("17/15", false, "Cosine cannot exceed 1. √225 = 15, so cos θ = 15/17."),
        ]),
      },
      {
        heading: "The quotient identity turns tangent into sine and cosine",
        paragraphs: [
          "tan θ = y/x, and the coordinates are sin θ and cos θ, so tan θ = sin θ/cos θ wherever cos θ ≠ 0. This is the unit-circle definition written in two coordinates, not a new rule; it gives every term the same ingredients when an expression mixes tangent with sine and cosine.",
          "The restriction matters. At 90°, cos 90° = 0, so the fraction has a zero denominator and tan 90° is undefined. It is not a very large number; it has no value at all. The quotient also explains the sign of tangent: both coordinates positive in the first quadrant makes tan positive; positive over negative in the second makes tan negative; both negative in the third makes tan positive; negative over positive in the fourth makes tan negative.",
        ],
        keyTerms: ["tangent", "quotient", "undefined", "quadrant"],
        question: "In which quadrant are sine and cosine both negative, and what is the sign of tangent there?",
        choices: [
          c("Third quadrant; tangent is positive.", true, "Both coordinates are negative, so sin θ/cos θ is negative over negative, which is positive."),
          c("Second quadrant; tangent is positive.", false, "In the second quadrant sine is positive and cosine is negative, so tangent is negative."),
          c("Third quadrant; tangent is negative.", false, "Both coordinates are negative, so their quotient is positive."),
          c("Fourth quadrant; tangent is positive.", false, "In the fourth quadrant sine is negative and cosine is positive, so tangent is negative."),
        ],
        why: "In the third quadrant sin θ < 0 and cos θ < 0, so tan θ = sin θ/cos θ is positive.",
        rule: "tan θ = sin θ/cos θ where cos θ is not zero, and tangent is undefined wherever cosine is zero.",
        formula: {
          notation: "tan θ = sin θ/cos θ\nfirst: +/+ = +\nsecond: +/− = −\nthird: −/− = +\nfourth: −/+ = −\ntan 90° undefined: cos 90° = 0",
          meaning: "The quotient identity gives the sign of tangent from the signs of the two coordinates. A zero denominator makes tangent undefined.",
          example: "At 120° the point is in the second quadrant, so sin 120° > 0 and cos 120° < 0. Then tan 120° = sin 120°/cos 120° is negative.",
        },
        quickGo: q("What is tan 270°?", [
          c("Undefined", true, "At 270° the point is (0, −1), so cos 270° = 0 and tan 270° is undefined."),
          c("0", false, "At 270° sine is −1 and cosine is 0, so y/x = −1/0 is undefined, not 0."),
          c("−1", false, "−1 is sin 270° (the y-coordinate). Tangent is y/x = −1/0, which is undefined."),
          c("1", false, "At 270° the point is (0, −1), so cosine is zero and tangent is undefined."),
        ]),
      },
      {
        heading: "Exact values come from two triangles",
        paragraphs: [
          "A 45° right triangle is half a square. If the two equal legs are 1, the hypotenuse is √2, so sin 45° = 1/√2 = √2/2, cos 45° = √2/2 and tan 45° = 1. A 30°–60°–90° triangle is half an equilateral triangle of side 2: its shortest side is 1, its hypotenuse is 2 and its remaining side is √3. So sin 30° = 1/2, cos 30° = √3/2 and tan 30° = 1/√3 = √3/3; swapping the angle swaps sine and cosine for 60°.",
          "The exact values at 0° and 90° come from the unit circle. At 0° the point is (1, 0), so sin 0° = 0, cos 0° = 1 and tan 0° = 0. At 90° the point is (0, 1), so sin 90° = 1, cos 90° = 0 and tan 90° is undefined. In radians the same angles are 0, π/6, π/4, π/3 and π/2; only the name of the angle changes, not its sine or cosine.",
        ],
        keyTerms: ["exact values", "equilateral", "unit circle", "radians"],
        question: "What is the exact value of sin 60°?",
        choices: [
          c("√3/2", true, "In the 30°–60°–90° triangle, the side opposite 60° is √3 and the hypotenuse is 2, so sin 60° = √3/2."),
          c("1/2", false, "1/2 is sin 30°. In the 30°–60°–90° triangle, the side opposite 60° is √3 against hypotenuse 2, so sin 60° = √3/2."),
          c("√2/2", false, "√2/2 is sin 45°. For 60°, use √3/2."),
          c("1", false, "sin 90° = 1. For 60°, the ratio is √3/2 ≈ 0.866."),
        ],
        why: "In the 30°–60°–90° triangle, the side opposite 60° is √3 and the hypotenuse is 2, so sin 60° = √3/2.",
        rule: "The exact trig values come from the unit circle and the two special right triangles (45°–45°–90° and 30°–60°–90°).",
        formula: {
          notation: "45° triangle: legs 1, 1, hyp √2\nsin 45° = 1/√2 = √2/2, cos 45° = √2/2, tan 45° = 1\n30° triangle: sides 1, √3, 2\nsin 30° = 1/2, cos 30° = √3/2, tan 30° = 1/√3 = √3/3\nunit circle: (1, 0) at 0°, (0, 1) at 90°",
          meaning: "The two special triangles give the exact values for 30°, 45° and 60°, and the unit circle gives 0° and 90°. These exact values are not rounded decimals.",
          example: "The 45° triangle has equal legs of 1, so tan 45° = opposite/adjacent = 1/1 = 1. The 30° triangle has opposite 1 and hypotenuse 2, so sin 30° = 1/2.",
        },
        quickGo: q("What is the exact value of tan 60°?", [
          c("√3", true, "In the 30°–60°–90° triangle, opposite 60° is √3 and adjacent is 1, so tan 60° = √3/1 = √3."),
          c("1/√3", false, "This is tan 30°, opposite 1 over adjacent √3. For 60°, the opposite is √3 and the adjacent is 1, so tan 60° = √3."),
          c("1", false, "1 is tan 45°, where the legs are equal. For 60°, tan 60° = √3."),
          c("1/2", false, "1/2 is sin 30°. Tangent is opposite ÷ adjacent, so tan 60° = √3."),
        ]),
      },
      {
        heading: "The graphs are the identities over a full turn",
        paragraphs: [
          "The sine graph starts at 0, rises to 1 at 90°, returns to 0 at 180°, falls to −1 at 270° and returns to 0 at 360°. It repeats every 360°, so its period is 360°, and it moves between −1 and 1, so its amplitude is 1. The cosine graph starts at 1, reaches 0 at 90°, −1 at 180°, 0 at 270° and 1 at 360°; it has the same period and amplitude and is the sine graph shifted by 90°.",
          "The tangent graph starts at 0, rises through 1 at 45° and grows without bound as the angle nears 90° from below; just after 90° it reappears from far below, rises through 0 at 180° and repeats. Its period is 180°, because adding 180° sends the point to the opposite side and both coordinates change sign, so the quotient stays the same. Tangent has no amplitude because it takes every real value. A trig equation over a full turn often has more than one answer: sin θ = 1/2 has 30° and 150°, and cos θ = −1/2 has 120° and 240°.",
        ],
        keyTerms: ["period", "amplitude", "sine graph", "cosine graph", "tangent graph"],
        question: "How many solutions does sin θ = 1/2 have for 0° ≤ θ ≤ 360°?",
        choices: [
          c("Two: 30° and 150°", true, "The line y = 1/2 cuts the unit circle at 30° and at 180° − 30° = 150°."),
          c("One: 30°", false, "The inverse sine gives 30°, but 150° has the same positive sine because sine is symmetric about 90°."),
          c("One: 150°", false, "150° is a solution, but 30° is also a solution in the first quadrant."),
          c("Four", false, "Sine is negative in the third and fourth quadrants, so y = 1/2 meets the circle only twice."),
        ],
        why: "The line y = 1/2 cuts the unit circle at 30° and at 180° − 30° = 150°.",
        rule: "Sine and cosine have period 360° and amplitude 1; tangent has period 180°, has no amplitude, and is undefined at 90° + 180°n.",
        formula: {
          notation: "sin θ: 0, 1, 0, −1, 0 at 0°, 90°, 180°, 270°, 360°\ncos θ: 1, 0, −1, 0, 1 at the same angles\ntan(θ + 180°) = tan θ\nsin θ = 1/2 → θ = 30°, 150°\ncos θ = −1/2 → θ = 120°, 240°",
          meaning: "The graphs repeat over a full turn for sine and cosine and over a half turn for tangent. A horizontal line can cross a wave twice in one period.",
          example: "For cos θ = −1/2, the reference angle is 60°. Cosine is negative in the second and third quadrants, so the solutions are 180° − 60° = 120° and 180° + 60° = 240°.",
        },
        quickGo: q("How many solutions does tan θ = 1 have for 0° ≤ θ ≤ 360°?", [
          c("Two: 45° and 225°", true, "Tangent is positive in the first and third quadrants: 45° and 45° + 180° = 225°."),
          c("One: 45°", false, "Tangent repeats every 180°, so 45° + 180° = 225° is also in the range."),
          c("Two: 45° and 315°", false, "315° is in the fourth quadrant, where tangent is negative. The second solution is 225°."),
          c("Four", false, "Tangent is negative in the second and fourth quadrants, so tan θ = 1 has only two solutions in one full turn."),
        ]),
      },
      {
        heading: "Simplify by replacing, never by cancelling a term",
        paragraphs: [
          "An identity works by replacing a whole expression with an equal one. Take (1 − sin²θ)/cos θ: the Pythagorean identity gives 1 − sin²θ = cos²θ, so the fraction becomes cos²θ/cos θ = cos θ, provided cos θ ≠ 0. The replacement is allowed because the numerators are equal for every angle; the division is allowed only where the denominator is not zero, so θ ≠ 90° + 180°n.",
          "Cancelling is different. You may cancel a factor of the whole numerator and denominator, but not a term added to something else. In (sin²θ + cos²θ)/cos²θ the numerator is 1, so the expression is 1/cos²θ; you may not cancel cos²θ from the sum to leave sin²θ. A numerical check catches this: at θ = 45°, sin²θ + cos²θ = 1 while sin²θ alone is 1/2.",
        ],
        keyTerms: ["identity", "Pythagorean identity", "cancel", "factor"],
        question: "Simplify (sin²θ + cos²θ)/sin²θ, where sin θ ≠ 0.",
        choices: [
          c("1/sin²θ", true, "sin²θ + cos²θ = 1, so the numerator is 1 and the expression is 1/sin²θ."),
          c("cos²θ", false, "You cannot cancel sin²θ from the sum. The numerator is the single value 1, so the result is 1/sin²θ."),
          c("1", false, "Only the numerator is 1. The denominator sin²θ remains, so the result is 1/sin²θ."),
          c("cos²θ/sin²θ", false, "This drops the sin²θ term from the numerator. Since sin²θ + cos²θ = 1, the whole numerator is 1."),
        ],
        why: "sin²θ + cos²θ = 1, so the expression is 1/sin²θ; sin²θ is part of a sum and cannot be cancelled.",
        rule: "Replace a whole expression using an identity, and cancel only a common factor of the whole numerator and denominator, never a term in a sum.",
        formula: {
          notation: "(1 − sin²θ)/cos θ = cos²θ/cos θ = cos θ, cos θ ≠ 0\n(sin²θ + cos²θ)/cos²θ = 1/cos²θ\ncheck θ = 45°: sin²45° = 1/2, sin²45° + cos²45° = 1\nwrong: cancel cos²θ from the sum",
          meaning: "An identity replaces a whole numerator or denominator with an equal expression. Cancelling removes a common factor, not one term of a sum.",
          example: "In (1 − sin²θ)/cos θ, replacing 1 − sin²θ by cos²θ gives cos²θ/cos θ. One factor of cos θ cancels to leave cos θ, valid where cos θ ≠ 0.",
        },
        quickGo: q("Simplify (1 − cos²θ)/sin θ, where sin θ ≠ 0.", [
          c("sin θ", true, "1 − cos²θ = sin²θ, so sin²θ/sin θ = sin θ."),
          c("1/sin θ", false, "The numerator 1 − cos²θ equals sin²θ, so sin²θ/sin θ = sin θ."),
          c("cos θ", false, "1 − cos²θ equals sin²θ, not cos²θ. Dividing by sin θ gives sin θ."),
          c("sin²θ", false, "Cancelling one factor of sin θ leaves sin θ, not sin²θ."),
        ]),
      },
    ],
    summary: [
      "Can you use the unit circle to find the signs of sine, cosine and tangent in each quadrant?",
      "Can you derive and use cos²θ + sin²θ = 1, including the sign from the quadrant?",
      "Can you use tan θ = sin θ/cos θ and say where tangent is undefined?",
      "Can you recall the exact values at 0°, 30°, 45°, 60° and 90° and their radian names?",
      "Can you describe the period and amplitude of the sine, cosine and tangent graphs?",
      "Can you find every solution of a trig equation in a full turn using the graph or unit circle?",
      "Can you simplify a trig expression by replacing a whole identity and avoid cancelling a term in a sum?",
    ],
  },

  "circle-theorems": {
    hook:
      "A circle has a chord AB. Put a point C on the far arc and join C to A and B. Move C along that arc: angle ACB does not change. Put D on the other arc, and angle ADB adds to angle ACB to make 180°. Why does the chord decide which angles match?",
    why:
      "Circle theorems turn an impossible-looking diagram into a short chain of reasons. Marking the arc or contact point first tells you which relationship applies, and writing the theorem beside each number makes the solution checkable.",
    sections: [
      {
        heading: "The arc decides which angles are linked",
        paragraphs: [
          "An arc is part of a circle, and a chord is the straight line between its two ends. An angle subtends an arc when its arms pass through the ends of that arc. The angle at the centre has its vertex at O; an angle at the circumference has its vertex on the circle. Two angles can look alike and still stand on different arcs, so mark the arc first.",
          "A chord AB splits the circle into two arcs, the major and the minor arc unless they are equal. A point on one arc sees the chord from one side and a point on the other arc sees it from the other side. Angles with vertices on the same arc are in the same segment; angles with vertices on opposite arcs are in opposite segments. The same-segment theorem applies only to the first group.",
        ],
        keyTerms: ["arc", "chord", "subtends", "circumference", "segment"],
        question: "In a circle, chord AB is drawn. A point C lies on the major arc AB. Which arc does angle ACB subtend?",
        choices: [
          c("The arc AB that does not contain C.", true, "The arms of angle ACB pass through A and B, so it subtends the arc between them that does not contain C."),
          c("The arc AB that contains C.", false, "An angle at the circumference subtends the arc between its arms that does not contain its vertex. That is the other arc."),
          c("The whole circle.", false, "An inscribed angle subtends only the arc between A and B on the opposite side from C."),
          c("The diameter through C.", false, "The angle's arms end at A and B, so it subtends the arc between A and B, not a diameter."),
        ],
        why: "The arms of angle ACB pass through A and B; the arc between them that does not contain C is the arc it subtends.",
        rule: "Mark the arc an angle subtends before choosing a circle theorem, because two angles are linked only when they stand on the same arc.",
        formula: {
          notation: "chord AB splits the circle into two arcs\nangle at centre O: vertex at O\nangle at circumference: vertex on the circle\nsame arc → same segment\nopposite arcs → opposite segments",
          meaning: "An angle subtends the arc between its two arm ends. Angles only compare when they stand on the same arc.",
          example: "Chord AB divides the circle into a minor arc and a major arc. A point C on the major arc subtends the minor arc AB, the same arc the centre angle ∠AOB subtends.",
        },
        quickGo: q("Two angles have vertices on the same arc AB. Which statement must be true?", [
          c("They stand on the same chord AB and are equal.", true, "Angles in the same segment stand on the same arc and are equal."),
          c("They add to 180°.", false, "Angles in opposite segments add to 180°. Angles with vertices on the same arc are equal."),
          c("One is twice the other.", false, "A centre angle can be twice a circumference angle on the same arc; two circumference angles on the same arc are equal."),
          c("They are both right angles.", false, "Only an angle in a semicircle is 90°. Angles on the same arc are equal but not necessarily 90°."),
        ]),
      },
      {
        heading: "The centre angle is twice the edge angle on the same arc",
        paragraphs: [
          "Take an arc AB and a point C on the rest of the circle. The angle at the centre, ∠AOB, is twice the angle at the edge, ∠ACB, so ∠AOB = 2∠ACB. The reason is a pair of isosceles triangles: join C to O, and OA, OB and OC are radii, so they are equal in length. The two base angles of each isosceles triangle are equal, and adding the two outside angles gives the centre angle as twice the angle at C.",
          "The theorem runs both ways. If the centre angle is given and the edge angle is wanted, divide by two: ∠AOB = 130° gives ∠ACB = 65°. If ∠ACB = 41°, the centre angle on the same arc is 82°. The result is an angle, so the unit stays degrees. The same-arc condition is the whole theorem: if C and D are on opposite arcs, their angles do not both equal half the same centre angle; they add to 180° instead.",
        ],
        keyTerms: ["centre angle", "edge angle", "isosceles", "same arc"],
        question: "A, B and C lie on a circle with centre O. ∠AOB = 130° and C is on the major arc. What is ∠ACB?",
        choices: [
          c("65°", true, "∠AOB = 2∠ACB, so ∠ACB = 130° ÷ 2 = 65°."),
          c("260°", false, "This doubles the centre angle. The edge angle is half the centre angle on the same arc."),
          c("130°", false, "The centre angle and the edge angle on the same arc are not equal; the centre angle is twice the edge angle."),
          c("50°", false, "Half of 130° is 65°. 50° comes from subtracting 130° from 180°, which is not the theorem."),
        ],
        why: "∠AOB = 2∠ACB, so ∠ACB = 130° ÷ 2 = 65°.",
        rule: "The angle at the centre is twice the angle at the circumference standing on the same arc.",
        formula: {
          notation: "∠AOB = 2 × ∠ACB\ncentre 130° → edge 130° ÷ 2 = 65°\nedge 41° → centre 2 × 41° = 82°\ncheck: 2 × 65° = 130°",
          meaning: "The centre angle is twice the edge angle, so divide by 2 to find the edge angle and multiply by 2 to find the centre angle, provided both stand on the same arc.",
          example: "In a circle with centre O, if ∠ACB = 41° on the same arc as ∠AOB, then ∠AOB = 2 × 41° = 82°. The check is 82° ÷ 2 = 41°.",
        },
        quickGo: q("A, B and C lie on a circle with centre O. C lies on the major arc AB and ∠ACB = 28°. What is ∠AOB?", [
          c("56°", true, "∠AOB = 2 × 28° = 56°."),
          c("14°", false, "This halves the edge angle. The centre angle is twice the edge angle on the same arc, so 2 × 28° = 56°."),
          c("152°", false, "This subtracts 28° from 180°, which is not the theorem. Double 28° to get 56°."),
          c("28°", false, "The centre angle is double the edge angle on the same arc, so ∠AOB = 56°."),
        ]),
      },
      {
        heading: "A semicircle and a shared segment are two results",
        paragraphs: [
          "If AB is a diameter, the centre angle ∠AOB is a straight angle of 180°, so the centre–edge theorem gives ∠ACB = 90° for any point C on the circle other than A or B. This is the angle-in-a-semicircle theorem; the triangle need not be isosceles, and the other two angles can vary while still adding to 90°.",
          "Angles in the same segment are equal. Take C and D on the same arc and join both to the ends of chord AB; then ∠ACB = ∠ADB, because each is half the same centre angle. Angles in opposite segments add to 180° and are not equal: if C and D are on opposite arcs, the quadrilateral ACBD is cyclic and its opposite angles at C and D add to 180°. The gap between same segment and opposite segments causes most wrong answers here.",
        ],
        keyTerms: ["diameter", "semicircle", "same segment", "opposite segments", "cyclic"],
        question: "AB is a diameter of a circle and C is another point on the circle. What is ∠ACB?",
        choices: [
          c("90°", true, "The diameter makes the centre angle 180°, so the angle at the circumference is 180° ÷ 2 = 90°."),
          c("180°", false, "180° is the centre angle AOB on the diameter. The edge angle is half of it: 90°."),
          c("45°", false, "The angle in a semicircle is always 90°, not 45°. Only if the triangle were isosceles would the other two angles be 45°."),
          c("It depends on where C is.", false, "The theorem holds for every point C on the circle other than A and B: the diameter fixes the 90° angle."),
        ],
        why: "The diameter makes the centre angle 180°, so the angle at the circumference is 180° ÷ 2 = 90°.",
        rule: "An angle in a semicircle is 90°, angles in the same segment are equal, and angles in opposite segments add to 180°.",
        formula: {
          notation: "AB diameter → ∠AOB = 180° → ∠ACB = 90°\nC and D same segment → ∠ACB = ∠ADB\nC and D opposite segments → ∠ACB + ∠ADB = 180°",
          meaning: "A diameter is a 180° centre angle, so any edge angle on it is 90°. Points on the same side of the chord give equal angles; points on opposite sides give supplementary angles.",
          example: "If AB is a diameter and ∠ABC = 28°, then ∠ACB = 90° and the remaining angle ∠BAC = 180° − 90° − 28° = 62°.",
        },
        quickGo: q("C and D lie on the same arc AB of a circle. ∠ACB = 37°. What is ∠ADB?", [
          c("37°", true, "Angles in the same segment are equal, so ∠ADB = 37°."),
          c("143°", false, "143° = 180° − 37° belongs to points on opposite arcs. Same-segment angles are equal."),
          c("74°", false, "This doubles 37°, which would be a centre angle on the same arc. Angles in the same segment are equal."),
          c("53°", false, "53° = 90° − 37° only in a right triangle. Same-segment angles are equal, so ∠ADB = 37°."),
        ]),
      },
      {
        heading: "A cyclic quadrilateral has opposite angles adding to 180°",
        paragraphs: [
          "A cyclic quadrilateral has four corners, all on one circle. Its opposite angles add to 180°, so ∠A + ∠C = 180° and ∠B + ∠D = 180°. To see why, join two opposite corners to the centre: the two centre angles on the two arcs add to 360°, so the two edge angles add to 180°.",
          "The theorem covers both pairs of opposite angles, not just the pair that looks widest. If one angle is 110°, the angle opposite it is 70°, and the other two angles form a second pair that also adds to 180°. An angle written with x is still an angle: if opposite angles are x and 2x + 30, then x + (2x + 30) = 180 gives 3x = 150 and x = 50, so the angles are 50° and 130°.",
        ],
        keyTerms: ["cyclic quadrilateral", "opposite angles", "pair"],
        question: "A cyclic quadrilateral has one angle of 110°. What is the size of the angle opposite it?",
        choices: [
          c("70°", true, "Opposite angles of a cyclic quadrilateral add to 180°, so 180° − 110° = 70°."),
          c("110°", false, "Opposite angles of a cyclic quadrilateral add to 180°, not equal. They are equal only when both are 90°."),
          c("90°", false, "90° would add to 200° with 110°, not 180°. The opposite angle is 180° − 110° = 70°."),
          c("180°", false, "The pair adds to 180°. With one angle 110°, the other is 180° − 110° = 70°."),
        ],
        why: "Opposite angles of a cyclic quadrilateral add to 180°, so the opposite angle is 180° − 110° = 70°.",
        rule: "In a cyclic quadrilateral both pairs of opposite angles add to 180°.",
        formula: {
          notation: "cyclic quadrilateral ABCD\n∠A + ∠C = 180°\n∠B + ∠D = 180°\n110° + 70° = 180°\nx + (2x + 30) = 180 → 3x = 150 → x = 50",
          meaning: "Each pair of opposite angles is supplementary. When the angles contain x, form the pair sum as an equation and solve it.",
          example: "For opposite angles x and 2x + 30, the equation x + 2x + 30 = 180 gives x = 50, so the angles are 50° and 2(50) + 30 = 130°. Check: 50° + 130° = 180°.",
        },
        quickGo: q("In a cyclic quadrilateral, opposite angles are 3x and x + 20. What is x?", [
          c("40", true, "3x + (x + 20) = 180, so 4x + 20 = 180, 4x = 160 and x = 40."),
          c("50", false, "Check: 3(50) = 150 and 50 + 20 = 70; 150 + 70 = 220, not 180. Solve 4x + 20 = 180 to get x = 40."),
          c("30", false, "This gives 90° and 50°, which add to 140°, not 180°. Solve 3x + x + 20 = 180 to get x = 40."),
          c("45", false, "This gives 135° and 65°, which add to 200°. Solve 4x + 20 = 180 to get x = 40."),
        ]),
      },
      {
        heading: "A tangent meets the radius at a right angle",
        paragraphs: [
          "A tangent is a line that touches a circle at one point, called the point of contact. At that point the radius to the contact point is perpendicular to the tangent. Let PA be a tangent at A with centre O; then OA ⟂ PA and ∠OAP = 90°. The right angle is at the contact point A, not at the outside point P.",
          "This right angle often makes a right triangle. In triangle OAP, the angle at A is 90°, so if ∠APO = 32°, then ∠AOP = 180° − 90° − 32° = 58°. The triangle angle sum does the arithmetic, but the reason the triangle is right-angled is the tangent–radius theorem. A line from the centre to another point on the tangent is not usually perpendicular; only the radius to the contact point is.",
        ],
        keyTerms: ["tangent", "point of contact", "perpendicular", "radius"],
        question: "PA is a tangent to a circle at A, with centre O. Which angle is 90°?",
        choices: [
          c("∠OAP", true, "The radius OA meets the tangent PA at the contact point A, so ∠OAP = 90°."),
          c("∠OPA", false, "P is the outside point, not the contact point. The right angle is at A, between OA and PA."),
          c("∠AOP", false, "AOP is at the centre. It is not 90° unless the triangle makes it so; the tangent gives the right angle at A."),
          c("None of the angles", false, "The tangent–radius theorem makes ∠OAP = 90° at the point of contact."),
        ],
        why: "The radius OA meets the tangent PA at the contact point A, so ∠OAP = 90°.",
        rule: "A tangent is perpendicular to the radius at the point of contact, so the angle between them is 90°.",
        formula: {
          notation: "PA tangent at A, centre O\nOA ⟂ PA → ∠OAP = 90°\n∠APO = 32° → ∠AOP = 180° − 90° − 32° = 58°\ncheck: 90° + 32° + 58° = 180°",
          meaning: "The radius to the contact point is perpendicular to the tangent. The right angle sits at the contact point, so the triangle angle sum can finish the problem.",
          example: "In triangle OAP with tangent PA and centre O, ∠OAP = 90°. If ∠APO = 32°, then ∠AOP = 180° − 90° − 32° = 58°.",
        },
        quickGo: q("PA is a tangent at A, O is the centre, and ∠APO = 25°. What is ∠AOP?", [
          c("65°", true, "∠OAP = 90°, so ∠AOP = 180° − 90° − 25° = 65°."),
          c("155°", false, "155° = 180° − 25° leaves out the 90° at A. The triangle has 90° + 25° + ∠AOP = 180°, so ∠AOP = 65°."),
          c("25°", false, "The triangle is not isosceles with the right angle at A. ∠AOP = 180° − 90° − 25° = 65°."),
          c("115°", false, "This subtracts 90° from 180° and ignores the 25°. Subtract both: 180° − 90° − 25° = 65°."),
        ]),
      },
      {
        heading: "Build a chain of reasons, not a chain of guesses",
        paragraphs: [
          "Most circle questions need more than one fact. A reliable routine is: mark the arc or the contact point, write the theorem that links the known and unknown angles, put in the numbers, solve, and write the reason beside the answer. If the diagram has a radius and a tangent, look for the right angle; if it has a diameter, look for a right angle at the edge; if it has four points on a circle, look for a cyclic quadrilateral.",
          "A triangle with two radii is isosceles: if OA and OB are radii, then OA = OB, so the angles opposite them are equal. That is often the bridge between a centre angle and an edge angle, and it explains the centre–edge proof. Last, check the answer against the diagram: triangle angles add to 180°, both opposite pairs of a cyclic quadrilateral add to 180°, and a tangent–radius angle is exactly 90°.",
        ],
        keyTerms: ["radius", "isosceles", "cyclic quadrilateral", "reason"],
        question: "In a circle, OA and OB are radii and ∠OAB = 40°. What is ∠OBA?",
        choices: [
          c("40°", true, "OA = OB are radii, so triangle OAB is isosceles and the base angles are equal: ∠OBA = 40°."),
          c("50°", false, "Triangle OAB is isosceles with OA = OB, so the angles opposite those sides are equal. ∠OBA = 40°, not 90° − 40°."),
          c("80°", false, "This does not match the isosceles triangle. OA = OB gives ∠OBA = ∠OAB = 40°, and then ∠AOB = 100°."),
          c("100°", false, "100° is the angle at O: 180° − 40° − 40° = 100°. The angle at B is 40° because OA = OB."),
        ],
        why: "OA and OB are equal radii, so triangle OAB is isosceles and the base angles are equal: ∠OBA = 40°.",
        rule: "Write the theorem as the reason beside each calculated angle, and check the result against the triangle sums and the circle conditions.",
        formula: {
          notation: "OA = OB → triangle OAB is isosceles\n∠OAB = ∠OBA\n∠OAB = 40° → ∠OBA = 40°\n∠AOB = 180° − 40° − 40° = 100°\ncheck: 40° + 40° + 100° = 180°",
          meaning: "Two radii make an isosceles triangle, so the base angles are equal. Circle theorems supply each angle, and triangle sums check them.",
          example: "If OA = OB and ∠AOB = 70°, the two equal base angles share 180° − 70° = 110°, so each is 55°.",
        },
        quickGo: q("In a circle with centre O, triangle OAB has OA = OB and ∠AOB = 70°. What is ∠OAB?", [
          c("55°", true, "The base angles are equal, so 2∠OAB = 180° − 70° = 110° and ∠OAB = 55°."),
          c("70°", false, "OA = OB makes OAB isosceles, so the base angles are equal, not 70°. They are (180° − 70°) ÷ 2 = 55°."),
          c("110°", false, "110° is the total of the two equal base angles. Divide by 2 to get ∠OAB = 55°."),
          c("35°", false, "35° is half the centre angle. The base angles are (180° − 70°) ÷ 2 = 55°."),
        ]),
      },
    ],
    summary: [
      "Can you mark the arc an angle subtends and tell same segment from opposite segments?",
      "Can you use the centre–edge theorem to find either angle on the same arc?",
      "Can you use the angle-in-a-semicircle and same-segment theorems with a reason?",
      "Can you use opposite angles of a cyclic quadrilateral to form and solve an equation?",
      "Can you use the tangent–radius theorem and an isosceles triangle with two radii?",
      "Can you build a chain of circle reasons and check each angle against the diagram?",
      "Can you explain why a tangent is perpendicular only to the radius at the point of contact?",
    ],
  },

  pythagoras: {
    hook:
      "A 6.5 m ladder has its foot 2.5 m from a wall. How high up the wall does it reach? The ladder, wall and ground form a right triangle. Which side is the hypotenuse, and how can the other two sides give the height?",
    why:
      "Pythagoras is the distance rule behind ladders, screens, roofs and maps, and it works backwards to test for a right angle. The routine never changes: identify the hypotenuse, substitute, add or subtract, take the square root, and check the answer.",
    sections: [
      {
        heading: "The hypotenuse is fixed by the right angle",
        paragraphs: [
          "A right triangle has one angle of 90°. The side across from that angle is the hypotenuse. It is always the longest side and never touches the right angle. The other two sides are the legs and they meet at the right angle. Turn the triangle and the hypotenuse turns with it; nothing depends on which side looks flat.",
          "The theorem is a² + b² = c², where c is the hypotenuse. The labels must match: putting a leg where c belongs would claim a short side squared equals two squares added, which is impossible. Circle the hypotenuse before writing anything. The theorem compares squares of lengths, not the lengths themselves: in a 3-4-5 triangle, 9 + 16 = 25, and 25 is 5², so the last step is a square root.",
        ],
        keyTerms: ["right triangle", "hypotenuse", "legs"],
        question: "A right triangle has legs 3 cm and 4 cm. Which side is the hypotenuse?",
        choices: [
          c("The side of length 5 cm, opposite the right angle.", true, "c² = 3² + 4² = 25, so c = 5 cm. The hypotenuse faces the right angle and is the longest side."),
          c("The side of length 4 cm, opposite the smallest angle.", false, "The longest side is the hypotenuse, and it faces the right angle. The 4 cm side is a leg."),
          c("The side of length 3 cm.", false, "3 cm is a leg. The hypotenuse is the longest side and faces the right angle."),
          c("It cannot be known without an angle.", false, "In a right triangle the hypotenuse always faces the right angle and is the longest side. Here c² = 3² + 4² = 25, so c = 5 cm."),
        ],
        why: "The hypotenuse is opposite the right angle and is the longest side: c² = 3² + 4² = 25, so c = 5 cm.",
        rule: "In a right triangle, the hypotenuse is the side opposite the right angle and is always the longest side, called c in a² + b² = c².",
        formula: {
          notation: "right angle → hypotenuse c opposite it\na and b are the legs meeting at the right angle\n3-4-5: 3² + 4² = 9 + 16 = 25 = 5²\nc = √25 = 5",
          meaning: "c always means the hypotenuse. The two legs are the sides that meet at the right angle and are both shorter than c.",
          example: "In a right triangle with legs 6 cm and 8 cm, the hypotenuse is the unknown c, so 6² + 8² = c² and c = 10 cm.",
        },
        quickGo: q("In a right triangle, which side is always the longest?", [
          c("The hypotenuse, opposite the right angle.", true, "The longest side faces the largest angle, and the largest angle is the 90° angle, so the hypotenuse is longest."),
          c("The side opposite the smallest angle.", false, "The longest side faces the largest angle, which is the 90° angle; that is the hypotenuse."),
          c("The bottom side.", false, "Position on the page does not matter. The hypotenuse is opposite the right angle."),
          c("The side touching the right angle.", false, "The two sides touching the right angle are the legs; the hypotenuse is opposite it."),
        ]),
      },
      {
        heading: "Finding the hypotenuse means adding the squares",
        paragraphs: [
          "When the two legs are known, add their squares and take the positive square root. Legs 6 cm and 8 cm give c² = 36 + 64 = 100, so c = 10 cm. The hypotenuse must be longer than either leg: 10 is longer than 6 and longer than 8.",
          "Keep the units the same. Legs in centimetres give squares in square centimetres and a length in centimetres; convert metres to centimetres before squaring, because mixing them changes the scale by a hundred. It does not matter which leg is a and which is b, because the sum is the same. A Pythagorean triple is three whole numbers that fit the rule: 3-4-5, 5-12-13 and 8-15-17 are triples, and every multiple of a triple is a triple, so 6-8-10 is 3-4-5 doubled.",
        ],
        keyTerms: ["legs", "Pythagorean triple", "positive square root"],
        question: "A right triangle has legs 9 cm and 12 cm. What is the hypotenuse?",
        choices: [
          c("15 cm", true, "c² = 9² + 12² = 81 + 144 = 225, so c = √225 = 15 cm."),
          c("21 cm", false, "This adds 9 + 12. The theorem adds the squares: 9² + 12² = 225, so c = √225 = 15 cm."),
          c("√21 cm", false, "This adds 9 and 12 before square-rooting. Square first: 81 + 144 = 225, so c = 15 cm."),
          c("7.94 cm", false, "This computes √(12² − 9²) = √63 ≈ 7.94. For a hypotenuse you add the squares, giving 15 cm."),
        ],
        why: "c² = 9² + 12² = 81 + 144 = 225, so c = √225 = 15 cm.",
        rule: "To find the hypotenuse, add the squares of the two legs and take the positive square root.",
        formula: {
          notation: "c² = a² + b²\nlegs 6 cm and 8 cm: c² = 36 + 64 = 100\nc = √100 = 10 cm\n6-8-10 is 3-4-5 doubled\ncheck: 10 > 8 and 10 > 6",
          meaning: "The two leg squares add to the hypotenuse square. Taking the positive root gives the length, which must exceed both legs.",
          example: "For legs 9 cm and 12 cm, c² = 81 + 144 = 225, so c = 15 cm. The 9-12-15 triangle is 3-4-5 multiplied by 3.",
        },
        quickGo: q("A right triangle has legs 5 cm and 12 cm. What is the hypotenuse?", [
          c("13 cm", true, "c² = 25 + 144 = 169, so c = √169 = 13 cm."),
          c("17 cm", false, "This adds 5 + 12. Add the squares instead: 25 + 144 = 169, so c = 13 cm."),
          c("√17 cm", false, "Square before adding: 5² + 12² = 25 + 144 = 169, so c = 13 cm, not √17."),
          c("10.9 cm", false, "This subtracts the squares (144 − 25 = 119), which finds a leg when the hypotenuse is known. The hypotenuse is √(25 + 144) = 13 cm."),
        ]),
      },
      {
        heading: "Finding a leg means subtracting the known square",
        paragraphs: [
          "When the hypotenuse and one leg are known, the unknown is a leg. Rearrange before substituting: a² = c² − b². For hypotenuse 13 cm and leg 5 cm, a² = 13² − 5² = 169 − 25 = 144, so a = √144 = 12 cm. Adding instead would give 194, whose square root is about 13.9, longer than the hypotenuse — an immediate contradiction.",
          "The subtraction is the same theorem rearranged: c² is the total of the two squares, so removing the known leg's square leaves the other. The unknown leg must be shorter than the hypotenuse, and that check is built into the geometry. Do not take the square root too early: √(c² − b²) is not c − b. For 13 and 5, √(13² − 5²) = 12, while 13 − 5 = 8. Evaluate the squares and subtract before taking the root.",
        ],
        keyTerms: ["hypotenuse", "leg", "square root"],
        question: "A right triangle has hypotenuse 13 cm and one leg 5 cm. What is the other leg?",
        choices: [
          c("12 cm", true, "a² = 13² − 5² = 169 − 25 = 144, so a = √144 = 12 cm."),
          c("13.9 cm", false, "This adds the squares: √194 ≈ 13.9 cm, longer than the hypotenuse. Subtract instead: 169 − 25 = 144, so the leg is 12 cm."),
          c("8 cm", false, "This computes 13 − 5. The theorem subtracts the squares: 169 − 25 = 144, so the leg is 12 cm."),
          c("√194 cm", false, "This adds the squares because the unknown is a leg. Subtract: 169 − 25 = 144, so the leg is 12 cm."),
        ],
        why: "a² = 13² − 5² = 169 − 25 = 144, so a = √144 = 12 cm.",
        rule: "To find a leg, subtract the known leg's square from the hypotenuse's square before taking the positive square root.",
        formula: {
          notation: "a² = c² − b²\nc = 13 cm, b = 5 cm\na² = 13² − 5² = 169 − 25 = 144\na = √144 = 12 cm\ncheck: 12 < 13 and 5² + 12² = 13²",
          meaning: "The hypotenuse square is the total, so subtract the known leg square to leave the unknown leg square. The answer must be shorter than the hypotenuse.",
          example: "For hypotenuse 13 cm and leg 5 cm, subtracting gives a = 12 cm. Adding would give √194 ≈ 13.9 cm, which is impossible for a leg.",
        },
        quickGo: q("A right triangle has hypotenuse 17 cm and one leg 8 cm. What is the other leg?", [
          c("15 cm", true, "a² = 17² − 8² = 289 − 64 = 225, so a = 15 cm."),
          c("18.8 cm", false, "This adds the squares: √353 ≈ 18.8 cm, longer than the hypotenuse. Subtract: 289 − 64 = 225, so a = 15 cm."),
          c("9 cm", false, "This subtracts 17 − 8. Subtract the squares instead: 289 − 64 = 225, so a = 15 cm."),
          c("√353 cm", false, "This adds the squares. Since the unknown is a leg, subtract: 17² − 8² = 225, so a = 15 cm."),
        ]),
      },
      {
        heading: "The converse decides whether an angle is right",
        paragraphs: [
          "The theorem says that if a triangle is right-angled, the squares of the two legs add to the square of the hypotenuse. The converse says that if three sides satisfy a² + b² = c², where c is the longest side, then the triangle is right-angled. The converse is what lets you test a triangle from its side lengths alone, without seeing a right angle.",
          "For sides 9 cm, 12 cm and 15 cm, the longest is 15. Check 9² + 12² = 81 + 144 = 225 and 15² = 225. They are equal, so the triangle is right-angled, and the right angle is opposite the 15 cm side. If the sum were smaller than c², the angle opposite c would be obtuse; if larger, it would be acute. Always identify the longest side first, because testing the wrong side as c can make a right triangle fail.",
        ],
        keyTerms: ["converse", "longest side", "obtuse", "acute"],
        question: "A triangle has sides 8 cm, 15 cm and 17 cm. Is it right-angled?",
        choices: [
          c("Yes, because 8² + 15² = 17².", true, "64 + 225 = 289 = 17², so the converse proves the triangle is right-angled."),
          c("No, because 8 + 15 ≠ 17.", false, "Check the squares, not the lengths: 8² + 15² = 64 + 225 = 289 = 17², so it is right-angled."),
          c("Yes, because 8² + 17² = 15².", false, "The longest side must be c. 8² + 17² = 353 ≠ 225 = 15²; the correct check is 8² + 15² = 17²."),
          c("No, because none of the angles is given.", false, "The converse tests the sides alone: equal squares prove the angle opposite the longest side is 90°."),
        ],
        why: "The longest side is 17 cm, and 8² + 15² = 64 + 225 = 289 = 17², so the converse proves a right angle opposite 17 cm.",
        rule: "If the longest side squared equals the sum of the other two squares, the triangle is right-angled with the right angle opposite the longest side.",
        formula: {
          notation: "longest side c = 15 cm\n9² + 12² = 81 + 144 = 225\n15² = 225\n225 = 225 → right-angled, right angle opposite 15 cm\nsum < c² → obtuse; sum > c² → acute",
          meaning: "Test the longest side as c. Equality means a right angle opposite c; a smaller sum means an obtuse angle; a larger sum means an acute angle.",
          example: "For sides 7, 8 and 12, 7² + 8² = 113 and 12² = 144. Since 113 < 144, the angle opposite 12 is obtuse and the triangle is not right-angled.",
        },
        quickGo: q("A triangle has sides 7 cm, 24 cm and 25 cm. What does the converse say?", [
          c("It is right-angled, with the right angle opposite 25 cm.", true, "7² + 24² = 49 + 576 = 625 = 25², so the converse gives a right angle opposite 25 cm."),
          c("It is not right-angled because 7 + 24 > 25.", false, "That only checks the triangle inequality. The squares are equal: 49 + 576 = 625 = 25², so it is right-angled."),
          c("It is right-angled, with the right angle opposite 7 cm.", false, "The right angle is opposite the longest side, 25 cm, not the shortest."),
          c("It is obtuse because 7² + 24² > 25².", false, "7² + 24² = 625 = 25², so the angle opposite 25 cm is exactly 90°, not obtuse."),
        ]),
      },
      {
        heading: "Pythagoras applies only to right triangles",
        paragraphs: [
          "The theorem is a statement about right triangles. A triangle with sides 7, 8 and 12 has 7² + 8² = 113, while 12² = 144; the equality fails because the triangle is not right-angled. Do not force the formula onto a triangle just because two sides are known; for a general triangle the sine rule or cosine rule is the correct tool.",
          "A right angle can be implied by a rectangle, a square, a vertical wall meeting level ground, or a tangent meeting a radius, and it can be given by a diagram or the word perpendicular. If no right angle is present or implied, Pythagoras is not available; the converse is the one way to establish the right angle from the sides themselves. In a coordinate problem, a horizontal and a vertical displacement form the legs of a right triangle, and the straight-line distance is the hypotenuse.",
        ],
        keyTerms: ["right triangle", "converse", "perpendicular", "hypotenuse"],
        question: "A triangle has sides 6 cm, 7 cm and 10 cm. Can you use a² + b² = c² to find an angle?",
        choices: [
          c("Only if the triangle has a right angle; first test 6² + 7² against 10².", true, "Pythagoras needs a right angle. Check the converse: 36 + 49 = 85 ≠ 100 = 10², so it is not right-angled."),
          c("Yes, because all three sides are known.", false, "Three sides do not guarantee a right angle. Check 6² + 7² = 85 ≠ 100 = 10², so it is not right-angled and Pythagoras does not apply."),
          c("Yes, because 6 + 7 > 10.", false, "That only shows the sides form a triangle. Pythagoras needs a right angle; here 36 + 49 = 85 ≠ 100."),
          c("No, because no triangle can have sides 6, 7 and 10.", false, "The triangle inequality holds: 6 + 7 > 10. It is a real triangle, just not a right-angled one."),
        ],
        why: "Pythagoras needs a right angle. Check the converse: 6² + 7² = 85, not 100 = 10², so the triangle is not right-angled.",
        rule: "Pythagoras' theorem applies only to right triangles; without a right angle, use the sine or cosine rule, or test the sides with the converse first.",
        formula: {
          notation: "right angle given or implied → use a² + b² = c²\nsides 7, 8, 12: 7² + 8² = 113 ≠ 144 = 12² → not right-angled\ncoordinate distance: d² = (Δx)² + (Δy)²",
          meaning: "A right angle must be stated or implied before the theorem applies. The converse can establish it from the sides; otherwise use the sine or cosine rule.",
          example: "In a rectangle 5 cm by 12 cm, the diagonal is the hypotenuse of a right triangle with legs 5 and 12, so d² = 25 + 144 = 169 and d = 13 cm.",
        },
        quickGo: q("Which situation guarantees a right angle for Pythagoras?", [
          c("A rectangle's diagonal with two adjacent sides.", true, "The sides of a rectangle meet at 90°, so the diagonal forms a right triangle with two adjacent sides."),
          c("Any triangle with three known sides.", false, "Three sides alone do not guarantee a right angle. Test the converse first; if the equality fails, use the sine or cosine rule."),
          c("A triangle with two equal sides.", false, "An isosceles triangle can have any apex angle; it is not necessarily right-angled."),
          c("A triangle with sides 7, 8 and 12.", false, "7² + 8² = 113 ≠ 144 = 12², so it is not right-angled."),
        ]),
      },
      {
        heading: "Check the answer against the triangle",
        paragraphs: [
          "The hypotenuse must be the longest side. A calculated hypotenuse shorter than a leg is impossible, and a calculated leg longer than the hypotenuse is impossible. These checks catch a mislabelled c, an addition where a subtraction was needed, and a square root taken of the wrong quantity.",
          "The squares must be non-negative and the final length must be positive; a negative result under the square root means the numbers cannot describe a real right triangle, so check whether the hypotenuse and leg were swapped. Round only at the end: keep the calculator value through any further step and round the final answer sensibly. A length answer needs a unit, and comparing it with the hypotenuse is part of the solution.",
        ],
        keyTerms: ["hypotenuse", "leg", "square root"],
        question: "A student finds a leg of a right triangle as 14.2 cm when its hypotenuse is 13 cm. What should they check first?",
        choices: [
          c("They added the squares instead of subtracting; a leg must be shorter than the hypotenuse.", true, "A leg cannot exceed the hypotenuse, so adding the squares is the likely error."),
          c("Nothing; a leg can be longer than the hypotenuse.", false, "A leg cannot be longer than the hypotenuse. Check whether the squares were added instead of subtracted."),
          c("The units must be square centimetres.", false, "A length is in centimetres, not square centimetres. The value 14.2 cm is also too long."),
          c("The hypotenuse must be 14.2 cm as well.", false, "The hypotenuse is fixed at 13 cm and must be the longest side; 14.2 cm is impossible for a leg."),
        ],
        why: "A leg must be shorter than the hypotenuse, so adding the squares instead of subtracting is the likely error.",
        rule: "Check every Pythagoras answer against the triangle: the hypotenuse is longest, the squares are non-negative, and the final length is positive with a unit.",
        formula: {
          notation: "hypotenuse 13 cm, leg 5 cm\na² = 13² − 5² = 169 − 25 = 144\na = 12 cm < 13 cm ✓\nwrong: a² = 169 + 25 = 194 → a ≈ 13.9 cm > 13 cm ✗\n√(c² − b²) ≠ c − b",
          meaning: "Use the hypotenuse length to judge the answer: every leg must be shorter. Evaluating the squares before the root avoids a false simplification.",
          example: "√(13² − 5²) = √144 = 12, whereas 13 − 5 = 8. The square root applies to the whole difference, not to each term separately.",
        },
        quickGo: q("A right triangle has hypotenuse 10 cm and one leg 6 cm. Which answer is possible for the other leg?", [
          c("8 cm", true, "a² = 10² − 6² = 100 − 36 = 64, so a = 8 cm, shorter than 10 cm."),
          c("11.7 cm", false, "This comes from adding the squares (√136 ≈ 11.7 cm), which is longer than the hypotenuse. Subtract: 100 − 36 = 64, so a = 8 cm."),
          c("4 cm", false, "This computes 10 − 6. Subtract the squares instead: 100 − 36 = 64, so a = 8 cm."),
          c("16 cm", false, "This adds 10 + 6. A leg must be shorter than the hypotenuse; 10² − 6² = 64 gives 8 cm."),
        ]),
      },
    ],
    summary: [
      "Can you identify the hypotenuse as the side opposite the right angle and the longest side?",
      "Can you find a hypotenuse by adding the squares of the legs and taking the positive square root?",
      "Can you find a leg by subtracting the known leg's square from the hypotenuse's square?",
      "Can you explain why √(c² − b²) is not c − b?",
      "Can you use the converse to decide whether a triangle with three given sides is right-angled?",
      "Can you explain why Pythagoras applies only to right triangles and recognise a Pythagorean triple?",
      "Can you check a Pythagoras answer against the hypotenuse, the units and the size of the triangle?",
    ],
  },

  volume: {
    hook:
      "A fish tank is 60 cm long, 30 cm wide and 40 cm high. How much water fills it, and how much glass makes its open top and sides? Both questions use the same three lengths, but one answer counts cubes and the other counts squares. What is the difference?",
    why:
      "Volume and surface area describe two jobs of a container: it holds something and it is made of something. Choosing the face, keeping the unit and scaling by the right power turns the formulas into reliable answers.",
    sections: [
      {
        heading: "Volume counts unit cubes",
        paragraphs: [
          "A cubic centimetre is a cube with 1 cm edges. A cuboid 3 cm by 4 cm by 5 cm packs in layers: one layer holds 3 × 4 = 12 cubes, and there are 5 layers, so it holds 12 × 5 = 60 cubes and its volume is 60 cm³. The rule l × w × h is that count in short form.",
          "Measure every length in the same unit first. A box 1 m by 40 cm by 30 cm needs one unit: in centimetres it is 100 × 40 × 30 = 120,000 cm³, while multiplying 1 × 40 × 30 gives 1,200 with mixed units. The answer is always in cubic units: cm³, m³ or mm³, never cm². A volume cannot be 60 cm², because its index counts the three dimensions you multiplied.",
        ],
        keyTerms: ["cubic centimetre", "volume", "cuboid", "cubic units"],
        question: "A cuboid is 5 cm by 4 cm by 2 cm. What is its volume?",
        choices: [
          c("40 cm³", true, "Volume = l × w × h = 5 × 4 × 2 = 40 cm³."),
          c("11 cm³", false, "This adds 5 + 4 + 2. Volume multiplies the three lengths: 5 × 4 × 2 = 40 cm³."),
          c("40 cm²", false, "The number is right but the unit is wrong. Three lengths multiplied give cubic units: 40 cm³."),
          c("22 cm²", false, "This doubles the sum of the lengths (5 + 4 + 2 = 11), giving 22; volume is the product 5 × 4 × 2 = 40 cm³."),
        ],
        why: "Volume = l × w × h = 5 × 4 × 2 = 40 cm³; three lengths multiplied give cubic units.",
        rule: "Volume counts unit cubes: multiply the three lengths in the same unit and write the answer in cubic units.",
        formula: {
          notation: "V = l × w × h\n3 cm × 4 cm × 5 cm = 60 cm³\n1 m × 40 cm × 30 cm = 100 × 40 × 30 = 120,000 cm³\nmixed units: 1 × 40 × 30 = 1,200 (not a volume)",
          meaning: "Multiplying three lengths counts the unit cubes inside. Convert every length to one unit before multiplying.",
          example: "A 2 cm cube holds 2 × 2 × 2 = 8 cm³. Each layer holds 2 × 2 = 4 cubes and there are 2 layers.",
        },
        quickGo: q("A box is 10 cm by 5 cm by 3 cm. What is its volume?", [
          c("150 cm³", true, "10 × 5 × 3 = 150 cm³."),
          c("18 cm³", false, "This adds 10 + 5 + 3. Multiply the three lengths: 10 × 5 × 3 = 150 cm³."),
          c("150 cm²", false, "The number is right, but three lengths multiplied give cubic units: 150 cm³."),
          c("30 cm³", false, "This multiplies only 10 × 3 and ignores the 5. The product is 10 × 5 × 3 = 150 cm³."),
        ]),
      },
      {
        heading: "A prism is a constant cross-section pushed through a length",
        paragraphs: [
          "A prism has the same cross-section all the way along, such as a chocolate box, a tent or a pipe. Multiply the cross-section area by the length: V = A × l. The face can be a triangle, a trapezium or a circle; the rule does not change.",
          "A cylinder is the circular case. Its face area is πr², so V = πr²h. With radius 2 cm and height 10 cm, V = π × 2² × 10 = 40π cm³, about 125.7 cm³. The radius is 2 cm, not the diameter 4 cm; using the diameter gives 160π cm³, four times too large. The height must be perpendicular to the base: for a slanted cylinder the volume still uses the perpendicular height between the two faces, not the longer slant edge.",
        ],
        keyTerms: ["prism", "cross-section", "cylinder", "perpendicular height"],
        question: "A cylinder has radius 3 cm and height 5 cm. What is its volume in terms of π?",
        choices: [
          c("45π cm³", true, "V = πr²h = π × 3² × 5 = 45π cm³."),
          c("15π cm³", false, "This computes πrh = π × 3 × 5. The circular face is πr² = 9π, so multiply by 5 to get 45π cm³."),
          c("90π cm³", false, "This uses the diameter 6 cm instead of the radius. π × 3² × 5 = 45π cm³."),
          c("30π cm³", false, "This multiplies 2 × 3 × 5 (circumference by height), which is a surface area. Volume is π × 3² × 5 = 45π cm³."),
        ],
        why: "V = πr²h = π × 3² × 5 = 45π cm³.",
        rule: "For any prism, including a cylinder, volume = cross-section area × perpendicular length or height.",
        formula: {
          notation: "prism: V = A × l\ncylinder: V = πr²h\nr = 2 cm, h = 10 cm → V = π × 2² × 10 = 40π ≈ 125.7 cm³\ndiameter 4 cm would give 160π (4 times too large)",
          meaning: "Find the area of the constant cross-section first, then multiply by the perpendicular length or height.",
          example: "A triangular prism with cross-section area 15 cm² and length 6 cm has volume 15 × 6 = 90 cm³.",
        },
        quickGo: q("A prism has cross-section area 12 cm² and length 7 cm. What is its volume?", [
          c("84 cm³", true, "V = A × l = 12 × 7 = 84 cm³."),
          c("19 cm³", false, "This adds 12 + 7. Multiply the cross-section area by the length: 12 × 7 = 84 cm³."),
          c("84 cm²", false, "The number is right, but volume uses cubic units: 84 cm³."),
          c("42 cm³", false, "This halves 84. There is no triangle factor here; V = A × l = 12 × 7 = 84 cm³."),
        ]),
      },
      {
        heading: "Surface area wraps every face",
        paragraphs: [
          "Surface area is the total area of the outside. Cut a box along its edges and unfold it: a cuboid's net has six rectangles, so the area is 2lw + 2lh + 2wh, or 2(lw + lh + wh), where the 2 covers each opposite pair.",
          "For the 3 cm by 4 cm by 5 cm cuboid, the faces are 12, 15 and 20 cm², each appearing twice, so the area is 2(12 + 15 + 20) = 94 cm². The volume is 60 cm³; the two numbers answer different questions and need not match. A closed cylinder has two circles and one curved rectangle: the rectangle is 2πr wide and h tall, so its area is 2πrh and the total is 2πr² + 2πrh. With r = 2 cm and h = 10 cm that is 8π + 40π = 48π cm², about 150.8 cm²; an open end removes one circle.",
        ],
        keyTerms: ["surface area", "net", "cuboid", "cylinder"],
        question: "A cuboid is 2 cm by 3 cm by 4 cm. What is its surface area?",
        choices: [
          c("52 cm²", true, "Faces: 2×3 = 6, 2×4 = 8, 3×4 = 12. Each appears twice, so SA = 2(6 + 8 + 12) = 52 cm²."),
          c("26 cm²", false, "This adds the three different faces 6 + 8 + 12 = 26, but each face appears twice. Double to get 52 cm²."),
          c("24 cm³", false, "24 is the volume (2 × 3 × 4). Surface area adds the six faces: 2(6 + 8 + 12) = 52 cm²."),
          c("52 cm³", false, "The number is right but the unit is wrong. Surface area counts squares: 52 cm²."),
        ],
        why: "Faces: 2×3 = 6, 2×4 = 8, 3×4 = 12. Each appears twice, so SA = 2(6 + 8 + 12) = 52 cm².",
        rule: "Surface area adds the areas of every face: a cuboid has three pairs of faces, and a closed cylinder has two circles plus a curved rectangle.",
        formula: {
          notation: "cuboid: S = 2(lw + lh + wh)\n3 × 4 × 5: 2(12 + 15 + 20) = 2 × 47 = 94 cm²\ncylinder: S = 2πr² + 2πrh\nr = 2, h = 10: S = 8π + 40π = 48π ≈ 150.8 cm²",
          meaning: "Unfold the solid into its net and add every face. Opposite faces of a cuboid match and appear in pairs.",
          example: "A 3 cm cube has six faces of 3² = 9 cm² each, so its surface area is 6 × 9 = 54 cm².",
        },
        quickGo: q("A closed cylinder has radius 1 cm and height 4 cm. What is its total surface area in terms of π?", [
          c("10π cm²", true, "2πr² + 2πrh = 2π(1)² + 2π(1)(4) = 2π + 8π = 10π cm²."),
          c("8π cm²", false, "This is only the curved part 2πrh = 8π. Add the two circular ends 2πr² = 2π to get 10π cm²."),
          c("9π cm²", false, "This is πr² + 2πrh = π + 8π; there are two circular ends, so add 2π to get 10π cm²."),
          c("10π cm³", false, "The number is right but surface area uses square units: 10π cm²."),
        ]),
      },
      {
        heading: "Scaling: lengths once, area twice, volume three times",
        paragraphs: [
          "Multiply every length by the scale factor k. Then every area becomes k² times larger and every volume k³ times larger. A 3 cm cube has volume 27 cm³ and surface area 54 cm²; a 6 cm cube has 216 cm³ and 216 cm². The side doubled, so volume grew 8 times and area only 4 times.",
          "The rule follows from the formulas: volume multiplies three lengths, so each k counts once (k × k × k = k³); area multiplies two lengths, so it gets k²; a single length gets just k. The rule is about dimensions, so it fits every solid. It also explains the surface-to-volume ratio: a small object has much surface for its volume, while a large one of the same shape has less, because volume grows as k³ and surface area only as k². That is why a cell cannot grow forever: its surface cannot feed its volume.",
        ],
        keyTerms: ["scale factor", "surface-to-volume ratio", "dimensions"],
        question: "A cube's side length is tripled. By what factor does its volume increase?",
        choices: [
          c("27", true, "Three lengths each grow by 3, so the volume grows by 3 × 3 × 3 = 27."),
          c("3", false, "Three lengths each grow by 3, so the volume grows by 3 × 3 × 3 = 27, not 3."),
          c("9", false, "9 = 3² is the area factor. Volume multiplies three lengths, so the factor is 3³ = 27."),
          c("6", false, "This adds the three length factors 3 + 3 + 3. They multiply: 3 × 3 × 3 = 27."),
        ],
        why: "Volume multiplies three lengths, so tripling every length multiplies volume by 3³ = 27.",
        rule: "Under a scale factor k, lengths multiply by k, areas by k² and volumes by k³.",
        formula: {
          notation: "scale factor k: length × k, area × k², volume × k³\nk = 2: area × 4, volume × 8\ncube 3 cm → 6 cm: V 27 → 216 cm³ (÷ 27 = 8), SA 54 → 216 cm² (÷ 54 = 4)\nsurface-to-volume ratio falls as size grows",
          meaning: "Each dimension contributes one factor of k. Area uses two dimensions and volume uses three, so the factors are k² and k³.",
          example: "Doubling a cube from side 3 cm to 6 cm multiplies its volume by 8 and its surface area by 4. The larger cube holds eight times more but needs only four times the wrapping.",
        },
        quickGo: q("A model is enlarged by scale factor 4. By what factor does its surface area change?", [
          c("16", true, "Surface area multiplies two lengths, so the factor is 4² = 16."),
          c("4", false, "4 is the length factor. Area multiplies two lengths, so the factor is 4² = 16."),
          c("64", false, "64 = 4³ is the volume factor. Surface area multiplies two lengths, so it grows by 4² = 16."),
          c("8", false, "This doubles the length factor 4. The area factor is k² = 4² = 16."),
        ]),
      },
      {
        heading: "Capacity is volume in everyday units",
        paragraphs: [
          "One cubic centimetre holds one millilitre: 1 cm³ = 1 mL. A litre is 1,000 millilitres, so 1 L = 1,000 cm³. A cubic metre is 100 cm on each edge, so 1 m³ = 100 × 100 × 100 = 1,000,000 cm³ = 1,000 L. A cubic metre is a thousand litres, not a hundred.",
          "The fish tank holds 60 × 30 × 40 = 72,000 cm³. Divide by 1,000 to get 72 L. A 2.5 L bottle holds 2,500 cm³. Capacity usually means the space inside a container, while volume usually means the space a solid takes; the quantity underneath is the same. With thick walls, the outside dimensions give a larger volume than the capacity.",
        ],
        keyTerms: ["capacity", "cubic metre", "litre", "volume"],
        question: "How many litres are in 1 m³?",
        choices: [
          c("1,000 L", true, "1 m³ = 100³ cm³ = 1,000,000 cm³, and dividing by 1,000 gives 1,000 L."),
          c("100 L", false, "1 m³ is 100 cm on each edge, so its volume is 100³ = 1,000,000 cm³. Divide by 1,000 to get 1,000 L."),
          c("10,000 L", false, "This uses 100² = 10,000 cm² (an area). Volume uses 100³ = 1,000,000 cm³ = 1,000 L."),
          c("1 L", false, "1 L = 1,000 cm³, which is much smaller than 1 m³. 1 m³ = 1,000 L."),
        ],
        why: "1 m³ = 100 × 100 × 100 = 1,000,000 cm³, and dividing by 1,000 gives 1,000 L.",
        rule: "1 cm³ = 1 mL, 1 L = 1,000 cm³, and 1 m³ = 1,000,000 cm³ = 1,000 L.",
        formula: {
          notation: "1 cm³ = 1 mL\n1 L = 1,000 cm³\n1 m³ = 100³ cm³ = 1,000,000 cm³ = 1,000 L\nfish tank: 60 × 30 × 40 = 72,000 cm³ = 72 L\n2.5 L = 2,500 cm³",
          meaning: "Capacity is a volume measured in litres or millilitres. Multiply by 1,000 to change litres to cm³, and divide by 1,000 for the reverse.",
          example: "A 1.5 L bottle holds 1,500 cm³, because 1.5 × 1,000 = 1,500.",
        },
        quickGo: q("A jug holds 3.5 L. What is its capacity in cm³?", [
          c("3,500 cm³", true, "1 L = 1,000 cm³, so 3.5 × 1,000 = 3,500 cm³."),
          c("350 cm³", false, "This multiplies by 100 instead of 1,000. 3.5 L = 3.5 × 1,000 = 3,500 cm³."),
          c("35,000 cm³", false, "This multiplies by 10,000. 1 L = 1,000 cm³, so 3.5 L = 3,500 cm³."),
          c("3.5 cm³", false, "One litre is 1,000 cm³, so 3.5 L is much larger: 3,500 cm³."),
        ]),
      },
      {
        heading: "Check the quantity, the units and the size",
        paragraphs: [
          "Name what is wanted before you calculate. Filling means volume and wrapping means surface area; a length is neither. Water, concrete and air ask for volume; paint, glass and wrapping paper ask for surface area; how long asks for a length. Then check the unit and the size: volume is in cubic units and surface area in square units.",
          "A 3 cm by 4 cm by 5 cm box holds 60 cm³; a claim of 94 cm³ or 60 cm² is wrong even with correct multiplication. A cylinder's volume is about three times a matching cuboid because π is a little over 3. Keep exact values until the end: write 40π cm³, then round to 125.7 cm³. Rounding π first carries the error through every step. Say when an answer is rounded, and check the answer catches a diameter used as a radius or a missing factor of 2.",
        ],
        keyTerms: ["volume", "surface area", "cubic units", "square units"],
        question: "A question asks how much paint covers the outside of a box. Which quantity is wanted?",
        choices: [
          c("Surface area, in square units.", true, "Paint covers the outside faces, so the question asks for surface area in square units."),
          c("Volume, in cubic units.", false, "Volume is the space inside (filling). Paint covers the outside, so surface area in square units is wanted."),
          c("Perimeter, in centimetres.", false, "Perimeter is a distance round a flat shape, not the area of all faces."),
          c("Capacity, in litres.", false, "Capacity measures the space inside the box, not the paint covering its outside."),
        ],
        why: "Paint covers the outside faces, so the question asks for surface area in square units.",
        rule: "Decide whether the question asks for filling (volume), wrapping (surface area) or length, then check the unit and the size of the answer.",
        formula: {
          notation: "filling → volume, cubic units (cm³)\nwrapping/paint → surface area, square units (cm²)\nbox 3 × 4 × 5: V = 60 cm³, S = 94 cm²\ncylinder r = 2, h = 10: V = 40π ≈ 125.7 cm³; S = 48π ≈ 150.8 cm²\ncheck against 3 × 4 × 10 = 120 cm³",
          meaning: "The question's verb tells you which quantity to find. The unit then confirms it: cubic for volume, square for surface area, plain for length.",
          example: "An open cylinder with radius 2 cm and height 10 cm has one circular end and the curved surface: S = πr² + 2πrh = 4π + 40π = 44π cm².",
        },
        quickGo: q("A water tank is 2 m by 1 m by 1.5 m. Which calculation gives the volume of water it holds?", [
          c("V = 2 × 1 × 1.5 = 3 m³", true, "Multiply the three lengths: 2 × 1 × 1.5 = 3 m³."),
          c("S = 2(2×1 + 2×1.5 + 1×1.5) = 13 m²", false, "This is the surface area of the tank, not the water it holds. Volume is 2 × 1 × 1.5 = 3 m³."),
          c("P = 2(2 + 1) = 6 m", false, "This is a perimeter, not a volume. Multiply the three lengths to get 3 m³."),
          c("V = 2 + 1 + 1.5 = 4.5 m³", false, "This adds the lengths. Volume multiplies them: 2 × 1 × 1.5 = 3 m³."),
        ]),
      },
    ],
    summary: [
      "Can you calculate the volume of a cuboid and explain why the unit is cubed?",
      "Can you use V = A × l for a prism and V = πr²h for a cylinder?",
      "Can you calculate the surface area of a cuboid and a closed cylinder?",
      "Can you explain why surface area uses the radius, not the diameter, in πr²?",
      "Can you scale lengths, areas and volumes by k, k² and k³?",
      "Can you convert between cm³, mL, litres and m³?",
      "Can you convert all lengths to the same unit before calculating a volume?",
      "Can you decide whether a question asks for filling or wrapping, and check the unit at the end?",
    ],
  },

  transformations: {
    hook:
      "A logo is a triangle with corners at (1, 1), (3, 1) and (1, 2). A designer slides it, flips it, turns it and enlarges it. What information fully describes each move? A picture alone does not say which move was made.",
    why:
      "Transformations describe how shapes repeat and how screens move, and they carry two big ideas: invariance (what stays the same) and similarity (what changes by a common factor). Naming the image points makes each description testable.",
    sections: [
      {
        heading: "A transformation is a rule for every point",
        paragraphs: [
          "A transformation maps each point of a shape to an image point. The original is the object and the result is the image, marked with primes: A maps to A′. Apply the rule to every vertex, not just the easy ones; once the vertices sit in place, the sides follow.",
          "Translation, reflection and rotation are rigid moves: they keep every length and every angle, so the image is congruent. Enlargement keeps every angle and multiplies every length by the same factor, so its image is similar, not congruent unless the factor is 1 or −1. Orientation is a second check: translation keeps the shape facing the same way, reflection reverses the vertex order so a clockwise triangle becomes anticlockwise, rotation keeps the order and turns the shape, and a negative scale factor places the image on the opposite side of the centre and turns the shape through 180° while keeping the vertex order.",
        ],
        keyTerms: ["transformation", "image", "congruent", "similar", "orientation"],
        question: "A shape is reflected in a mirror line. Which property changes?",
        choices: [
          c("The order of the vertices is reversed.", true, "A reflection keeps lengths and angles but reverses orientation, so the vertex order flips."),
          c("The side lengths change.", false, "A reflection keeps every length and angle; it is a rigid move, so the image is congruent."),
          c("The angles change.", false, "A reflection preserves angles. It reverses orientation, not angle size."),
          c("The area doubles.", false, "A reflection keeps lengths, so area is unchanged. Only orientation reverses."),
        ],
        why: "A reflection keeps lengths and angles but reverses the order of the vertices, so orientation changes.",
        rule: "Translations, reflections and rotations keep lengths and angles (congruent); enlargements keep angles and multiply lengths by one scale factor (similar unless the factor is 1 or −1).",
        formula: {
          notation: "object → image: A → A′\ntranslation: same size, same orientation\nreflection: same size, reversed orientation\nrotation: same size, same orientation\nenlargement: similar, lengths × k, area × k²",
          meaning: "Rigid moves preserve lengths, angles and area. An enlargement changes size by one scale factor while keeping every angle.",
          example: "A triangle reflected in a vertical line keeps its side lengths and angles, but its clockwise labels become anticlockwise. A triangle enlarged by factor 2 keeps its angles but doubles every side.",
        },
        quickGo: q("Which transformation always produces a congruent image?", [
          c("A rotation.", true, "A rotation is a rigid move, so it keeps every length and angle and produces a congruent image."),
          c("An enlargement with scale factor 2.", false, "Scale factor 2 doubles lengths, so the image is similar, not congruent."),
          c("An enlargement with scale factor 0.5.", false, "This halves lengths, so the image is smaller and not congruent."),
          c("Any transformation that keeps angles.", false, "Enlargements keep angles but change lengths, so keeping angles alone does not make a shape congruent."),
        ]),
      },
      {
        heading: "Translation: add the same vector to every point",
        paragraphs: [
          "A translation slides a shape without turning or flipping it. A column vector describes it: the top number is the horizontal change and the bottom number the vertical change, with right and up positive and left and down negative. The vector (4, −1) means 4 right and 1 down.",
          "To translate a point, add the vector to its coordinates. Take A(1, 2), B(3, 2) and C(2, 4) and the vector (4, −1): the images are A′(5, 1), B′(7, 1) and C′(6, 3). Every vertex moves the same distance in the same direction, so sides stay parallel and equal and angles do not change. A translation has no fixed points unless the vector is zero, so the vector is part of a complete description.",
        ],
        keyTerms: ["translation", "column vector", "fixed points"],
        question: "A point P(2, 5) is translated by the vector (3, −4). What is its image P′?",
        choices: [
          c("(5, 1)", true, "Add the vector to the point: (2 + 3, 5 + (−4)) = (5, 1)."),
          c("(5, 9)", false, "This adds 4 instead of subtracting it: 5 + 4 = 9. The bottom number −4 means 4 down, so 5 − 4 = 1."),
          c("(−1, 1)", false, "This subtracts 3 from x. A positive top number 3 means 3 right, so 2 + 3 = 5."),
          c("(6, −20)", false, "This multiplies the coordinates instead of adding the vector. Add: (2 + 3, 5 + (−4)) = (5, 1)."),
        ],
        why: "Add the vector to the point: (2 + 3, 5 + (−4)) = (5, 1).",
        rule: "A translation adds the same column vector to every vertex, so lengths, angles and orientation stay the same.",
        formula: {
          notation: "translation vector (4, −1): 4 right, 1 down\nA(1, 2) → (1 + 4, 2 − 1) = A′(5, 1)\nB(3, 2) → B′(7, 1)\nC(2, 4) → C′(6, 3)\nzero vector (0, 0) fixes every point",
          meaning: "The top number adds to x and the bottom number adds to y. Every point moves by the same column vector.",
          example: "The vector (3, −4) moves every point 3 right and 4 down. So (2, 7) maps to (2 + 3, 7 − 4) = (5, 3).",
        },
        quickGo: q("A shape is translated by (−2, 5). How does each vertex move?", [
          c("2 left and 5 up.", true, "The top number −2 means 2 left and the bottom number 5 means 5 up."),
          c("2 left and 5 down.", false, "The bottom number +5 is positive, so it moves up. The vector (−2, 5) means 2 left and 5 up."),
          c("2 right and 5 up.", false, "The top number −2 is negative, so it moves left. The vector means 2 left and 5 up."),
          c("5 left and 2 up.", false, "The top number is horizontal and the bottom is vertical: −2 means 2 left, 5 means 5 up."),
        ]),
      },
      {
        heading: "Reflection: each point crosses the line at the same distance",
        paragraphs: [
          "A reflection flips a shape across a mirror line. A point and its image sit on opposite sides, each the same perpendicular distance from the line, so the line cuts the segment between them at a right angle in the middle. Points on the line do not move, so the line is fixed, and a reflection reverses the order of the vertices: a clockwise label becomes anticlockwise.",
          "Each mirror line has a coordinate rule. For the vertical line x = a, y stays and x becomes 2a − x. For the horizontal line y = b, x stays and y becomes 2b − y. For y = x the coordinates swap, so (x, y) becomes (y, x), and for y = −x, (x, y) becomes (−y, −x). These rules are shortcuts for the same construction.",
        ],
        keyTerms: ["reflection", "mirror line", "perpendicular", "fixed"],
        question: "A point Q(4, 1) is reflected in the line y = x. What is its image?",
        choices: [
          c("(1, 4)", true, "Reflection in y = x swaps the coordinates, so (4, 1) maps to (1, 4)."),
          c("(−4, 1)", false, "This changes the sign of x, which is a reflection in the y-axis. In y = x the coordinates swap: (4, 1) → (1, 4)."),
          c("(4, −1)", false, "This changes the sign of y, which is a reflection in the x-axis. In y = x swap the coordinates: (1, 4)."),
          c("(−1, −4)", false, "This is the rule for reflection in y = −x, not y = x. Swap the coordinates to get (1, 4)."),
        ],
        why: "Reflection in y = x swaps the coordinates, so (4, 1) maps to (1, 4).",
        rule: "A reflection flips each point across the mirror line at equal perpendicular distance, keeps points on the line fixed, and reverses vertex order.",
        formula: {
          notation: "in y = x: (x, y) → (y, x)\n(1, 2) → (2, 1); (3, 2) → (2, 3); (2, 4) → (4, 2)\nin y = −x: (x, y) → (−y, −x)\nin x = a: (x, y) → (2a − x, y)\nin y = b: (x, y) → (x, 2b − y)",
          meaning: "The mirror line is the perpendicular bisector of the segment joining each point to its image. Points on the line map to themselves.",
          example: "Reflecting (5, 2) in the vertical line x = 3 sends it to (2 × 3 − 5, 2) = (1, 2). Both points are 2 units from the line x = 3.",
        },
        quickGo: q("A point R(3, 5) is reflected in the x-axis. What is its image?", [
          c("(3, −5)", true, "Reflecting in the x-axis keeps x and changes the sign of y: (3, 5) → (3, −5)."),
          c("(−3, 5)", false, "This reflects in the y-axis. Reflecting in the x-axis keeps x and changes the sign of y: (3, −5)."),
          c("(−3, −5)", false, "This changes both signs, which is a half-turn about the origin. The x-axis reflection keeps x and flips y: (3, −5)."),
          c("(5, 3)", false, "This swaps the coordinates, which is a reflection in y = x. The x-axis keeps x and flips y: (3, −5)."),
        ]),
      },
      {
        heading: "Rotation: turn about a centre through a stated angle",
        paragraphs: [
          "A rotation turns a shape about a fixed centre. A full description needs three things: the angle, the direction and the centre. The centre is a point, not a shape, and without it the same angle gives a different image. A rotation keeps lengths, angles and order, but the shape faces a new way.",
          "About the origin, the common turns have simple rules: a 90° clockwise turn maps (x, y) to (y, −x), a 180° turn maps (x, y) to (−x, −y), and a 90° anticlockwise turn maps (x, y) to (−y, x); a 270° clockwise turn is the same as a 90° anticlockwise turn. For another centre, subtract the centre, apply the rule, then add the centre back. For example, A(1, 1), B(3, 1) and C(1, 2) turn 90° clockwise about the origin to A′(1, −1), B′(1, −3) and C′(2, −1), and the order A, B, C still runs clockwise.",
        ],
        keyTerms: ["rotation", "centre", "origin", "clockwise"],
        question: "A point S(2, 5) is rotated 90° clockwise about the origin. What is its image?",
        choices: [
          c("(5, −2)", true, "For 90° clockwise about the origin, (x, y) → (y, −x), so (2, 5) → (5, −2)."),
          c("(−5, 2)", false, "This is a 90° anticlockwise turn: (−y, x) = (−5, 2). Clockwise gives (y, −x) = (5, −2)."),
          c("(−2, −5)", false, "This is a 180° turn: (−x, −y). A 90° clockwise turn gives (y, −x) = (5, −2)."),
          c("(2, −5)", false, "This flips only the y-coordinate, like a reflection in the x-axis. A 90° clockwise turn swaps the coordinates and changes the sign of the new y: (5, −2)."),
        ],
        why: "For 90° clockwise about the origin, (x, y) → (y, −x), so (2, 5) → (5, −2).",
        rule: "A rotation needs an angle, a direction and a centre; about the origin, 90° clockwise is (x, y) → (y, −x) and 180° is (x, y) → (−x, −y).",
        formula: {
          notation: "about origin:\n90° clockwise: (x, y) → (y, −x)\n180°: (x, y) → (−x, −y)\n90° anticlockwise: (x, y) → (−y, x)\nexample: (1, 1) → 90° CW → (1, −1)\nother centre C: subtract C, rotate, add C",
          meaning: "A quarter turn swaps the coordinates and changes one sign; a half turn changes both signs. A rotation keeps the distance from the centre and the vertex order.",
          example: "Rotating (3, 0) by 90° clockwise about the origin gives (0, −3), because the positive x-direction turns to the negative y-direction. The distance from the origin stays 3.",
        },
        quickGo: q("A point T(4, 2) is rotated 180° about the origin. What is its image?", [
          c("(−4, −2)", true, "A 180° turn maps (x, y) to (−x, −y), so (4, 2) → (−4, −2)."),
          c("(4, −2)", false, "This reflects in the x-axis, changing only y. A 180° turn changes both signs: (−4, −2)."),
          c("(−4, 2)", false, "This reflects in the y-axis, changing only x. A 180° turn changes both signs: (−4, −2)."),
          c("(−2, −4)", false, "This is the rule (−y, −x) for reflection in y = −x. A 180° rotation is (−x, −y) = (−4, −2)."),
        ]),
      },
      {
        heading: "Enlargement: multiply the distance from the centre",
        paragraphs: [
          "An enlargement needs a centre and a scale factor. Draw a ray from the centre through each vertex and measure its distance; the image sits on the same ray at the factor times that distance. A factor above 1 enlarges, a factor between 0 and 1 shrinks, a factor of 1 changes nothing, and the centre is fixed.",
          "From the origin with factor k, (x, y) maps to (kx, ky). With k = 2, A(1, 1), B(3, 1) and C(1, 2) map to A′(2, 2), B′(6, 2) and C′(2, 4): every side is twice as long, so the perimeter doubles, every angle is unchanged, and the area is multiplied by k² (here 4). A negative factor puts the image on the opposite ray: k = −1 maps (x, y) to (−x, −y), keeping the size and turning the shape 180°, and k = −2 also doubles every length. A negative enlargement is not a reflection; it is a 180° turn plus a scaling, and the area factor k² stays positive.",
        ],
        keyTerms: ["enlargement", "scale factor", "centre", "negative enlargement"],
        question: "A rectangle 3 cm by 2 cm is enlarged by scale factor 4. What is the area of the image?",
        choices: [
          c("96 cm²", true, "Area scales by k²: 4² = 16, and 16 × (3 × 2) = 96 cm²."),
          c("24 cm²", false, "This multiplies the area 6 cm² by 4, but area is multiplied by k² = 16: 6 × 16 = 96 cm²."),
          c("48 cm²", false, "The image has sides 12 cm and 8 cm, so its area is 12 × 8 = 96 cm². The factor for area is k² = 16."),
          c("12 cm²", false, "This doubles 6 cm². Scale factor 4 multiplies lengths by 4 and area by 4² = 16, giving 96 cm²."),
        ],
        why: "Area scales by k²: 4² = 16, and 16 × (3 × 2) = 96 cm².",
        rule: "An enlargement with scale factor k multiplies every length by k and the area by k² from a stated centre; a negative k places the image on the opposite ray and turns it 180°.",
        formula: {
          notation: "from origin: (x, y) → (kx, ky)\nk = 2: (1, 1) → (2, 2); (3, 1) → (6, 2); (1, 2) → (2, 4)\nlengths × k, area × k², angles unchanged\nk = −1: (x, y) → (−x, −y), half-turn about centre",
          meaning: "Every distance from the centre multiplies by k. A negative k sends the image to the opposite side of the centre and turns the shape by 180°.",
          example: "A 2 cm by 5 cm rectangle has area 10 cm². Enlarged by factor 3, its sides become 6 cm and 15 cm, its area is 90 cm² = 9 × 10 cm², and every angle stays 90°.",
        },
        quickGo: q("A shape of area 5 cm² is enlarged by scale factor 3. What is the area of the image?", [
          c("45 cm²", true, "Area scales by k² = 3² = 9, so 5 × 9 = 45 cm²."),
          c("15 cm²", false, "This multiplies by 3, which is the length factor. Area scales by k² = 9, giving 45 cm²."),
          c("30 cm²", false, "30 cm² is 5 × 6, not 5 × 9. The area factor is k² = 3² = 9, so 45 cm²."),
          c("135 cm²", false, "This uses k³ = 27, which would be a volume factor. Area scales by k² = 9, giving 45 cm²."),
        ]),
      },
      {
        heading: "Describe fully, then check the invariants",
        paragraphs: [
          "Each transformation has its own full description. Give the vector for a translation and the mirror line for a reflection. Give the angle, the direction and the centre for a rotation. Give the centre and the scale factor for an enlargement. “It turned” is not a description; the marks need the values that fix the image.",
          "Check size and order first. Equal lengths and angles with the same order mean a translation or a rotation. Equal lengths and angles with reversed order mean a reflection. Lengths changed by a common factor, with angles unchanged, mean an enlargement, and a size change with reversed order means a reflection combined with an enlargement. Then test one point: for a rotation the distance from the centre must not change; for a reflection the mirror line halves the segment between point and image; for an enlargement the centre, the point and the image lie on one line.",
        ],
        keyTerms: ["vector", "mirror line", "centre", "scale factor"],
        question: "A shape and its image have equal lengths and angles, but the order of the vertices is reversed. Which single transformation is it?",
        choices: [
          c("A reflection.", true, "Equal lengths and angles with reversed vertex order is the signature of a reflection."),
          c("A translation.", false, "A translation keeps orientation, so the vertex order would stay the same."),
          c("A rotation.", false, "A rotation keeps orientation; only a reflection reverses the order of the vertices."),
          c("An enlargement with negative scale factor.", false, "A negative enlargement keeps orientation (it is a half-turn plus scaling). Reversed order means a reflection."),
        ],
        why: "Equal lengths and angles with reversed vertex order is the signature of a reflection.",
        rule: "A complete description names every parameter: vector, mirror line, angle with direction and centre, or centre and scale factor.",
        formula: {
          notation: "translation → vector\nreflection → mirror line\nrotation → angle, direction and centre\nenlargement → centre and scale factor\ncheck rotation: distance from centre unchanged\ncheck reflection: mirror line bisects point-image segment",
          meaning: "Each transformation has its own list of required values. Checking size and vertex order narrows the type before you test a point.",
          example: "A 90° clockwise rotation about (0, 0) is described fully only when the angle 90°, the direction clockwise and the centre (0, 0) are all stated.",
        },
        quickGo: q("A shape is mapped to a congruent image in the same orientation. Which single move could it be?", [
          c("A translation or a rotation.", true, "Congruent with the same orientation fits a translation or a rotation."),
          c("A reflection.", false, "A reflection reverses orientation. Same orientation and same size fits a translation or a rotation."),
          c("An enlargement with scale factor 0.5.", false, "This halves lengths, so the image is not congruent."),
          c("An enlargement with scale factor 2.", false, "Scale factor 2 doubles lengths, so the image is similar, not congruent."),
        ]),
      },
      {
        heading: "Sequences and a single equal transformation",
        paragraphs: [
          "Two transformations in a row can match one single transformation. A 180° turn about the origin maps (x, y) to (−x, −y), and a reflection in the x-axis then maps that to (−x, y), which is exactly a reflection in the y-axis. Both routes move every point the same way, so they are equivalent.",
          "Not every pair reduces to one basic move: a reflection followed by a slide along its own line is a glide reflection, which is not a translation, reflection, rotation or enlargement. Order matters too: a rotation then a translation usually differs from the translation then the rotation. For a sequence, apply moves in order and track each vertex; for one equal move, test a candidate on all vertices, not only the vertex that gave you the idea.",
        ],
        keyTerms: ["glide reflection", "sequence", "equivalent"],
        question: "A shape is rotated 180° about the origin and then reflected in the x-axis. Which single transformation is equivalent?",
        choices: [
          c("Reflection in the y-axis.", true, "(x, y) → 180° → (−x, −y) → reflect in x-axis → (−x, y), which is reflection in the y-axis."),
          c("Reflection in the x-axis.", false, "Check a point: (x, y) → 180° → (−x, −y) → reflect x-axis → (−x, y). That is the y-axis, not the x-axis."),
          c("Translation by (−2x, 0).", false, "Translations add a fixed vector, not multiply coordinates. The combined rule (x, y) → (−x, y) is a reflection in the y-axis."),
          c("Rotation of 90° about the origin.", false, "A 90° turn changes (x, y) to (−y, x) or (y, −x); here (x, y) becomes (−x, y), a reflection in the y-axis."),
        ],
        why: "(x, y) → 180° → (−x, −y) → reflect in x-axis → (−x, y), which is reflection in the y-axis.",
        rule: "Apply a sequence in order to every vertex; if the combined rule matches one basic transformation on all vertices, the two are equivalent.",
        formula: {
          notation: "180° about origin: (x, y) → (−x, −y)\nthen reflect in x-axis: (−x, −y) → (−x, y)\nresult: (x, y) → (−x, y) = reflection in y-axis\nreflection then slide along its line = glide reflection\norder matters: rotation then translation ≠ translation then rotation",
          meaning: "Follow one vertex through the transformations in order. If the net rule is a familiar coordinate rule for every vertex, the sequence equals that single transformation.",
          example: "Test (3, 1): 180° gives (−3, −1); reflecting in the x-axis gives (−3, 1). The net rule (x, y) → (−x, y) is a reflection in the y-axis.",
        },
        quickGo: q("What single transformation is equivalent to a reflection in the x-axis followed by a reflection in y = x?", [
          c("A 90° anticlockwise rotation about the origin.", true, "(x, y) → (x, −y) → (−y, x), which is a 90° anticlockwise rotation about the origin."),
          c("A 90° clockwise rotation about the origin.", false, "A 90° clockwise turn maps (x, y) to (y, −x). Here the result is (−y, x), which is 90° anticlockwise."),
          c("A reflection in the y-axis.", false, "Check (2, 3): reflect in the x-axis gives (2, −3); reflect in y = x gives (−3, 2). That is (−y, x), not (−x, y)."),
          c("A reflection in y = −x.", false, "Reflection in y = −x maps (x, y) to (−y, −x). The two reflections here give (−y, x), a rotation."),
        ]),
      },
    ],
    summary: [
      "Can you explain what stays the same and what changes under a transformation?",
      "Can you translate a shape using a column vector and describe the translation fully?",
      "Can you reflect a point or shape in a horizontal, vertical or diagonal mirror line?",
      "Can you rotate a shape about a centre given the angle and direction?",
      "Can you enlarge a shape from a centre by a positive, fractional or negative scale factor?",
      "Can you explain the difference between the length factor and the area factor under enlargement?",
      "Can you write a complete description for each transformation and check size, angle and orientation?",
      "Can you combine two transformations and test whether they equal one single transformation?",
    ],
  },

  vectors: {
    hook:
      "A delivery drone leaves a depot. It flies 3 km east and 2 km south, then 1 km west and 4 km north. Where is it now? The two legs become one change: 2 km east and 2 km north. Why is this one change different from the total distance flown?",
    why:
      "Vectors describe size and direction together, so forces, velocities and displacements share one set of rules. They also turn geometry into algebra: parallel sides, equal segments and midpoints can be proved by calculating with parts.",
    sections: [
      {
        heading: "A vector is a change, not a place",
        paragraphs: [
          "A vector records a change: it says how far to move across and how far to move up. The top number is the horizontal part and the bottom number is the vertical part, so (3, −2) means 3 right and 2 down. Right and up are positive; left and down are negative.",
          "The point (3, −2) is a position, while the vector (3, −2) is a change of place. The point sits at the origin; the vector can start anywhere. The arrow from (1, 1) to (4, −1) has parts (3, −2), and so does the arrow from (5, 5) to (8, 3): they are the same vector in two places. The vector from A to B is B − A, and the reverse BA is A − B = −AB, with the same length and opposite direction.",
        ],
        keyTerms: ["vector", "horizontal", "vertical", "position"],
        question: "What is the vector from A(2, 1) to B(5, 5)?",
        choices: [
          c("(3, 4)", true, "Vector AB = B − A = (5 − 2, 5 − 1) = (3, 4)."),
          c("(7, 6)", false, "This adds the coordinates. The vector is end minus start: (5 − 2, 5 − 1) = (3, 4)."),
          c("(−3, −4)", false, "This is the vector from B to A. From A to B is end − start = (3, 4)."),
          c("(3, 5)", false, "The y-part is 5 − 1 = 4, not 5. So the vector is (3, 4)."),
        ],
        why: "Vector AB = B − A = (5 − 2, 5 − 1) = (3, 4).",
        rule: "A vector is a displacement with horizontal and vertical parts; the vector from A to B is B − A, and BA = −AB.",
        formula: {
          notation: "vector (3, −2): 3 right, 2 down\nfrom A(1, 1) to B(4, −1): B − A = (4 − 1, −1 − 1) = (3, −2)\nfrom (5, 5) to (8, 3): (8 − 5, 3 − 5) = (3, −2)\nBA = −AB",
          meaning: "End minus start gives the vector from one point to another. Equal vectors have equal parts even when they start in different places.",
          example: "From R(2, 5) to S(6, 1): S − R = (6 − 2, 1 − 5) = (4, −4), which means 4 right and 4 down. Its reverse is SR = (−4, 4).",
        },
        quickGo: q("What is the vector from P(4, 2) to Q(1, 6)?", [
          c("(−3, 4)", true, "Q − P = (1 − 4, 6 − 2) = (−3, 4)."),
          c("(3, −4)", false, "This is P − Q, the reverse vector QP. From P to Q is (1 − 4, 6 − 2) = (−3, 4)."),
          c("(5, 8)", false, "This adds the coordinates; the vector is end minus start: (1 − 4, 6 − 2) = (−3, 4)."),
          c("(−3, −4)", false, "The y-part is 6 − 2 = +4, not −4. The vector is (−3, 4)."),
        ]),
      },
      {
        heading: "Adding vectors: join tip to tail",
        paragraphs: [
          "Add vectors part by part: add the horizontal parts to each other, then add the vertical parts. With a = (3, −2) and b = (−1, 4), a + b = (2, 2). Draw a first, start b where a ends, and the resultant runs from the start to the finish.",
          "The order of addition does not matter: a + b = b + a. The two vectors form a parallelogram and both orders give the same diagonal. Two forces acting together add in the same way, and the parts give the same answer as the drawing. The zero vector (0, 0) means no displacement and changes nothing; a journey back to the start has zero resultant, although its distance is not zero.",
        ],
        keyTerms: ["resultant", "parallelogram", "zero vector", "horizontal", "vertical"],
        question: "Add a = (2, 5) and b = (4, −3).",
        choices: [
          c("(6, 2)", true, "Add matching parts: (2 + 4, 5 + (−3)) = (6, 2)."),
          c("(6, 8)", false, "This adds 5 + 3 instead of 5 + (−3). Add the signed parts: 5 + (−3) = 2, so (6, 2)."),
          c("(2, 8)", false, "This subtracts 2 from 4 horizontally. Add the parts: 2 + 4 = 6, so (6, 2)."),
          c("(8, 2)", false, "This adds 2 × 4 = 8 horizontally instead of 2 + 4. The horizontal part is 6, so (6, 2)."),
        ],
        why: "Add matching parts: (2 + 4, 5 + (−3)) = (6, 2).",
        rule: "Add vectors by adding their horizontal parts and their vertical parts; the resultant joins start to finish and a + b = b + a.",
        formula: {
          notation: "a = (3, −2), b = (−1, 4)\na + b = (3 + (−1), −2 + 4) = (2, 2)\nb + a = (−1 + 3, 4 + (−2)) = (2, 2)\n(0, 0) is the zero vector: no displacement",
          meaning: "The parts act independently. The resultant is the single vector with the same total horizontal and vertical change as both vectors together.",
          example: "A walk of (1, 4) then (5, −1) has resultant (1 + 5, 4 + (−1)) = (6, 3): 6 right and 3 up in total. Drawing the two legs tip to tail gives the same diagonal.",
        },
        quickGo: q("Add c = (−4, 6) and d = (7, −2).", [
          c("(3, 4)", true, "(−4 + 7, 6 + (−2)) = (3, 4)."),
          c("(3, 8)", false, "This adds 6 + 2 instead of 6 + (−2). The vertical part is 4, so (3, 4)."),
          c("(−11, 4)", false, "This subtracts 7 from −4 instead of adding. −4 + 7 = 3, so (3, 4)."),
          c("(11, 4)", false, "This adds absolute values horizontally. −4 + 7 = 3, so (3, 4)."),
        ]),
      },
      {
        heading: "Subtracting vectors: add the opposite",
        paragraphs: [
          "Subtraction means adding the opposite: a − b = a + (−b). The opposite vector has both signs flipped and points the other way. If b = (4, 1), then −b = (−4, −1).",
          "The vector from A to B is B − A: the finishing point comes first in the subtraction. Take A(−2, 5) and B(4, 1); then AB = (4 − (−2), 1 − 5) = (6, −4). Check by adding it to A: (−2 + 6, 5 + (−4)) = (4, 1), which is B. The reverse vector BA is A − B = (−6, 4) = −AB.",
        ],
        keyTerms: ["subtraction", "opposite vector", "reverse vector"],
        question: "What is a − b when a = (5, 1) and b = (2, 7)?",
        choices: [
          c("(3, −6)", true, "Subtract matching parts: (5 − 2, 1 − 7) = (3, −6)."),
          c("(3, 8)", false, "The vertical part is 1 − 7 = −6, not 1 + 7 = 8. So a − b = (3, −6)."),
          c("(7, −6)", false, "This adds 5 + 2 horizontally. Subtract: 5 − 2 = 3, so (3, −6)."),
          c("(−3, 6)", false, "This is b − a, the opposite vector. a − b = (5 − 2, 1 − 7) = (3, −6)."),
        ],
        why: "Subtract matching parts: (5 − 2, 1 − 7) = (3, −6).",
        rule: "To subtract a vector, add its opposite, flipping both signs; the vector from A to B is B − A and BA = −AB.",
        formula: {
          notation: "a − b = a + (−b)\nA(−2, 5), B(4, 1)\nAB = B − A = (4 − (−2), 1 − 5) = (6, −4)\nBA = A − B = (−6, 4) = −AB\ncheck: A + AB = (−2 + 6, 5 − 4) = (4, 1) = B",
          meaning: "The reverse vector has the same length and the opposite direction. Adding the vector AB to A must recover B.",
          example: "a = (2, 9), b = (6, 4). Then a − b = (2 − 6, 9 − 4) = (−4, 5), and (a − b) + b = (−4 + 6, 5 + 4) = (2, 9) = a.",
        },
        quickGo: q("What is the vector from C(3, 8) to D(1, 2)?", [
          c("(−2, −6)", true, "D − C = (1 − 3, 2 − 8) = (−2, −6)."),
          c("(2, 6)", false, "This is C − D, the reverse vector. D − C = (1 − 3, 2 − 8) = (−2, −6)."),
          c("(−2, 6)", false, "The vertical part is 2 − 8 = −6, not +6. The vector is (−2, −6)."),
          c("(4, 10)", false, "This adds the coordinates; the vector is end minus start: (1 − 3, 2 − 8) = (−2, −6)."),
        ]),
      },
      {
        heading: "Scalar multiples and parallel vectors",
        paragraphs: [
          "A scalar multiplies both parts. If a = (−2, 1), then 3a = (−6, 3) and −2a = (4, −2). A scalar above 1 stretches the vector, a scalar between 0 and 1 shrinks it, and a negative scalar also reverses the arrow.",
          "Two vectors are parallel when one is a scalar multiple of the other. (6, −9) = 3(2, −3) and (−4, 6) = −2(2, −3), so both are parallel to (2, −3); the first points the same way, the second the opposite way, and they are not equal to each other. Test parallelism with one number k that works in both parts: for (4, −6) and (2, −3), k = 2 in both parts, so they are parallel; for (4, 6) and (2, −3), the parts give k = 2 and k = −2, so no single k works and they are not parallel.",
        ],
        keyTerms: ["scalar", "parallel", "scalar multiple"],
        question: "If a = (3, −5), what is −2a?",
        choices: [
          c("(−6, 10)", true, "Multiply both parts by −2: (−2 × 3, −2 × (−5)) = (−6, 10)."),
          c("(−6, −10)", false, "This multiplies the first part by −2 but keeps the sign of −5. Multiply both parts: −2 × 3 = −6 and −2 × (−5) = 10."),
          c("(6, −10)", false, "This changes the sign of only the second part. Multiplying by −2 changes both parts: (−6, 10)."),
          c("(−1, 7)", false, "This subtracts 2 from the parts instead of multiplying. −2a = (−6, 10)."),
        ],
        why: "Multiply both parts by −2: (−2 × 3, −2 × (−5)) = (−6, 10).",
        rule: "Multiplying a vector by a scalar multiplies both parts; two vectors are parallel when one is a scalar multiple of the other.",
        formula: {
          notation: "a = (−2, 1)\n3a = (−6, 3)\n−2a = (4, −2)\n(6, −9) = 3(2, −3) → parallel, same direction\n(−4, 6) = −2(2, −3) → parallel, opposite direction",
          meaning: "A scalar multiple keeps the line of the vector, possibly stretched or reversed. There must be one value of k for both parts.",
          example: "Test (10, −15) with (2, −3): 10 ÷ 2 = 5 and −15 ÷ (−3) = 5, so (10, −15) = 5(2, −3) and the vectors are parallel.",
        },
        quickGo: q("Which vector is parallel to (3, −4)?", [
          c("(−6, 8)", true, "(−6, 8) = −2(3, −4), so it is parallel (and points the opposite way)."),
          c("(6, 8)", false, "Check k: 6 ÷ 3 = 2 but 8 ÷ (−4) = −2. No single k works, so it is not parallel."),
          c("(−6, −8)", false, "Check k: −6 ÷ 3 = −2 but −8 ÷ (−4) = 2. No single k works, so it is not parallel."),
          c("(4, −3)", false, "This swaps the parts. Check ratios: 4/3 ≠ −3/(−4), so it is not a scalar multiple of (3, −4)."),
        ]),
      },
      {
        heading: "Resultants and reverse journeys",
        paragraphs: [
          "A resultant replaces a sequence of legs: add the legs in order. A drone that moves (3, −2), then (−1, 4), then (2, 1) ends at (4, 3). The resultant records the net change, not the route.",
          "The reverse journey is the negative: an outward resultant of (4, 3) is undone by (−4, −3), and the two add to (0, 0). Forces and velocities use the same rule: add their vectors to get the resultant, and a zero resultant means the forces balance. That is not the same as equal sizes; two equal forces at right angles do not balance.",
        ],
        keyTerms: ["resultant", "net change", "reverse journey"],
        question: "A boat moves (5, 2), then (−3, 4). What is its resultant displacement?",
        choices: [
          c("(2, 6)", true, "Add the legs: (5 + (−3), 2 + 4) = (2, 6)."),
          c("(8, 6)", false, "This adds 5 + 3 horizontally. Add the signed parts: 5 + (−3) = 2, so (2, 6)."),
          c("(2, −2)", false, "This subtracts 4 from 2 vertically. Add: 2 + 4 = 6, so (2, 6)."),
          c("(−2, 6)", false, "This subtracts 5 from 3 horizontally. 5 + (−3) = 2, so (2, 6)."),
        ],
        why: "Add the legs: (5 + (−3), 2 + 4) = (2, 6).",
        rule: "Add the legs in order to get the resultant net change; the reverse journey is its negative and adds to the zero vector.",
        formula: {
          notation: "(3, −2) + (−1, 4) + (2, 1) = (3 − 1 + 2, −2 + 4 + 1) = (4, 3)\nreverse = (−4, −3)\n(4, 3) + (−4, −3) = (0, 0)\nzero resultant → forces balance",
          meaning: "The resultant depends only on the start and finish, not on the path. A reverse journey has the negative vector and cancels the original.",
          example: "A ship moves (7, −2) and then (−3, 5), so its final position relative to the start is (4, 3). To return to the start it moves (−4, −3), since (4, 3) + (−4, −3) = (0, 0).",
        },
        quickGo: q("A walk goes (2, −5), then (−4, 1), then (1, 3). What is the resultant?", [
          c("(−1, −1)", true, "(2 − 4 + 1, −5 + 1 + 3) = (−1, −1)."),
          c("(7, −1)", false, "This adds absolute values horizontally. Add signed parts: 2 − 4 + 1 = −1, so (−1, −1)."),
          c("(−1, 9)", false, "This adds absolute values vertically. −5 + 1 + 3 = −1, so (−1, −1)."),
          c("(7, 9)", false, "This adds the sizes and ignores the signs: 2 + 4 + 1 = 7 and 5 + 1 + 3 = 9. With signs, the resultant is (−1, −1)."),
        ]),
      },
      {
        heading: "Vector proof: algebra instead of measurement",
        paragraphs: [
          "Vector proof replaces measurement with calculation. For parallel segments, show one vector is a scalar multiple of the other; for equal segments, show their vectors are equal; for a midpoint, show its vector is half the side vector.",
          "Here is the midpoint proof. In triangle OAB, M is the midpoint of OA and N of OB, so OM = ½OA and ON = ½OB. Then MN = ON − OM = ½OB − ½OA = ½(OB − OA) = ½AB, so MN is parallel to AB and half as long. A proof names each vector and each rule: “it looks half as long” is not a proof. Points P, Q and R are collinear when PQ is a scalar multiple of PR.",
        ],
        keyTerms: ["vector proof", "midpoint", "collinear", "scalar multiple"],
        question: "In triangle OAB, M is the midpoint of OA and N is the midpoint of OB. What is MN in terms of AB?",
        choices: [
          c("MN = ½AB", true, "MN = ON − OM = ½OB − ½OA = ½(OB − OA) = ½AB."),
          c("MN = 2AB", false, "M and N are midpoints, so OM = ½OA and ON = ½OB. Then ON − OM = ½(OB − OA) = ½AB."),
          c("MN = AB", false, "Because M and N are halfway along the sides from O, MN is half of AB, not equal to it."),
          c("MN = −½AB", false, "Check direction: MN = ON − OM = ½OB − ½OA = ½(OB − OA) = ½AB, positive half of AB."),
        ],
        why: "MN = ON − OM = ½OB − ½OA = ½(OB − OA) = ½AB.",
        rule: "Use vector algebra to prove geometry: a scalar multiple shows parallel lines, equal vectors show equal segments, and half a side vector shows a midpoint.",
        formula: {
          notation: "M midpoint of OA → OM = ½OA\nN midpoint of OB → ON = ½OB\nMN = ON − OM = ½OB − ½OA\nMN = ½(OB − OA) = ½AB\nP, Q, R collinear ⇔ PQ = k PR",
          meaning: "Writing each segment as a vector in terms of known sides gives a proof that works for every shape, not just a measured example.",
          example: "If PQ = (3, 6) and PR = (4, 8), then PQ = ¾PR. Since one vector is a scalar multiple of the other and both start at P, the points P, Q and R lie on one straight line.",
        },
        quickGo: q("Points P, Q and R are collinear. Which condition must hold?", [
          c("PQ is a scalar multiple of PR.", true, "Collinear points have PQ = kPR for some scalar k, so the vectors are parallel with a common point."),
          c("PQ and PR are perpendicular.", false, "Perpendicular vectors meet at a right angle, not a straight line. Collinear points have PQ = kPR for some scalar k."),
          c("PQ and PR have equal lengths.", false, "Equal lengths do not prove the points lie on one line; they could form an isosceles triangle. Collinearity needs one vector to be a scalar multiple of the other."),
          c("PQ + PR = 0.", false, "This means Q and R are on opposite sides of P at equal distances, a special case only. Collinearity needs PQ = kPR for some scalar k."),
        ]),
      },
      {
        heading: "Checking vector answers and notation",
        paragraphs: [
          "Check the parts one at a time. For an addition, each part of the result is the sum of that part; for a subtraction, add the result back to recover the first vector; for a scalar multiple, divide each part by the scalar.",
          "Check the picture and the notation. A resultant should point where the arrows point, a reverse vector should point the other way, and a parallel pair should have parts in the same ratio, signs included. A vector can be a column, a bold letter or an arrow; a point uses brackets and is not a vector. AB with an arrow is a vector, while AB without one is a length, which keeps a change apart from a place.",
        ],
        keyTerms: ["resultant", "parallel", "notation"],
        question: "A student adds (3, 4) and (2, −1) and gets (5, 5). Which check catches the error?",
        choices: [
          c("The vertical parts: 4 + (−1) = 3, not 5.", true, "Add matching parts: 3 + 2 = 5 and 4 + (−1) = 3, so the vector is (5, 3), not (5, 5)."),
          c("The horizontal parts: 3 + 2 = 6, not 5.", false, "3 + 2 = 5 is correct; the error is vertical: 4 + (−1) = 3, so the answer is (5, 3)."),
          c("The result should have length 5 + 5 = 10.", false, "Lengths do not add like that. Check the parts: 3 + 2 = 5 and 4 + (−1) = 3, so (5, 3)."),
          c("There is no error; (5, 5) is correct.", false, "The vertical part should be 4 + (−1) = 3, so the sum is (5, 3)."),
        ],
        why: "Add matching parts: 3 + 2 = 5 and 4 + (−1) = 3, so the vector is (5, 3), not (5, 5).",
        rule: "Check a vector answer part by part, then check its direction against the picture and its notation against whether it is a vector or a point.",
        formula: {
          notation: "addition: (3, 4) + (2, −1) = (5, 3)\nsubtraction check: result + second = first\nscalar multiple check: divide each part by k\nvector AB (with arrow) vs length AB (no arrow)",
          meaning: "Each operation can be reversed to test it: subtraction by adding back, scalar multiplication by dividing. Arrows mark vectors; plain letters mark lengths.",
          example: "Check 4(2, −3) = (8, −12) by dividing: 8 ÷ 4 = 2 and −12 ÷ 4 = −3. Check (7, 2) − (5, −3) = (2, 5) by adding back: (2, 5) + (5, −3) = (7, 2).",
        },
        quickGo: q("A student says 3(2, 5) = (6, 5). Which check finds the slip?", [
          c("The second part: 3 × 5 = 15, so the answer is (6, 15).", true, "The scalar multiplies both parts: 3 × 2 = 6 and 3 × 5 = 15, so the answer is (6, 15)."),
          c("The first part: 3 × 2 = 5, so the answer is (5, 5).", false, "3 × 2 = 6 is correct. The error is the second part: 3 × 5 = 15, so (6, 15)."),
          c("Both parts are wrong; the answer is (2, 5).", false, "Multiplying a vector by 3 multiplies both parts: (6, 15)."),
          c("There is no slip; (6, 5) is correct.", false, "The scalar multiplies both parts: 3 × 2 = 6 and 3 × 5 = 15, so (6, 15)."),
        ]),
      },
    ],
    summary: [
      "Can you explain the difference between a vector and a position, and find AB = B − A?",
      "Can you add vectors part by part and draw the resultant tip to tail?",
      "Can you subtract a vector by adding its negative and check by adding it back?",
      "Can you multiply a vector by a scalar and test whether two vectors are parallel?",
      "Can you use resultants and reverse journeys to describe a sequence of moves?",
      "Can you use vector algebra to prove a midpoint or parallel-lines result?",
      "Can you check vector answers part by part and against the picture?",
      "Can you use vector notation correctly, including arrow versus length and column vectors?",
    ],
  },

  "tree-diagrams": {
    hook:
      "A spinner lands on red with probability 1/3 and blue with probability 2/3. Spin it twice. There are four ordered results. Which chance do you multiply along a path, and which do you add across paths to find exactly one red?",
    why:
      "A tree turns a compound event into a chain of simple choices and makes the sample space visible. The two rules are simple: along a path for “and” multiply, across paths for “or” add. Without replacement changes the second denominator, and a tree shows that change.",
    sections: [
      {
        heading: "A tree lists the order of events",
        paragraphs: [
          "A tree diagram shows a sequence of stages. The first branches are the results of the first stage; from each of those, a second set shows the second stage. One path from start to tip is one ordered outcome, such as red then blue. Order matters: red then blue and blue then red are different paths.",
          "A branch chance depends on reaching that point. The first branch uses the whole sample space, and a second branch uses what is left after the first result. Independent stages repeat the same second branches; dependent stages change them, and the numbers on the branches show the difference. The number of paths is the product of the choices at each stage: two stages with two choices give four paths, and three coin flips give 2 × 2 × 2 = 8 paths.",
        ],
        keyTerms: ["tree diagram", "branches", "path", "ordered outcome"],
        question: "A fair coin is flipped three times. How many ordered outcomes are in the tree?",
        choices: [
          c("8", true, "Each of the three flips has 2 choices, so the number of paths is 2 × 2 × 2 = 8."),
          c("6", false, "Each of the three flips has 2 choices, so the number of paths is 2 × 2 × 2 = 8, not 2 + 2 + 2 = 6."),
          c("3", false, "There are three stages, not three outcomes. Each stage has 2 branches, giving 2 × 2 × 2 = 8 paths."),
          c("9", false, "Each flip has 2 results, so three flips give 2 × 2 × 2 = 8 paths, not 3² = 9."),
        ],
        why: "Each flip has 2 branches, so three flips give 2 × 2 × 2 = 8 ordered paths.",
        rule: "A tree lists stages in order; each complete path is one ordered outcome, and the number of paths is the product of the choices at each stage.",
        formula: {
          notation: "one flip: 2 paths (H, T)\ntwo flips: 2 × 2 = 4 paths (HH, HT, TH, TT)\nthree flips: 2 × 2 × 2 = 8 paths\nspinner red 1/3, blue 2/3: four ordered paths",
          meaning: "Each path names the result of every stage in order. Different orders are different outcomes even when they contain the same results.",
          example: "Spinning red 1/3 and blue 2/3 twice gives four paths: red-red, red-blue, blue-red and blue-blue. HT and TH are two separate paths for two coin flips.",
        },
        quickGo: q("A spinner has 3 equally likely colours and is spun twice. How many ordered outcomes are there?", [
          c("9", true, "3 × 3 = 9 ordered paths."),
          c("6", false, "This adds 3 + 3. The choices multiply: 3 × 3 = 9 paths."),
          c("3", false, "There are three outcomes per spin, but two spins give 3 × 3 = 9 ordered paths."),
          c("12", false, "Each spin has 3 branches, so two spins give 3 × 3 = 9 paths, not 4 × 3."),
        ]),
      },
      {
        heading: "Multiply along a path for “and”",
        paragraphs: [
          "A path means the first result and the second both happen, so multiply the branch chances along it. For the spinner, red then red is 1/3 × 1/3 = 1/9; red then blue is 1/3 × 2/3 = 2/9; blue then red is 2/3 × 1/3 = 2/9; blue then blue is 2/3 × 2/3 = 4/9.",
          "Multiplying is not adding the branches: adding 1/3 + 1/3 gives 2/3, which is far too large. A product is smaller than either factor because both conditions must hold, so a path chance cannot exceed the chance of any branch on it. The four spinner paths add to 1/9 + 2/9 + 2/9 + 4/9 = 9/9 = 1; if the total is not 1, a path is missing, doubled or mislabelled.",
        ],
        keyTerms: ["multiply", "path", "product", "total"],
        question: "A biased coin has P(head)=0.6 and P(tail)=0.4. What is P(head then head)?",
        choices: [
          c("0.36", true, "Multiply along the path: 0.6 × 0.6 = 0.36."),
          c("1.2", false, "This adds 0.6 + 0.6. Along a path you multiply: 0.6 × 0.6 = 0.36."),
          c("0.24", false, "This multiplies 0.6 × 0.4, which is head then tail. Head then head is 0.6 × 0.6 = 0.36."),
          c("0.6", false, "The chance of two heads cannot stay 0.6; both must happen, so multiply: 0.6 × 0.6 = 0.36."),
        ],
        why: "Multiply along the path: 0.6 × 0.6 = 0.36.",
        rule: "Multiply branch chances along a path to find the chance that both events happen in order.",
        formula: {
          notation: "spinner red 1/3, blue 2/3\nP(red then red) = 1/3 × 1/3 = 1/9\nP(red then blue) = 1/3 × 2/3 = 2/9\nP(blue then red) = 2/3 × 1/3 = 2/9\nP(blue then blue) = 2/3 × 2/3 = 4/9\ntotal = 9/9 = 1",
          meaning: "The word “and” means move along one path, multiplying each branch chance. All paths together must total 1.",
          example: "A coin with P(head)=0.6 is flipped twice. P(head then tail) = 0.6 × 0.4 = 0.24, and the four paths 0.36, 0.24, 0.24 and 0.16 add to 1.",
        },
        quickGo: q("A spinner has P(red)=0.3 and P(blue)=0.7. What is P(blue then blue)?", [
          c("0.49", true, "Multiply along the path: 0.7 × 0.7 = 0.49."),
          c("1.4", false, "This adds 0.7 + 0.7. Multiply along the path: 0.7 × 0.7 = 0.49."),
          c("0.21", false, "0.21 = 0.3 × 0.7 is one red then one blue. Blue then blue is 0.7 × 0.7 = 0.49."),
          c("0.7", false, "Two blues must both happen, so the chance is 0.7 × 0.7 = 0.49, smaller than 0.7."),
        ]),
      },
      {
        heading: "Add across distinct paths for “or”",
        paragraphs: [
          "Complete paths are separate outcomes: the spinner cannot land red-red and blue-blue on the same two spins. When an event has more than one path, add those paths. Exactly one red comes from red-blue or blue-red, so the chance is 2/9 + 2/9 = 4/9.",
          "Do not add branches inside one path: red then blue is one sequence, so multiply 1/3 × 2/3. Addition works between whole paths, never between stages. Paths that fit an event need not be equally likely; the two exactly-one-red paths match here only because the spinner is symmetric, while a bag with uneven counts gives different path chances. Add the real chances, not a count of paths.",
        ],
        keyTerms: ["add", "paths", "equally likely"],
        question: "For the spinner (red 1/3, blue 2/3) spun twice, what is P(exactly one red)?",
        choices: [
          c("4/9", true, "Exactly one red is red-blue or blue-red: 2/9 + 2/9 = 4/9."),
          c("2/9", false, "2/9 is the chance of one order, red-blue. Exactly one red also includes blue-red, so add 2/9 + 2/9 = 4/9."),
          c("2/3", false, "This adds the red branch 1/3 to itself. Add the two complete paths: 2/9 + 2/9 = 4/9."),
          c("4/81", false, "This multiplies the two paths 2/9 × 2/9. The orders are alternatives, so add: 2/9 + 2/9 = 4/9."),
        ],
        why: "Exactly one red is red-blue or blue-red: 2/9 + 2/9 = 4/9.",
        rule: "Add the chances of distinct complete paths when any one of them satisfies the event; multiply only inside a single path.",
        formula: {
          notation: "exactly one red = red-blue or blue-red\nP(red-blue) = 1/3 × 2/3 = 2/9\nP(blue-red) = 2/3 × 1/3 = 2/9\nP(exactly one red) = 2/9 + 2/9 = 4/9\ncheck complement: 1 − 1/9 − 4/9 = 4/9",
          meaning: "“Or” means alternative complete paths, so add their chances. Distinct paths never overlap because each names a different ordered outcome.",
          example: "For one red and one blue, the mixed paths are 2/9 and 2/9, giving 4/9. The complement check leaves red-red and blue-blue: 1/9 + 4/9 = 5/9.",
        },
        quickGo: q("A spinner has P(red)=0.3 and P(blue)=0.7 and is spun twice. What is P(exactly one red)?", [
          c("0.42", true, "Red-blue or blue-red: 0.3 × 0.7 + 0.7 × 0.3 = 0.21 + 0.21 = 0.42."),
          c("0.21", false, "0.21 is one order only. Add both orders: red-blue and blue-red give 0.21 + 0.21 = 0.42."),
          c("0.6", false, "This adds 0.3 + 0.3. Add the two complete paths: 0.21 + 0.21 = 0.42, not 0.6."),
          c("0.09", false, "0.09 is P(red then red) = 0.3 × 0.3. Exactly one red is 0.21 + 0.21 = 0.42."),
        ]),
      },
      {
        heading: "Without replacement changes the second denominator",
        paragraphs: [
          "Not putting a counter back changes the next draw. Start with 5 red and 3 blue, so the first denominator is 8. If the first counter is red, 4 red and 3 blue remain over 7; if it is blue, 5 red and 2 blue remain over 7. The stages are dependent.",
          "Red then red is 5/8 × 4/7 = 20/56 = 5/14, and blue then blue is 3/8 × 2/7 = 6/56 = 3/28. The mixed paths are 5/8 × 3/7 = 15/56 and 3/8 × 5/7 = 15/56, and all four add to 56/56 = 1. With replacement the counter goes back, so the second denominator stays 8 and the stages are independent; the words “without replacement” are the signal to change the denominator.",
        ],
        keyTerms: ["without replacement", "dependent", "independent", "denominator"],
        question: "A bag has 4 red and 2 blue counters. One red counter is drawn and not replaced. What is P(red on the second draw)?",
        choices: [
          c("3/5", true, "After one red is removed, 3 red counters remain out of 5, so P(red second) = 3/5."),
          c("4/6", false, "4/6 is the first-draw chance before any counter is removed. After a red is removed, 3 red remain out of 5 counters, so 3/5."),
          c("4/5", false, "One red has gone, so the numerator is 3, not 4. There are 5 counters left, giving 3/5."),
          c("2/5", false, "2/5 is the chance of blue on the second draw (2 blue out of 5 left). Red is 3/5."),
        ],
        why: "After one red is removed, 3 red counters remain out of 5, so P(red second) = 3/5.",
        rule: "Without replacement, both the count of the chosen colour and the total fall by one, so the second branches depend on the first result.",
        formula: {
          notation: "bag 5 red, 3 blue, two draws without replacement\nP(red then red) = 5/8 × 4/7 = 20/56 = 5/14\nP(blue then blue) = 3/8 × 2/7 = 6/56 = 3/28\nP(red then blue) = 5/8 × 3/7 = 15/56\nP(blue then red) = 3/8 × 5/7 = 15/56\ntotal = 56/56 = 1",
          meaning: "After the first draw both the total and the count of the colour drawn go down by 1. The second branches depend on which colour was removed.",
          example: "A bag has 2 red and 3 blue counters. P(red then blue) = 2/5 × 3/4 = 6/20 = 3/10, because after a red is removed 3 blue remain out of 4.",
        },
        quickGo: q("A bag has 4 red and 3 blue counters. Two are drawn without replacement. What is P(blue then blue)?", [
          c("1/7", true, "3/7 × 2/6 = 6/42 = 1/7."),
          c("9/49", false, "9/49 = 3/7 × 3/7 uses the same denominator twice, which is with replacement. After a blue is removed, only 2 blue remain out of 6: 3/7 × 2/6 = 1/7."),
          c("3/7", false, "The second draw has only 2 blue out of 6 after a blue is removed. Multiply: 3/7 × 2/6 = 1/7."),
          c("1/3", false, "1/3 is only the second draw's chance after a blue is removed (2 out of 6). Multiply by the first 3/7: 3/7 × 2/6 = 1/7."),
        ]),
      },
      {
        heading: "“At least one” and the complement",
        paragraphs: [
          "For four coin flips, “at least one head” covers one, two, three and four heads, so listing the successful paths means adding fifteen of the sixteen outcomes. The complement is “no heads”, the single path tails-tails-tails-tails, with chance (1/2)⁴ = 1/16, so the answer is 1 − 1/16 = 15/16.",
          "The complement works because an event and its complement split the sample space: every outcome sits in exactly one of them, so the two chances add to 1. Pick the smaller side: “at least one” pairs with “none”, and “at most one” pairs with “two or more”. For the spinner, at least one red is 1 − P(blue-blue) = 1 − 4/9 = 5/9, which matches adding red-red, red-blue and blue-red: 1/9 + 2/9 + 2/9 = 5/9.",
        ],
        keyTerms: ["complement", "sample space", "at least one"],
        question: "A fair coin is flipped three times. What is P(at least one head)?",
        choices: [
          c("7/8", true, "The only outcome with no head is TTT with chance 1/8, so P(at least one head) = 1 − 1/8 = 7/8."),
          c("1/8", false, "1/8 is P(no heads) = (1/2)³. At least one head is the complement: 1 − 1/8 = 7/8."),
          c("3/8", false, "This adds three single-head paths only and ignores two or three heads. Use the complement: 1 − 1/8 = 7/8."),
          c("1/2", false, "With three flips, only TTT has no head, so at least one head is 1 − 1/8 = 7/8."),
        ],
        why: "The only outcome with no head is TTT with chance 1/8, so P(at least one head) = 1 − 1/8 = 7/8.",
        rule: "For “at least one”, find the complement “none” and subtract its chance from 1; for “exactly one”, add the distinct orders.",
        formula: {
          notation: "three fair flips: 8 equally likely paths\nP(no head) = P(TTT) = (1/2)³ = 1/8\nP(at least one head) = 1 − 1/8 = 7/8\nspinner: P(at least one red) = 1 − (2/3)² = 1 − 4/9 = 5/9",
          meaning: "An event and its complement cover every path exactly once, so their chances add to 1. Choose whichever side has fewer paths.",
          example: "A fair die is rolled twice. P(at least one six) = 1 − P(no six) = 1 − (5/6)² = 1 − 25/36 = 11/36, much quicker than adding the eleven paths with a six.",
        },
        quickGo: q("A spinner has P(red)=0.3 and P(blue)=0.7 and is spun twice. What is P(at least one red)?", [
          c("0.51", true, "1 − P(no red) = 1 − 0.7² = 1 − 0.49 = 0.51."),
          c("0.6", false, "This adds 0.3 + 0.3, which double-counts red-red. Use the complement: 1 − 0.7² = 0.51."),
          c("0.49", false, "0.49 is P(no red) = 0.7 × 0.7. At least one red is 1 − 0.49 = 0.51."),
          c("0.21", false, "0.21 is P(red then blue), one path only. At least one red is 0.51."),
        ]),
      },
      {
        heading: "Independent and dependent trees",
        paragraphs: [
          "In an independent tree, the second branches repeat after every first result: a coin has no memory and a spinner does not change. In a dependent tree, the second branches depend on the first result, with a bag without replacement as the standard case.",
          "Test independence with numbers: if P(A and B) = P(A) × P(B), the events are independent. For the spinner, 1/9 = 1/3 × 1/3, so the spins are independent; for the bag, 5/14 is not 5/8 × 5/8 = 25/64, so the draws are dependent. Independence belongs to the events, not to the drawing: a two-stage tree can be either kind, and the numbers on the second branches tell you which.",
        ],
        keyTerms: ["independent", "dependent", "independence"],
        question: "Two events A and B have P(A) = 0.5, P(B) = 0.4 and P(A and B) = 0.2. Are they independent?",
        choices: [
          c("Yes, because 0.5 × 0.4 = 0.2.", true, "P(A) × P(B) = 0.5 × 0.4 = 0.2 = P(A and B), so the events are independent."),
          c("No, because 0.2 is smaller than 0.5.", false, "The test is P(A and B) = P(A) × P(B). Here 0.2 = 0.5 × 0.4, so they are independent."),
          c("No, because P(A and B) ≠ P(A) + P(B).", false, "P(A and B) is not meant to equal P(A) + P(B). The independence test uses multiplication: 0.5 × 0.4 = 0.2, so they are independent."),
          c("Yes, because both probabilities are below 1.", false, "Being below 1 does not test independence. The product test 0.5 × 0.4 = 0.2 matches P(A and B)."),
        ],
        why: "P(A) × P(B) = 0.5 × 0.4 = 0.2 = P(A and B), so the events are independent.",
        rule: "Events are independent exactly when P(A and B) = P(A) × P(B); without replacement, the changing branches make the stages dependent.",
        formula: {
          notation: "independent ⇔ P(A and B) = P(A) × P(B)\nspinner: P(red then red) = 1/3 × 1/3 = 1/9 → independent\nbag: P(red then red) = 5/8 × 4/7 = 5/14\n5/8 × 5/8 = 25/64 ≠ 5/14 → dependent",
          meaning: "If the second branches are unchanged, each path is the product of the separate chances. If a first result changes the second branches, the events are dependent.",
          example: "A bag has 4 red and 6 blue, and the counter is replaced. P(red then red) = 0.4 × 0.4 = 0.16 = P(red)², so the draws are independent. Without replacement it would be 4/10 × 3/9 = 2/15, not 0.16.",
        },
        quickGo: q("A bag has 4 red and 6 blue counters. One counter is drawn and replaced. Are the two draws independent?", [
          c("Yes, because the bag is unchanged for the second draw.", true, "Replacement restores the bag, so the second draw has the same branches and the draws are independent."),
          c("No, because the first counter is removed.", false, "The counter is replaced, so the second draw has the same 4 red and 6 blue. Same branches mean independence."),
          c("No, because red and blue are not equally likely.", false, "Unequal chances do not break independence. Because the counter is replaced, the second chances repeat and the draws are independent."),
          c("Yes, because the two colours add to 10.", false, "The total 10 only gives the denominator. Independence holds because replacement restores the same bag for the second draw."),
        ]),
      },
      {
        heading: "Reading a tree backwards and checking it",
        paragraphs: [
          "A finished tree answers questions both ways: a path chance points to its sequence, and a sequence gives its path chance. If a question gives P(red then blue) and asks for a missing branch, divide by the known branch; that is the multiplication rule rearranged.",
          "Run three checks: every branch chance lies between 0 and 1, the branches leaving one node add to 1, and all complete paths add to 1. These catch a missing branch, an old denominator and a path added instead of multiplied. A tree is a picture, not the answer, so the last sentence must name the event and its order: “4/9” is a number, while “the chance of exactly one red in two spins is 4/9” is an answer.",
        ],
        keyTerms: ["branch", "node", "complete paths", "event"],
        question: "In a tree, two branches leave a node. One branch has chance 0.35. What must the other branch's chance be?",
        choices: [
          c("0.65", true, "The branches leaving one node add to 1, so the other branch is 1 − 0.35 = 0.65."),
          c("0.35", false, "Branches leaving one node must add to 1. 1 − 0.35 = 0.65, not 0.35."),
          c("1.35", false, "The branches add to 1, so the other branch cannot exceed 1. 1 − 0.35 = 0.65."),
          c("0", false, "0 would make the total 0.35, not 1. The other branch is 1 − 0.35 = 0.65."),
        ],
        why: "The branches leaving one node add to 1, so the other branch is 1 − 0.35 = 0.65.",
        rule: "Check every tree: branch chances are between 0 and 1, branches from one node add to 1, and all complete paths add to 1.",
        formula: {
          notation: "branches from a node: 0.35 + 0.65 = 1\nall complete paths add to 1\nP(A then B) = P(A) × P(B | A)\nmissing branch = P(red then blue) ÷ P(red)\nanswer: “P(exactly one red in 2 spins) = 4/9”",
          meaning: "To find a missing branch chance, divide the path chance by the known branch. The three total checks catch most tree errors before the final answer.",
          example: "If P(red) = 0.4 and P(red then blue) = 0.24, then P(blue after red) = 0.24 ÷ 0.4 = 0.6, so the other branch after red is 1 − 0.6 = 0.4.",
        },
        quickGo: q("In a two-stage tree, a first-stage branch is 0.4 and a second-stage branch after it is 0.5. What is the chance of that complete path?", [
          c("0.2", true, "Multiply along the path: 0.4 × 0.5 = 0.2."),
          c("0.9", false, "This adds 0.4 + 0.5. Along a path you multiply: 0.4 × 0.5 = 0.2."),
          c("0.45", false, "This averages 0.4 and 0.5. Multiply along the path: 0.4 × 0.5 = 0.2."),
          c("0.1", false, "This halves 0.4. Multiplication gives 0.4 × 0.5 = 0.2, not 0.1."),
        ]),
      },
    ],
    summary: [
      "Can you draw a tree diagram and count its ordered paths?",
      "Can you multiply along a path to find the chance that both events happen?",
      "Can you add across distinct paths for “or” and avoid double counting?",
      "Can you change the second branches for a draw without replacement?",
      "Can you use the complement for “at least one” and state the event in words?",
      "Can you tell independent from dependent events using the branches and the product test?",
      "Can you read a tree backwards by dividing to find a missing branch?",
      "Can you check that branch chances and complete paths each total 1?",
    ],
  },

  "scatter-correlation": {
    hook:
      "A café records temperature and hot-drink sales for ten days. Hotter days bring fewer hot drinks, while hours studied and test scores rise together. Both clouds slope, so why does one count as a negative correlation, and why can neither graph prove cause?",
    why:
      "People plot two measurements on one graph before they fit a model. Science practicals, economics, public health and machine learning all use this step. The line of best fit summarises the data you collected, and it is strong inside that range and weak outside it.",
    sections: [
      {
        heading: "One point is one individual with two measurements",
        paragraphs: [
          "A scatter graph plots one point for each person or trial. One measured variable sits on the horizontal axis and the other on the vertical axis, with the unit shown. Neither axis is a category, so it is not a bar chart, and the points are not joined in time order, so it is not a line graph.",
          "Each point is a pair of measurements, and the pattern belongs to the whole cloud, not to two points. Any two points make a line, so a handy pair can suggest almost any slope. A point far from the rest is an outlier, so check it before you explain it.",
        ],
        keyTerms: ["scatter graph", "outlier", "cloud"],
        question: "Why are the points on a scatter graph not joined in order?",
        choices: [
          c("Joining them would invent a time sequence the data does not have.", true, "Each point is a pair of measurements, not a step in a sequence, so joining them would imply an order the data do not have."),
          c("Because joined points would hide the axes.", false, "The axes stay visible either way. The data are pairs of measurements, not a series in time, so joining them would invent an order."),
          c("Because a scatter graph must pass through the origin.", false, "A scatter graph has no rule about the origin, and a line of best fit need not pass through it. Points are not joined because that would invent an order."),
          c("Because each point is a category.", false, "Each point is a pair of measurements on two number axes, not a category. Joining them would suggest a sequence that is not there."),
        ],
        why: "Each point is a pair of measurements, not a step in a sequence, so joining them would suggest an order that is not there.",
        rule: "A scatter graph plots one point per individual from two measured variables, and the pattern belongs to the whole cloud of points.",
        formula: {
          notation: "each point = (x, y)\nx = horizontal variable; y = vertical variable\nlabel both axes with units\noutlier = a point far from the cloud\nany two points define a line, so read the whole cloud",
          meaning: "Each dot carries two measurements for one individual. The pattern is a property of the whole set of pairs, not of a handy pair of dots.",
          example: "Seven pupils study for 1 to 7 hours and score 52 to 83. Each dot is one pupil's (hours, score) pair; the rising cloud, not any two pupils, shows the pattern.",
        },
        quickGo: q("A scatter graph plots shoe size against test score for 20 pupils. What does each point represent?", [
          c("One pupil's pair of measurements.", true, "Each point is one individual's values for both variables."),
          c("The average of all 20 pupils.", false, "Averages would be a single point. A scatter graph plots one point for each individual pair of measurements."),
          c("The time order of a pupil's measurements.", false, "Scatter graphs are not time-ordered line graphs. Each point is one pupil's pair of measurements."),
          c("The number of pupils at a given score.", false, "That would be a count or frequency. Here each point is one pupil's pair: shoe size and test score."),
        ]),
      },
      {
        heading: "Direction and strength are separate",
        paragraphs: [
          "Positive correlation means both variables tend to rise together, like hours studied and test score. Negative correlation means one tends to fall as the other rises, like temperature and hot-drink sales. No correlation means the cloud has no clear upward or downward run, like shoe size and test score.",
          "Direction is not steepness, and strength is separate again. A shallow rising cloud is positive; a steep falling cloud is negative. Strong means the points lie close to a clear line, weak means the pattern is there but loose, and one outlier can make a strong pattern look weak. Read direction first, then tightness.",
        ],
        keyTerms: ["positive correlation", "negative correlation", "strength", "direction"],
        question: "A cloud of points falls steeply from left to right. How do you describe the correlation?",
        choices: [
          c("Negative and strong if the points hug a line.", true, "A falling cloud is negative, and tight points around the trend make it strong."),
          c("Negative, so there is no correlation.", false, "A negative correlation is still a link: one variable falls as the other rises. No correlation is the formless cloud."),
          c("Positive, because the line has a large gradient.", false, "Positive means the cloud rises from left to right. A falling cloud is negative; steepness does not change direction."),
          c("No correlation, because strength and direction are the same.", false, "Direction says up, down or no pattern; strength says how tightly the points hug it. A steep falling cloud can be strong and negative."),
        ],
        why: "A falling cloud has negative direction, and its strength depends on how tightly the points hug the line.",
        rule: "Read direction from the cloud (rising positive, falling negative, formless none), then read strength separately from how tightly the points follow the pattern.",
        formula: {
          notation: "positive: both rise together\nnegative: one falls as the other rises\nnone: no clear run\nstrength: tightness around the trend\nfalling cloud = negative direction, not none; strength = tightness",
          meaning: "Direction gives the sign of the link and strength gives its tightness. Steepness belongs to neither question.",
          example: "Hours studied against score rises gently but tightly: positive and strong. Temperature against hot drinks falls: negative. Shoe size against score forms a shapeless cloud: no correlation.",
        },
        quickGo: q("Hours studied and test score rise together in a tight cloud. How is the correlation described?", [
          c("Strong positive.", true, "The cloud rises, so the direction is positive, and tight points around the trend make it strong."),
          c("Weak positive.", false, "Weak would mean a loose cloud. Points tight around a rising line make the positive correlation strong."),
          c("Strong negative.", false, "The cloud rises, so the direction is positive. Strength is about tightness; this one is strong."),
          c("No correlation.", false, "There is a clear rising pattern, so the correlation is strong and positive."),
        ]),
      },
      {
        heading: "A line of best fit runs through the middle",
        paragraphs: [
          "A line of best fit is a straight line through the middle of the cloud. It balances the vertical distances above and below it, and it need not pass through any data point. Do not force it through the first and last points or through the origin; two extreme points would then control the model.",
          "To find the equation, choose two points on the line; they need not be data points. If the line passes through (2, 58) and (6, 78), the gradient is (78 − 58) ÷ (6 − 2) = 20 ÷ 4 = 5. Using y = mx + c at (2, 58): 58 = 5 × 2 + c, so the intercept is 48 and the line is y = 5x + 48.",
        ],
        keyTerms: ["line of best fit", "gradient", "intercept"],
        question: "A line of best fit passes through (1, 10) and (5, 30). What is its gradient?",
        choices: [
          c("5", true, "Gradient = (30 − 10) ÷ (5 − 1) = 20 ÷ 4 = 5."),
          c("20", false, "This is the change in y only. Divide by the change in x: 20 ÷ 4 = 5."),
          c("4", false, "This is the change in x. Divide the change in y by it: 20 ÷ 4 = 5."),
          c("0.2", false, "This divides the change in x by the change in y (4 ÷ 20). The gradient is (change in y) ÷ (change in x) = 5."),
        ],
        why: "Gradient = (change in y) ÷ (change in x) = (30 − 10) ÷ (5 − 1) = 20 ÷ 4 = 5.",
        rule: "A line of best fit runs through the middle of the cloud, and its gradient is the change in y divided by the change in x between two points on the line.",
        formula: {
          notation: "gradient m = (y₂ − y₁) ÷ (x₂ − x₁)\nline through (2, 58), (6, 78): m = 20 ÷ 4 = 5\ny = mx + c at (2, 58): 58 = 10 + c → c = 48\ny = 5x + 48",
          meaning: "The gradient measures the rise per unit across, and the intercept is where the line meets the y-axis. Any two points on the line give both values.",
          example: "A line through (1, 10) and (5, 30) has m = 20 ÷ 4 = 5. Using (1, 10): 10 = 5 + c, so c = 5 and the equation is y = 5x + 5.",
        },
        quickGo: q("A line of best fit passes through (0, 4) and (2, 10). What is its equation?", [
          c("y = 3x + 4", true, "Gradient = (10 − 4) ÷ (2 − 0) = 3, and the line meets y = 4 at x = 0, so y = 3x + 4."),
          c("y = 4x + 3", false, "This swaps the gradient and intercept. Gradient = 6 ÷ 2 = 3 and c = 4, so y = 3x + 4."),
          c("y = 3x + 10", false, "10 is the y-value at x = 2, not the intercept. Using y = 3x + c at (0, 4) gives c = 4, so y = 3x + 4."),
          c("y = 6x + 4", false, "6 is the change in y, not the gradient. Divide by the change in x: 6 ÷ 2 = 3, so y = 3x + 4."),
        ]),
      },
      {
        heading: "Using the line to predict",
        paragraphs: [
          "Once fitted, the equation turns a reading into a prediction. With y = 5x + 48, at x = 4.5 the prediction is y = 5 × 4.5 + 48 = 70.5. The gradient 5 is the extra predicted score per extra hour, and the intercept 48 is the model's value at x = 0.",
          "A prediction is a model estimate, not a measurement. Even a strong correlation leaves scatter around the line, so the line gives a typical value and one person can sit well above or below it. Check the context for rounding and for impossible values: a test score of 70.5 is usually rounded to a whole number, and a score cannot exceed 100.",
        ],
        keyTerms: ["prediction", "model estimate", "scatter"],
        question: "A line of best fit is y = 4x + 12. What does it predict at x = 3?",
        choices: [
          c("24", true, "Substitute x = 3: y = 4 × 3 + 12 = 12 + 12 = 24."),
          c("19", false, "This adds 4 + 3 + 12 instead of multiplying 4 by 3. y = 4 × 3 + 12 = 24."),
          c("36", false, "This computes 3 × 12, multiplying the wrong terms. Substitute x = 3: 4 × 3 + 12 = 24."),
          c("12", false, "This is the intercept, the value at x = 0. At x = 3 add 4 × 3 = 12 to get 24."),
        ],
        why: "Substitute x = 3: y = 4 × 3 + 12 = 12 + 12 = 24.",
        rule: "Substitute into the line's equation to predict a typical y for a given x, and treat the result as an estimate with scatter around it.",
        formula: {
          notation: "y = 5x + 48\nx = 4.5 → y = 5 × 4.5 + 48 = 70.5\ngradient 5: predicted rise in y per +1 in x\nintercept 48: predicted y at x = 0\nprediction is an estimate, not a measurement",
          meaning: "The gradient gives the rate of change, the intercept anchors the line, and substitution gives the predicted value for any chosen x.",
          example: "For y = 5x + 48, x = 6 gives y = 5 × 6 + 48 = 78. Read this as the typical score at 6 hours, not a promise for one particular pupil.",
        },
        quickGo: q("A line of best fit is y = 2.5x + 30. What does it predict at x = 10?", [
          c("55", true, "y = 2.5 × 10 + 30 = 25 + 30 = 55."),
          c("32.5", false, "This adds 2.5 + 30 = 32.5, which is the value at x = 1. At x = 10, y = 2.5 × 10 + 30 = 55."),
          c("250", false, "This uses 2.5 × 100 = 250, as if x were 100. At x = 10: 2.5 × 10 + 30 = 55."),
          c("25", false, "This is only 2.5 × 10 and omits the intercept 30. The prediction is 25 + 30 = 55."),
        ]),
      },
      {
        heading: "Interpolation inside the data, extrapolation beyond it",
        paragraphs: [
          "Interpolation means predicting inside the range of x-values you observed. If the data run from x = 1 to x = 7, the prediction x = 4.5 sits among the points on both sides, so it is fairly sound but still an estimate.",
          "Extrapolation means predicting outside that range, such as x = 12 when the data stop at 7. The straight pattern may bend, flatten or break, and a score above 100 is impossible. The observed range decides, not the distance from the mean: a small step outside is still extrapolation. With y = 5x + 48, x = 12 gives 108, which works arithmetically but breaks the maximum score of 100.",
        ],
        keyTerms: ["interpolation", "extrapolation", "observed range"],
        question: "Data run from x = 2 to x = 9. A prediction at x = 9.5 is…",
        choices: [
          c("extrapolation, because it is outside the observed range.", true, "9.5 lies outside the observed range 2 to 9, so the prediction is extrapolation."),
          c("interpolation, because it is close to 9.", false, "The range decides, not distance. 9.5 lies outside 2 to 9, so it is extrapolation even though it is close."),
          c("interpolation, because 9.5 is inside the mean.", false, "The test is the observed range of x, not the mean. Since 9.5 is outside 2 to 9, it is extrapolation."),
          c("neither, because the equation still works.", false, "The equation works arithmetically everywhere, but a prediction outside the observed range is still extrapolation."),
        ],
        why: "9.5 lies outside the observed range 2 to 9, so the prediction is extrapolation.",
        rule: "Interpolation predicts inside the observed range of x-values; extrapolation predicts outside it and relies on the pattern continuing.",
        formula: {
          notation: "observed x: 1 to 7\ny = 5x + 48\nx = 4.5 → 70.5 (inside 1–7: interpolation)\nx = 12 → 108 (outside 1–7: extrapolation)\n108 > 100: breaks a real limit",
          meaning: "Only the observed range supports the fitted line. Outside it the pattern may change, and real limits can rule the prediction out.",
          example: "Daily sales are recorded for temperatures 10°C to 25°C. A prediction at 20°C is interpolation; one at 40°C is extrapolation, even though the equation gives a number.",
        },
        quickGo: q("Data run from x = 0 to x = 10. Which prediction is interpolation?", [
          c("x = 7", true, "7 lies inside the observed range 0 to 10, so it is interpolation."),
          c("x = 12", false, "12 is outside 0 to 10, so it is extrapolation. Interpolation needs an x inside the observed range."),
          c("x = −1", false, "−1 is outside 0 to 10, so it is extrapolation. Interpolation needs an x inside the observed range."),
          c("x = 10.5", false, "10.5 is just outside 10, so it is still extrapolation. Interpolation needs an x inside 0 to 10."),
        ]),
      },
      {
        heading: "Outliers pull the line of best fit",
        paragraphs: [
          "An outlier is a point that breaks the overall pattern. It may be a recording error, a different group or a real extreme case. Check the original measurement and the context first; deleting a point because it spoils your conclusion is not analysis.",
          "Every point pulls on the line of best fit, so an outlier tilts it. The vertical gap between a point and the model's value is its residual: a line y = 2x + 1 predicts 9 at x = 4, so a measured point (4, 15) sits 6 units above the line. In a rising cloud, a low point at a high x-value drags the right end down and lowers the gradient, while a high point at a large x-value pulls the line up. Report the point and show the line with and without it when the choice matters.",
        ],
        keyTerms: ["outlier", "residual", "line of best fit"],
        question: "A line y = 3x + 2 predicts y = 14 at x = 4, but a measured point is (4, 18). What is its residual?",
        choices: [
          c("4 units above the line.", true, "The residual is the vertical gap: 18 − 14 = 4 above the line."),
          c("14 units above the line.", false, "14 is the predicted y, not the gap. Subtract: 18 − 14 = 4."),
          c("4 units below the line.", false, "18 is greater than 14, so the point sits above the line. The gap is 18 − 14 = 4."),
          c("22 units above the line.", false, "This adds the measured value and its x-value. The residual is the vertical gap 18 − 14 = 4."),
        ],
        why: "The residual is the vertical gap between point and line: 18 − 14 = 4 units above.",
        rule: "An outlier is a point far from the pattern and can tilt the line of best fit; check it in the data before deciding whether to keep it or report both fits.",
        formula: {
          notation: "line: y = 2x + 1\nat x = 4: predicted y = 9\nmeasured point (4, 15): residual = 15 − 9 = 6 above\nhigh outlier at large x tilts gradient up\nreport line with and without the outlier",
          meaning: "The residual measures how far a point sits above or below the model. A point far from the cloud has extra pull on the line's tilt.",
          example: "A low point at high x drags the right end down and lowers the gradient. If it is a valid extreme case, show both the full fit and the fit without it.",
        },
        quickGo: q("A rising cloud has one point far below the line at a high x-value. How does it pull the line?", [
          c("It pulls the right end down, lowering the gradient.", true, "A low point at high x drags the right end down, so the line tilts down and the gradient falls."),
          c("It pulls the right end up, raising the gradient.", false, "The point is below the line, so it pulls that end down, not up. The gradient falls."),
          c("It has no effect on the line of best fit.", false, "Every point pulls on the line, and a point far from the cloud has a large effect. It pulls the right end down."),
          c("It makes the line vertical.", false, "One point tilts the line but cannot make it vertical; it drags the right end down and lowers the gradient."),
        ]),
      },
      {
        heading: "Correlation is not cause",
        paragraphs: [
          "A correlation says two variables move together; it does not say which drives the other or whether a third thing drives both. Ice-cream sales and drowning deaths rise together over the year, not because ice cream drowns anyone, but because hot weather raises both.",
          "Three other explanations often fit: a common cause, such as hot weather; reverse causation, where the effect drives the proposed cause; and chance in a small sample. A causal claim needs a controlled experiment or a mechanism backed by other evidence, so say “the data show a positive association” unless the design supports more. Read claims with care: check who was measured, over what range, and how the variables were defined, because a link between averages can differ from one between individuals.",
        ],
        keyTerms: ["correlation", "cause", "common cause", "reverse causation", "chance"],
        question: "Ice-cream sales and drowning deaths rise together each summer. What is the best explanation?",
        choices: [
          c("A common cause: hot weather raises both.", true, "Hot weather raises both ice-cream sales and swimming, so a common cause explains the correlation."),
          c("Ice cream causes drowning.", false, "The link is real but the cause is not. Hot weather raises both ice-cream sales and swimming, so it is a common cause."),
          c("Drowning causes ice-cream sales.", false, "This is reverse causation, but the evidence points to hot weather raising both. The plausible cause is a common one."),
          c("The two variables are unrelated.", false, "They are clearly correlated: both rise in summer. The correlation is explained by a common cause, hot weather."),
        ],
        why: "Hot weather raises both ice-cream sales and swimming, so a common cause explains the correlation.",
        rule: "Correlation is not causation: a common cause, reverse causation or chance can explain an association, and a causal claim needs a controlled comparison or other evidence.",
        formula: {
          notation: "association: ice-cream sales ↑ and drowning deaths ↑\ncommon cause: hot weather → both ↑\noptions: common cause, reverse causation, chance\ncausal claim needs a controlled comparison or mechanism\ncorrelation describes, it does not prove cause",
          meaning: "A scatter graph can suggest a hypothesis but cannot choose between the explanations. Strong association is still not a mechanism.",
          example: "Children who eat breakfast score higher. The association is real, but family routines could raise both breakfast eating and test scores, so the cause is not settled.",
        },
        quickGo: q("A study finds children who eat breakfast score higher in tests. Which claim is supported by the correlation alone?", [
          c("The two variables are associated, but the cause is not established.", true, "A correlation shows an association only; other factors, such as family routines, could drive both."),
          c("Eating breakfast causes higher scores.", false, "The correlation alone cannot prove cause. Other factors, such as home routines, could raise both breakfast eating and scores."),
          c("Higher scores cause children to eat breakfast.", false, "Reverse causation is possible but not proved either. A correlation alone shows association, not direction or cause."),
          c("Breakfast has no link with test scores.", false, "There is a clear association in the data. The limitation is that it does not prove cause."),
        ]),
      },
    ],
    summary: [
      "Can you plot and read a scatter graph, explaining what each point represents?",
      "Can you describe the direction and strength of a correlation?",
      "Can you explain why a line of best fit runs through the middle of the cloud?",
      "Can you find the gradient, intercept and equation of a line of best fit from two points on it?",
      "Can you use the line to make a prediction and interpret the gradient and intercept in context?",
      "Can you tell interpolation from extrapolation and explain why extrapolation is less reliable?",
      "Can you explain how an outlier can tilt the line and what to do before removing it?",
      "Can you explain why correlation does not prove causation, naming common cause, reverse causation and chance?",
      "Can you question a correlation claim by checking the sample, the range, the definitions and the evidence?",
    ],
  },

  polynomials: {
    hook:
      "A cubic can cross the x-axis once, twice or three times. Drawing a table to find every crossing is slow. How can testing one value and dividing prove a factor and shrink the cubic to a quadratic?",
    why:
      "Most learners memorise “substitute, and a zero means a factor” without the reason. The reason is the remainder theorem. Dividing by x − a leaves a remainder equal to P(a), and a zero remainder means the division is exact. That is what being a factor means.",
    sections: [
      {
        heading: "The degree gives the maximum, not the actual number",
        paragraphs: [
          "A polynomial's degree is its highest power. A cubic has degree three, so it has at most three real roots; a quartic has at most four. The bound counts roots with multiplicity, and over the complex numbers a cubic always has three roots, though it may cross the x-axis only once.",
          "End behaviour is separate from the roots. An odd-degree polynomial runs in opposite directions at its two ends, so a cubic must cross the x-axis at least once. An even-degree polynomial runs the same way at both ends and may never cross. These shape facts check a claimed factorisation: a cubic with four real roots contradicts its degree before any arithmetic is checked.",
        ],
        keyTerms: ["degree", "roots", "multiplicity", "end behaviour"],
        question: "A cubic polynomial is claimed to have four distinct real roots. Why must the claim be wrong?",
        choices: [
          c("A cubic has degree 3, so it has at most three real roots.", true, "A cubic has degree 3, so four distinct real roots cannot fit."),
          c("A cubic can have at most two real roots.", false, "Degree 3 bounds the number of real roots at three, not two. Four roots still contradicts the degree."),
          c("A cubic must cross the x-axis an odd number of times, so four roots are possible.", false, "An odd-degree cubic crosses at least once, but the degree still limits the roots to at most three."),
          c("A cubic has exactly three real roots, so four is too many only if roots repeat.", false, "A cubic has exactly three complex roots, not necessarily three real roots. The number of real roots is at most three."),
        ],
        why: "A cubic has degree 3, so it has at most three real roots; four distinct real roots cannot fit.",
        rule: "A polynomial of degree n has at most n real roots, and an odd-degree polynomial must cross the x-axis at least once.",
        formula: {
          notation: "degree = highest power\ncubic: at most 3 real roots; always at least 1 real crossing\nquartic: at most 4 real roots; may not cross\nodd degree: ends run opposite ways\neven degree: ends run the same way",
          meaning: "The degree bounds how many real roots are possible and fixes the end behaviour. It does not promise that every allowed root is real.",
          example: "A cubic has degree 3: it always crosses the x-axis at least once, and after that it can cross at most two more times. A quartic can sit above the x-axis and never cross it.",
        },
        quickGo: q("Which statement about a quartic (degree 4) must be true?", [
          c("It has at most four real roots.", true, "A degree 4 polynomial has at most four real roots."),
          c("It must cross the x-axis at least once.", false, "An even-degree polynomial runs the same way at both ends, so it may never cross; it only has at most four real roots."),
          c("It has exactly four real roots.", false, "The degree bounds the roots at four, but some may be repeated or complex, so it can have fewer real roots."),
          c("It crosses the x-axis at least two times.", false, "An even-degree polynomial can miss the x-axis entirely. All that is certain is at most four real roots."),
        ]),
      },
      {
        heading: "A zero remainder is what makes a factor",
        paragraphs: [
          "Divide P(x) by x − a and you get a quotient and a remainder. The remainder theorem says that remainder is P(a). If P(a) = 0, the division has no remainder, so P(x) = (x − a)Q(x) for some polynomial Q; that equation is the factor theorem. Testing a value is not a shortcut that replaces division: it is the condition that tells you the division will be exact.",
          "The sign is easy to reverse. A factor of x − 3 goes with the root x = 3, because the factor is zero at 3. A factor of x + 2 goes with x = −2. When you substitute 3 and get zero, the factor is x − 3, not x + 3. Writing the factor from the root takes one line and stops a sign error spreading into the quotient.",
        ],
        keyTerms: ["remainder theorem", "factor theorem", "quotient", "root"],
        question: "If P(2) = 0, which linear expression is definitely a factor of P(x)?",
        choices: [
          c("x − 2", true, "The factor is zero at the root, so P(2) = 0 means x − 2 is a factor."),
          c("x + 2", false, "x + 2 is zero at x = −2, not at x = 2. A root at 2 gives the factor x − 2."),
          c("2x − 1", false, "This factor is zero at x = ½, not x = 2. A root at 2 gives the factor x − 2."),
          c("x − (−2)", false, "x − (−2) is x + 2, which is zero at x = −2. The root 2 gives the factor x − 2."),
        ],
        why: "The factor is zero at the root, so P(2) = 0 means x − 2 is a factor.",
        rule: "The remainder on dividing by x − a is P(a), so P(a) = 0 exactly when x − a is a factor; a root at a gives the factor x − a.",
        formula: {
          notation: "P(x) = (x − a)Q(x) + P(a)\nremainder theorem: remainder = P(a)\nfactor theorem: P(a) = 0 → (x − a) is a factor\nroot 3 → factor x − 3\nroot −2 → factor x + 2",
          meaning: "Division by x − a leaves a constant remainder equal to P(a). A zero remainder means the division is exact and x − a is a factor.",
          example: "For P(x) = x³ + 2x² − 5x − 6, P(2) = 8 + 8 − 10 − 6 = 0, so x − 2 is a factor. Testing x = −1 gives P(−1) = −1 + 2 + 5 − 6 = 0, so x + 1 is also a factor.",
        },
        quickGo: q("P(x) = x³ − 2x² − 5x + 6. What is P(1)?", [
          c("0", true, "1 − 2 − 5 + 6 = 0, so x − 1 is a factor."),
          c("−2", false, "Check each term: 1 − 2 − 5 + 6 = 0, not −2."),
          c("10", false, "This adds the sizes and ignores the negative signs. 1 − 2 − 5 + 6 = 0."),
          c("6", false, "This uses only the constant term. Evaluate all terms at x = 1: 1 − 2 − 5 + 6 = 0."),
        ]),
      },
      {
        heading: "Long division lowers the degree one step at a time",
        paragraphs: [
          "Once one factor is known, divide it out. Long division makes every move reproducible. Divide x³ − 2x² − 5x + 6 by x − 1: match the leading terms, x³ ÷ x = x², so write x² in the quotient. Multiply x²(x − 1) = x³ − x² and subtract; the x³ terms cancel and −2x² − (−x²) = −x². Bring down −5x.",
          "Next divide −x² by x to get −x. Multiply −x(x − 1) = −x² + x and subtract: −5x − x = −6x. Bring down +6. Divide −6x by x to get −6. Multiply −6(x − 1) = −6x + 6 and subtract: the remainder is 0, so the quotient is x² − x − 6 and (x − 1)(x² − x − 6) gives the original cubic back.",
          "For a cubic the quotient is quadratic, so factorise it or use the quadratic formula. Hence P(x) = (x − 1)(x − 3)(x + 2), with roots 1, 3 and −2; three linear factors match the degree. The subtraction is the easiest step to lose: when you subtract a negative term, add its positive. Write the multiplication check underneath. A non-zero remainder is still useful: it says the tested value is not a root, so do not bend the quotient to absorb it.",
        ],
        keyTerms: ["long division", "quotient", "remainder", "factorise"],
        question: "Divide x³ − 2x² − 5x + 6 by x − 1. What is the quotient?",
        choices: [
          c("x² − x − 6", true, "The division gives x² − x − 6 with remainder 0, and (x − 1)(x² − x − 6) = x³ − 2x² − 5x + 6."),
          c("x² − 3x − 2", false, "Check the subtraction −2x² − (−x²) = −x² and then −5x − x = −6x, giving x² − x − 6. Multiply back to confirm."),
          c("x² − x + 6", false, "The constant comes from subtracting −6x + 6, leaving 0, so the quotient ends −6, not +6. Multiply (x − 1)(x² − x + 6) to see it fails."),
          c("x² + x − 6", false, "After bringing down, −5x − x = −6x, so the quotient term is −x, not +x. The quotient is x² − x − 6."),
        ],
        why: "Long division gives quotient x² − x − 6 with remainder 0, and (x − 1)(x² − x − 6) = x³ − 2x² − 5x + 6.",
        rule: "Dividing by a known factor x − a lowers the degree by one, and multiplying the quotient back by x − a must recover the original polynomial.",
        formula: {
          notation: "x³ − 2x² − 5x + 6 ÷ (x − 1):\nx³ ÷ x = x²; subtract x³ − x² → −x² − 5x\n−x² ÷ x = −x; subtract −x² + x → −6x + 6\n−6x ÷ x = −6; subtract −6x + 6 → remainder 0\nquotient x² − x − 6 = (x − 3)(x + 2)\nP(x) = (x − 1)(x − 3)(x + 2)",
          meaning: "Each quotient term cancels the highest remaining power. A zero remainder confirms the factor, and the quotient has degree one less than the original.",
          example: "For P(x) = x³ − 4x² + x + 6 with factor x − 2, division gives x² − 2x − 3 = (x − 3)(x + 1), so the roots are 2, 3 and −1.",
        },
        quickGo: q("Divide x³ + 2x² − 5x − 6 by x − 2. What is the quotient?", [
          c("x² + 4x + 3", true, "Matching terms gives x², then +4x, then +3 with remainder 0: (x − 2)(x² + 4x + 3) = x³ + 2x² − 5x − 6."),
          c("x² + 4x − 3", false, "Multiply back: (x − 2)(x² + 4x − 3) = x³ + 2x² − 11x + 6, which has the wrong x-term. The quotient is x² + 4x + 3."),
          c("x² − 4x + 3", false, "The middle term must cancel 2x² − (−2x²) to give +4x. Check: (x − 2)(x² + 4x + 3) rebuilds the original."),
          c("x² + 2x + 3", false, "Check (x − 2)(x² + 2x + 3) = x³ − 7x − 6, missing 2x². The quotient is x² + 4x + 3."),
        ]),
      },
    ],
    summary: [
      "Can you use the degree of a polynomial to bound its number of real roots and describe its end behaviour?",
      "Can you use the remainder and factor theorems to test whether x − a is a factor?",
      "Can you divide a cubic by a known linear factor using long division?",
      "Can you factorise the quotient completely and check by multiplying back?",
    ],
  },

  binomial: {
    hook:
      "Multiplying three brackets by hand is slow, and one lost term spoils the answer. How does Pascal's triangle give the coefficients of a cube in one line, and why do the powers of x fall while the powers of 2 rise?",
    why:
      "The pattern is a rule about choices. Every term has powers that add to n, and the coefficients are symmetric. The signs alternate when the second term is negative. This lesson builds the pattern from choosing factors, finds a single coefficient, and ends with an approximation whose error you can see.",
    sections: [
      {
        heading: "Each term chooses a power from each bracket",
        paragraphs: [
          "(a + b)³ means three identical factors multiplied together. Each term comes from picking a or b from every factor. If b is picked from r of the three factors, the other 3 − r give a, so a carries the power 3 − r and b carries r. The number of ways to choose those r factors is C(3, r), giving 1, 3, 3, 1. Each coefficient counts choices.",
          "In every term the powers add to 3: for (x + 2)³ they run x³, x²·2, x·2² and 2³, so the exponents of x fall from 3 to 0 while those of 2 climb from 0 to 3. The expansion gives x³ + 6x² + 12x + 8. The general term is C(n, r) aⁿ⁻ʳ bʳ, there are n + 1 terms, and the first is aⁿ and the last is bⁿ; the formula assumes n is a positive whole number.",
        ],
        keyTerms: ["coefficient", "powers", "expansion", "terms"],
        question: "In the expansion of (x + 2)³, what is the power of x in the term 3x²·2?",
        choices: [
          c("2", true, "The exponents in each term add to 3, and 2 has power 1, so x has power 2."),
          c("3", false, "The powers in each term add to 3. Since 2 has power 1 here, x has power 2, not 3."),
          c("1", false, "3x²·2 has x to the power 2 and 2 to the power 1; those add to 3. The power of x is 2."),
          c("0", false, "x⁰ would make the term a constant. Here x appears squared, so the power is 2."),
        ],
        why: "The exponents in each term add to 3, and 2 has power 1, so x has power 2.",
        rule: "In the expansion of (a + b)ⁿ, each term is C(n, r) aⁿ⁻ʳ bʳ, the powers add to n, and there are n + 1 terms.",
        formula: {
          notation: "(a + b)ⁿ = Σ C(n, r) aⁿ⁻ʳ bʳ, r = 0 to n\n(x + 2)³: x³, 3x²·2, 3x·2², 2³\npowers: x falls 3 → 0, 2 rises 0 → 3\n(x + 2)³ = x³ + 6x² + 12x + 8\nn + 1 = 4 terms",
          meaning: "Choosing b from r brackets and a from the rest gives the term with bʳ. The number of ways to make that choice is the coefficient.",
          example: "(x + 5)³ has 4 terms: x³, 3x²·5 = 15x², 3x·25 = 75x and 125. In each term the exponents add to 3.",
        },
        quickGo: q("How many terms are in the expansion of (x + 5)⁴?", [
          c("5", true, "There are n + 1 = 4 + 1 = 5 terms, from x⁴ down to 5⁴."),
          c("4", false, "The power is 4, but the expansion has n + 1 = 5 terms, including the constant."),
          c("8", false, "This doubles 4. The expansion has 4 + 1 = 5 terms."),
          c("6", false, "This uses n + 2. A power of 4 gives 4 + 1 = 5 terms."),
        ]),
      },
      {
        heading: "Pascal's triangle is a bookkeeping device",
        paragraphs: [
          "Row n of Pascal's triangle lists the coefficients of (a + b)ⁿ; the top single 1 counts as row 0. Row 3 reads 1, 3, 3, 1 and row 4 reads 1, 4, 6, 4, 1. Each inside entry is the sum of the two numbers above it, so row 5 starts 1, 5, 10, 10 and ends 5, 1. The triangle suits small powers; for a large power the combination formula is quicker.",
          "C(n, r) counts ways to choose r items from n, ignoring order. The term holding bʳ carries C(n, r) as its coefficient, so one coefficient costs one calculation. For example, the x² coefficient in (x + 3)³ is C(3, 1) × 3 = 9: choose one of three brackets to give the 3, and the other two give x². The full expansion x³ + 9x² + 27x + 27 agrees. The triangle and the formula must agree because both count the same choices.",
        ],
        keyTerms: ["Pascal's triangle", "combination", "coefficient", "row"],
        question: "What is the coefficient of x² in (x + 4)³?",
        choices: [
          c("12", true, "The x² term picks one 4 from three brackets: C(3, 1) × 4 = 12."),
          c("4", false, "This forgets the 3 ways to choose which bracket gives 4. C(3, 1) × 4 = 12."),
          c("48", false, "This uses 3 × 16, which would need b². For x² the single 4 contributes, so 3 × 4 = 12."),
          c("3", false, "3 counts the choices of bracket; each chosen 4 multiplies it to give 12."),
        ],
        why: "The x² term picks one 4 from three brackets: C(3, 1) × 4 = 12.",
        rule: "Row n of Pascal's triangle gives the coefficients of (a + b)ⁿ, and the bʳ term's coefficient is C(n, r).",
        formula: {
          notation: "row 0: 1\nrow 1: 1 1\nrow 2: 1 2 1\nrow 3: 1 3 3 1\nrow 4: 1 4 6 4 1\nC(n, r) = n! ÷ (r!(n − r)!)",
          meaning: "Each Pascal row starts and ends with 1, and each inside entry is the sum of the two above it. C(n, r) counts the choices that produce the bʳ term.",
          example: "Row 3 is 1, 3, 3, 1. In (x + 2)³, the x² term uses C(3, 1) × 2 = 6, and the x term uses C(3, 2) × 2² = 12.",
        },
        quickGo: q("Row 4 of Pascal's triangle is 1, 4, 6, 4, 1. What is row 5?", [
          c("1, 5, 10, 10, 5, 1", true, "Add neighbours: 1, 1+4=5, 4+6=10, 6+4=10, 4+1=5, 1."),
          c("1, 4, 6, 4, 1, 0", false, "Each new row starts and ends with 1, and each entry is the sum of the two above it."),
          c("1, 5, 15, 10, 5, 1", false, "6 + 4 = 10, not 15. Row 5 is 1, 5, 10, 10, 5, 1."),
          c("1, 6, 10, 10, 6, 1", false, "The second entry is 1 + 4 = 5, not 6. Row 5 is 1, 5, 10, 10, 5, 1."),
        ]),
      },
      {
        heading: "Signs and approximations need their own checks",
        paragraphs: [
          "In (a − b)ⁿ the signs alternate along the expansion. Each coefficient stays positive and the minus sign lives in the power of −b. So (x − 2)³ = x³ − 6x² + 12x − 8, because the odd powers of −2 are the negative terms. For (2x − 1)³, the terms before simplifying are (2x)³, 3(2x)²(−1), 3(2x)(−1)² and (−1)³, giving 8x³ − 12x² + 6x − 1. A dropped minus sign is a common and costly error.",
          "For (1 + x)ⁿ with small x, the first two terms give an approximation. At x = 0.01 and n = 5, (1.01)⁵ ≈ 1 + 5 × 0.01 = 1.05, because the x² term is C(5, 2) × 0.0001 = 0.001 and later terms are smaller still. The approximation is useful, not exact, and it weakens as x grows towards 1.",
          "Check an expansion by substituting a simple value. In x³ + 6x² + 12x + 8, put x = 1: the result is 1 + 6 + 12 + 8 = 27, and 3³ = 27 also. A mismatch proves the expansion wrong; a match cannot prove it right for every x, but it catches slips in seconds.",
        ],
        keyTerms: ["alternate", "approximation", "substituting"],
        question: "Why is the second term of (x − 3)⁴ negative?",
        choices: [
          c("It contains (−3) to an odd power.", true, "The second term is C(4, 1)x³(−3)¹, and a negative number to an odd power is negative."),
          c("Because the coefficient C(4, 1) is negative.", false, "Pascal's coefficients are all positive. The minus sign comes from (−3)¹ being negative."),
          c("Because all terms after the first are negative.", false, "The signs alternate: the third term is positive because (−3)² is positive. The second is negative because (−3)¹ is negative."),
          c("Because x⁴ is positive.", false, "The first term x⁴ is positive, but that does not make the second negative. The second term carries (−3)¹, an odd power of a negative number."),
        ],
        why: "The second term is C(4, 1)x³(−3)¹, and a negative number to an odd power is negative.",
        rule: "In (a − b)ⁿ the coefficients stay positive and the signs alternate because the minus sign is carried by the odd powers of −b.",
        formula: {
          notation: "(2x − 1)³ = (2x)³ + 3(2x)²(−1) + 3(2x)(−1)² + (−1)³\n= 8x³ − 12x² + 6x − 1\n(1 + x)⁵ ≈ 1 + 5x for small x\n(1.01)⁵ ≈ 1 + 5 × 0.01 = 1.05\ncheck x = 1: (1 + 2)³ = 27 = 1 + 6 + 12 + 8",
          meaning: "Keep each coefficient positive and attach the minus sign to each power of −b. Small x makes the higher powers negligible, and one substitution tests the whole expansion.",
          example: "(x − 2)³ = x³ − 3x²·2 + 3x·4 − 8 = x³ − 6x² + 12x − 8. At x = 1 both sides give (1 − 2)³ = −1 and 1 − 6 + 12 − 8 = −1.",
        },
        quickGo: q("What is the correct expansion of (x − 1)³?", [
          c("x³ − 3x² + 3x − 1", true, "Row 3 gives 1, 3, 3, 1 with odd powers of −1 negative: x³ − 3x² + 3x − 1."),
          c("x³ − 3x² − 3x − 1", false, "The x term has (−1)² = 1, which is positive, so +3x. Only odd powers are negative."),
          c("x³ − 1", false, "Cubing a bracket keeps the cross terms: x³ − 3x² + 3x − 1. At x = 2, (2 − 1)³ = 1, while 8 − 1 = 7."),
          c("x³ + 3x² + 3x + 1", false, "All signs positive is (x + 1)³. In (x − 1)³ the odd powers of −1 make alternate signs negative."),
        ]),
      },
    ],
    summary: [
      "Can you explain why the coefficients of (a + b)ⁿ count choices from the brackets?",
      "Can you use row n of Pascal's triangle or C(n, r) to find coefficients?",
      "Can you handle the alternating signs in (a − b)ⁿ?",
      "Can you use the first terms to approximate (1 + x)ⁿ and check an expansion by substitution?",
    ],
  },

  "trig-rule": {
    hook:
      "A surveyor measures two angles and one side of a triangular plot. There is no right angle, so Pythagoras does not apply. Which facts point to the sine rule, and which point to the cosine rule?",
    why:
      "Both rules are often memorised and then picked by trial. The facts in front of you make the choice for you. A side with its opposite angle points to the sine rule. Two sides and the angle between them points to the cosine rule.",
    sections: [
      {
        heading: "Label sides by the angle they face",
        paragraphs: [
          "Side a sits opposite angle A, side b faces B and side c faces C. The labels belong to the triangle, not to the page, so a side and an angle form a pair only when they face each other. Write every known value beside its partner before you start; a side next to an angle is not a pair, however tidy the diagram looks.",
          "The longest side always faces the largest angle, and that ordering gives a free check on any answer. If the side opposite the largest angle comes out shortest, something is wrong. It also tells you whether an angle should be acute or obtuse: an obtuse angle must sit opposite the longest side. This assumes the measurements describe a real triangle; three lengths that break the triangle inequality cannot form one.",
        ],
        keyTerms: ["opposite", "largest angle", "triangle inequality"],
        question: "In triangle ABC, angle A = 80° and angle B = 50°. Which side is the longest?",
        choices: [
          c("BC, opposite angle A.", true, "Angle C = 50°, so the largest angle is A = 80°, and the longest side is BC opposite it."),
          c("AC, opposite angle B.", false, "AC faces the 50° angle. The longest side faces the largest angle, and 80° is largest, so BC is longest."),
          c("AB, opposite angle C.", false, "Angle C = 180° − 80° − 50° = 50°, so AB faces 50°. The longest side faces 80°: BC."),
          c("All three sides are equal.", false, "The angles are 80°, 50° and 50°, not all equal. The side opposite 80°, which is BC, is longest."),
        ],
        why: "Angle C = 50°, so the largest angle is A = 80°, and the longest side is BC opposite it.",
        rule: "Label each side by its opposite angle; the longest side faces the largest angle and the shortest faces the smallest.",
        formula: {
          notation: "side a opposite angle A, b opposite B, c opposite C\nangle sum: A + B + C = 180°\nlargest angle ↔ longest side\nC = 180° − 80° − 50° = 50°\n80° largest → BC (side a) longest",
          meaning: "The labels move with the triangle, not the page. A side and an angle are paired only when they face each other, and size order gives a check.",
          example: "Angles 30°, 100° and 50° give sides in the same order: the side opposite 30° is shortest, and the side opposite 100° is longest.",
        },
        quickGo: q("In triangle PQR, angle P = 30°, angle Q = 100° and angle R = 50°. Which side is shortest?", [
          c("QR, opposite angle P.", true, "The shortest side faces the smallest angle. The smallest angle is P = 30°, so QR is shortest."),
          c("PR, opposite angle Q.", false, "PR faces 100°, the largest angle, so PR is the longest side. The shortest side faces 30°: QR."),
          c("PQ, opposite angle R.", false, "PQ faces 50°. The smallest angle is 30°, so QR is shortest."),
          c("All sides are equal.", false, "The angles are all different, so the sides differ too. The shortest faces the smallest angle, 30°: QR."),
        ]),
      },
      {
        heading: "The sine rule needs a matching pair",
        paragraphs: [
          "The sine rule says a ÷ sin A = b ÷ sin B = c ÷ sin C. Sine turns an angle into a ratio: in a right-angled triangle it is the side facing the angle divided by the hypotenuse, and it extends to all triangles. One complete pair is the price of using the rule: you also need one more side or angle from the other pair. To find a side, rearrange to b = a sin B ÷ sin A; to find an angle, use sin B = b sin A ÷ a.",
          "Take a = 5 facing 30° and angle B = 90°. Then b = 5 × sin 90° ÷ sin 30° = 10, which is the longest side and fits the largest angle. When two sides and a non-included angle are known, an angle and its supplement share the same sine: 60° and 120° both give sin ≈ 0.866. A calculated acute angle may hide an obtuse partner, and the angle sum or the diagram usually settles which one is meant; if the largest angle is not yet known, both triangles may be valid.",
        ],
        keyTerms: ["sine rule", "complete pair", "supplement", "hypotenuse"],
        question: "In a triangle, a = 8 cm opposite A = 40°, and B = 75°. What is side b, opposite B?",
        choices: [
          c("8 sin 75° ÷ sin 40° ≈ 12.0 cm", true, "Side b pairs with B, so b = a sin B ÷ sin A = 8 sin 75° ÷ sin 40° ≈ 12.0 cm."),
          c("8 sin 40° ÷ sin 75° ≈ 5.3 cm", false, "This pairs the sine of each angle with the wrong side. Side b pairs with B, so b = a sin B ÷ sin A = 8 sin 75° ÷ sin 40° ≈ 12.0 cm."),
          c("8 sin 75° × sin 40° ≈ 4.98 cm", false, "The sine rule uses division, not multiplication. b = 8 sin 75° ÷ sin 40° ≈ 12.0 cm."),
          c("8 ÷ sin 75° ≈ 8.3 cm", false, "This omits the complete pair a/sin A. Rearranged, b = a sin B ÷ sin A ≈ 12.0 cm."),
        ],
        why: "b = a sin B ÷ sin A = 8 sin 75° ÷ sin 40° ≈ 12.0 cm, which is longer than a as B is larger than A.",
        rule: "The sine rule a ÷ sin A = b ÷ sin B = c ÷ sin C needs a complete side-and-opposite-angle pair, and it can give two possible triangles when the given angle is not included.",
        formula: {
          notation: "a ÷ sin A = b ÷ sin B = c ÷ sin C\nb = a sin B ÷ sin A\nsin B = b sin A ÷ a\na = 5, A = 30°, B = 90°: b = 5 sin 90° ÷ sin 30° = 10\nsin 60° = sin 120° ≈ 0.866 → check ambiguous case",
          meaning: "Each fraction holds a side and the angle opposite it. One fraction must be complete, and the unknown sits in the other.",
          example: "With b = 10 facing B = 30° and A = 90°, a = 10 × sin 90° ÷ sin 30° = 20. The side opposite the largest angle is longest.",
        },
        quickGo: q("In a triangle, a = 6, A = 30° and b = 10. What is sin B?", [
          c("5/6", true, "sin B = b sin A ÷ a = 10 × 0.5 ÷ 6 = 5/6."),
          c("6/5", false, "This computes a ÷ (b sin A) = 6 ÷ 5 = 6/5, the reciprocal of sin B. The rule gives sin B = b sin A ÷ a = 5/6."),
          c("5", false, "This is b sin A = 10 × 0.5 = 5 and forgets to divide by a = 6. sin B = 5/6."),
          c("1/2", false, "This is sin A. Multiply by b and divide by a: 10 × 0.5 ÷ 6 = 5/6."),
        ]),
      },
      {
        heading: "The cosine rule generalises Pythagoras",
        paragraphs: [
          "The cosine rule reads c² = a² + b² − 2ab cos C. The angle C is the one between sides a and b, so the known angle must be included. Put C = 90° and cos 90° = 0, so the rule becomes Pythagoras. At any other angle the last term bends the total up or down: with sides 7 and 5 around 60°, c² = 49 + 25 − 2 × 7 × 5 × 0.5 = 39 and c = √39 ≈ 6.24, between 5 and 7.",
          "Three sides let you find an angle by rearranging the same rule: cos C = (a² + b² − c²) ÷ (2ab). A value outside −1 to 1 cannot be the cosine of a real angle, so the lengths do not make a triangle or a number is wrong. The area formula A = ½ab sin C also uses the included angle: sides 6 and 8 around 30° give ½ × 6 × 8 × 0.5 = 12 square units, while the same sides around 90° give 24. Check the picture against the numbers: the longest side must face the largest angle, an area must be positive, and a side longer than the other two added together is impossible.",
        ],
        keyTerms: ["cosine rule", "included angle", "cosine", "area formula"],
        question: "Two sides of a triangle are 7 cm and 9 cm, and the angle between them is 60°. What is the third side?",
        choices: [
          c("√67 ≈ 8.19 cm", true, "c² = 49 + 81 − 2 × 7 × 9 × 0.5 = 130 − 63 = 67, so c = √67 ≈ 8.19 cm."),
          c("√130 ≈ 11.4 cm", false, "This forgets the −2ab cos C term. With cos 60° = 0.5, subtract 63: c² = 130 − 63 = 67, so c ≈ 8.19 cm."),
          c("√193 ≈ 13.9 cm", false, "This adds 63 instead of subtracting it. cos 60° is positive, so c² = 130 − 63 = 67."),
          c("13 cm", false, "The third side is not the sum or difference of the others; use c² = a² + b² − 2ab cos C = 67, so c ≈ 8.19 cm."),
        ],
        why: "c² = 7² + 9² − 2 × 7 × 9 × cos 60° = 49 + 81 − 63 = 67, so c = √67 ≈ 8.19 cm.",
        rule: "The cosine rule c² = a² + b² − 2ab cos C uses the angle between a and b, generalises Pythagoras, and the area formula A = ½ab sin C uses the same included angle.",
        formula: {
          notation: "c² = a² + b² − 2ab cos C\nC = 90° → c² = a² + b²\na = 7, b = 5, C = 60°: c² = 49 + 25 − 35 = 39\ncos C = (a² + b² − c²) ÷ (2ab)\nArea = ½ab sin C = ½ × 6 × 10 × sin 30° = 15",
          meaning: "The angle C sits between sides a and b, and c is opposite C. At 90° the cosine term vanishes, leaving Pythagoras.",
          example: "With a = 5, b = 8 and C = 60°: c² = 25 + 64 − 2 × 5 × 8 × 0.5 = 49, so c = 7. With three sides 3, 4 and 5, cos C = (9 + 16 − 25) ÷ 24 = 0, so C = 90°.",
        },
        quickGo: q("Two sides 6 cm and 8 cm include an angle of 30°. What is the triangle's area?", [
          c("12 cm²", true, "Area = ½ × 6 × 8 × sin 30° = ½ × 48 × 0.5 = 12 cm²."),
          c("24 cm²", false, "This forgets the ½. Area = ½ab sin C = ½ × 6 × 8 × 0.5 = 12 cm²."),
          c("48 cm²", false, "This is ab without the ½ or sin 30°. Area = ½ × 6 × 8 × 0.5 = 12 cm²."),
          c("6 cm²", false, "This halves the correct value. sin 30° = 0.5, so Area = ½ × 48 × 0.5 = 12 cm²."),
        ]),
      },
    ],
    summary: [
      "Can you label each side with its opposite angle and use side-angle ordering as a check?",
      "Can you use the sine rule to find a side or an angle when you have a complete pair?",
      "Can you use the cosine rule to find a side or an angle, including the three-side case?",
      "Can you find the area of a triangle with ½ab sin C and check the result against the triangle's shape?",
    ],
  },

  "circle-area-arc": {
    hook:
      "A pizza is cut into six equal slices. Each slice is one sixth of the pizza, so it has one sixth of the area and one sixth of the crust. The angle at the centre is 60°. How does that one fraction give both the area of the slice and the length of its crust?",
    why:
      "Two sector formulas look alike, so learners mix up which one uses the radius squared. The fraction idea removes that need. A sector is a slice of the same circle, so the same fraction applies to its area and to its edge. The lesson also keeps arc length apart from perimeter.",
    sections: [
      {
        heading: "The angle at the centre gives the fraction",
        paragraphs: [
          "A full turn is 360 degrees. A sector is a slice cut by two radii, and its angle at the centre tells you how big the slice is. Divide that angle by 360 and the answer is the fraction of the circle the sector takes: at 60° the fraction is one sixth, at 90° one quarter, at 180° one half. The fraction compares two angles, so it has no units.",
          "The arc is the curved part of the edge, and its length is that fraction of the circumference: arc = (θ/360) × 2πr. The sector's area is the same fraction of the circle's area: area = (θ/360) × πr². The two formulas look alike; only the whole they take a fraction of is different. π is about 3.14 for every circle.",
        ],
        keyTerms: ["sector", "radii", "arc", "circumference"],
        question: "What fraction of a full circle is a sector with centre angle 120°?",
        choices: [
          c("1/3", true, "The fraction is θ ÷ 360 = 120 ÷ 360 = 1/3."),
          c("1/6", false, "This is 60 ÷ 360. For 120°, the fraction is 120 ÷ 360 = 1/3."),
          c("1/2", false, "This is 180 ÷ 360. For 120°, the fraction is 1/3."),
          c("1/4", false, "This is 90 ÷ 360. For 120°, the fraction is 1/3."),
        ],
        why: "The fraction is θ ÷ 360 = 120 ÷ 360 = 1/3.",
        rule: "A sector takes θ/360 of the whole circle, so its area is θ/360 of πr² and its arc is θ/360 of 2πr.",
        formula: {
          notation: "fraction = θ/360\narc length = (θ/360) × 2πr\nsector area = (θ/360) × πr²\nθ = 60°, r = 6: fraction 1/6, arc (1/6) × 12π = 2π, area (1/6) × 36π = 6π",
          meaning: "The angle fraction multiplies the whole circumference to give the arc, and multiplies the whole area to give the sector area.",
          example: "For a 90° sector of radius 8: fraction 1/4, arc 1/4 × 16π = 4π cm, area 1/4 × 64π = 16π cm².",
        },
        quickGo: q("A circle has radius 10 cm. What is the area of a 90° sector?", [
          c("25π cm²", true, "Fraction 90/360 = 1/4, and 1/4 × π × 10² = 25π cm²."),
          c("100π cm²", false, "This is the whole circle's area πr². A 90° sector is one quarter of it: 25π cm²."),
          c("50π cm²", false, "This is half the circle. A 90° sector is a quarter, giving 25π cm²."),
          c("5π cm²", false, "This uses r instead of r². The area is 1/4 × π × 100 = 25π cm²."),
        ]),
      },
      {
        heading: "Perimeter is not the same as arc length",
        paragraphs: [
          "A sector's edge has three parts: one arc and two radii from the centre to the ends of the arc. Arc length is only the curved part; the perimeter is the arc plus 2r. A 60° sector with radius 6 cm has an arc of (1/6) × 2π × 6 = 2π cm, so its perimeter is 2π + 12 cm. A learner who writes 2π cm has measured only the curve; the straight sides are still part of the distance round.",
          "A semicircle is a good check. Its angle is 180°, so its fraction is one half; its arc is half the circumference, πr, and its straight edge is the diameter, 2r, giving perimeter πr + 2r. A full circle has no straight radii on its edge, so its perimeter is just 2πr. The fraction rule holds in every case; only what closes the ends changes.",
        ],
        keyTerms: ["perimeter", "arc length", "semicircle", "diameter"],
        question: "A sector has radius 5 cm and arc length 4 cm. What is its perimeter?",
        choices: [
          c("14 cm", true, "Perimeter = arc + 2r = 4 + 2 × 5 = 14 cm."),
          c("4 cm", false, "4 cm is only the arc. The perimeter adds the two radii: 4 + 5 + 5 = 14 cm."),
          c("9 cm", false, "This adds one radius to the arc. A sector has two straight radii, so 4 + 2 × 5 = 14 cm."),
          c("10 cm", false, "This is 2r only and leaves out the arc. Perimeter = 4 + 10 = 14 cm."),
        ],
        why: "Perimeter = arc + 2r = 4 + 2 × 5 = 14 cm.",
        rule: "The perimeter of a sector is its arc length plus the two radii, not the arc alone.",
        formula: {
          notation: "perimeter of sector = arc + 2r\narc for θ = 60°, r = 6: (1/6) × 12π = 2π cm\nperimeter = 2π + 12 cm ≈ 18.28 cm\nsemicircle: arc πr + diameter 2r\nfull circle: 2πr only",
          meaning: "The two straight radii close the slice, so they belong to its perimeter. A full circle has no such straight sides.",
          example: "A 90° sector of radius 10 has arc 1/4 × 20π = 5π cm and perimeter 5π + 20 cm, while its area is 1/4 × 100π = 25π cm².",
        },
        quickGo: q("A sector has radius 4 cm and centre angle 90°. What is its perimeter?", [
          c("2π + 8 cm", true, "Arc = 1/4 × 8π = 2π, and adding the two radii gives 2π + 8 cm."),
          c("2π cm", false, "This is the arc only. The perimeter also includes the two straight radii, adding 8 cm: 2π + 8 cm."),
          c("8π + 8 cm", false, "This uses the full circumference 8π. A 90° arc is one quarter, 2π, so perimeter = 2π + 8 cm."),
          c("π + 8 cm", false, "This halves the arc: 1/4 × 8π = 2π, not π. Perimeter = 2π + 8 cm."),
        ]),
      },
      {
        heading: "Check every sector against the whole circle",
        paragraphs: [
          "Every sector answer must be smaller than the whole circle: its area is less than πr² and its arc is shorter than 2πr. One sixth of 36π is 6π, well under 36π, so it passes; a 300° slice is large, but its area is still under πr². An answer equal to the whole circle means the fraction came out as 1, so check the angle you put in.",
          "The units follow the maths. Area multiplies two lengths, so it uses square units; arc length and perimeter are lengths, so they use the unit of the radius. A radius of 6 cm gives an area in cm² and an arc and perimeter in cm. If the question asks for cm², it wants the area, not the arc. Match the unit in the question with the unit in your answer.",
        ],
        keyTerms: ["square units", "fraction", "radius"],
        question: "A student finds a sector's area as 2π cm for a circle with radius 6 cm. What is the likely error?",
        choices: [
          c("They used 2πr, the circumference, instead of πr².", true, "Area needs cm², so a result in cm shows the length formula 2πr was used instead of πr²."),
          c("They used the wrong angle fraction.", false, "A wrong fraction would change the number but not the unit. cm (not cm²) shows a length formula, 2πr, was used instead of πr²."),
          c("They forgot to add the two radii.", false, "Adding the two radii is for perimeter, not area. The unit cm shows the error: the circumference 2πr was used instead of πr²."),
          c("They squared the radius twice.", false, "Squaring twice would keep square units, not cm. The unit cm shows a length formula, 2πr, was used."),
        ],
        why: "Area must be in cm² and use πr²; a result in cm from 2πr is an arc length.",
        rule: "Check that a sector's area is below πr², its arc is below 2πr, and the answer's units match area (square units) or length.",
        formula: {
          notation: "check: sector area < πr², arc < 2πr\nr = 6, θ = 60°: arc 2π cm, area 6π cm²\narea units: cm²\narc and perimeter units: cm\n300° sector area = (5/6)πr² < πr²",
          meaning: "A sector is always part of its circle, so both its area and its arc must be smaller than the whole. Units show whether an answer is an area or a length.",
          example: "For r = 6 and θ = 60°, the whole area is 36π cm² and the sector area is 6π cm², a sixth of it. The arc is 2π cm, a sixth of the 12π cm circumference.",
        },
        quickGo: q("A sector has radius 8 cm and angle 45°. Which is the correct sector area with units?", [
          c("8π cm²", true, "(45/360) × π × 8² = 1/8 × 64π = 8π cm²."),
          c("2π cm²", false, "2π is the arc length, in cm, not the area. Area = 1/8 × 64π = 8π cm²."),
          c("8π cm", false, "This has length units, but area needs square units. The number 8π is right for the area: 8π cm²."),
          c("64π cm²", false, "This is the whole circle's area. A 45° sector is one eighth: 8π cm²."),
        ]),
      },
    ],
    summary: [
      "Can you use θ/360 to find the fraction of a circle taken by a sector?",
      "Can you calculate arc length with θ/360 × 2πr and sector area with θ/360 × πr²?",
      "Can you find a sector's perimeter by adding its arc to the two radii?",
      "Can you check a sector answer against the whole circle and use the correct units?",
    ],
  },

  "mixture-problems": {
    hook:
      "A café mixes 20 litres of juice that is 30% concentrate. It adds x litres of pure concentrate to make the mixture 50% concentrate. The hard part is not the algebra: how do you decide what x means and which amounts must balance?",
    why:
      "Word problems fail for a known reason: the learner moves numbers before naming the unknown. This lesson names the variable first, writes the important component before and after the change, and only then solves. The last step returns to the story, because a correct value can still be a nonsense amount.",
    sections: [
      {
        heading: "Define the unknown before writing symbols",
        paragraphs: [
          "“Three more than twice a number is 17” holds three steps in a fixed order: double the number, add three, get 17. Writing 2x + 3 = 17 keeps that order, while 2(x + 3) = 17 doubles the three as well. Name the variable in words before any symbol: “let x be the number” is that naming step. Then read the sentence back to front to test the expression.",
          "The equals sign states a relationship; it is not a command to calculate. The left side describes one quantity and the right side another, and the equation says they are the same. So one problem can give several correct equations, each balancing the same pair of quantities. Pick the one you can explain in a sentence, and write that sentence under the equation before you solve.",
        ],
        keyTerms: ["variable", "expression", "equation"],
        question: "Which expression means “five less than three times a number”?",
        choices: [
          c("3x − 5", true, "Triple the number first (3x), then subtract 5: 3x − 5."),
          c("3(x − 5)", false, "This triples the number and also triples the 5, giving 3x − 15. The sentence triples first, then subtracts 5: 3x − 5."),
          c("5 − 3x", false, "This subtracts three times the number from 5, the reverse order. The sentence gives 3x − 5."),
          c("3x + 5", false, "“Less than” means subtract 5, not add. The expression is 3x − 5."),
        ],
        why: "Triple the number first (3x), then subtract 5: 3x − 5.",
        rule: "Name the unknown in words, translate the sentence in its written order, and write the equation as a sentence you can explain.",
        formula: {
          notation: "“three more than twice x” → 2x + 3\nso 2x + 3 = 17 → 2x = 14 → x = 7\ncheck: 2 × 7 + 3 = 17\n2(x + 3) doubles both terms: 2x + 6",
          meaning: "The order of operations in the words must survive into the expression. The equation states that two quantities are equal.",
          example: "“Four less than three times a number is 11” becomes 3x − 4 = 11, so 3x = 15 and x = 5. Check: three times 5 is 15, and 15 − 4 = 11.",
        },
        quickGo: q("Which equation translates “seven less than twice a number is 9”?", [
          c("2x − 7 = 9", true, "Twice the number is 2x, seven less is 2x − 7, set equal to 9."),
          c("2(x − 7) = 9", false, "This doubles the subtracted 7 as well. Twice the number, then subtract 7: 2x − 7 = 9."),
          c("7 − 2x = 9", false, "This reverses the subtraction. Seven less than twice the number is 2x − 7 = 9."),
          c("2x + 7 = 9", false, "“Seven less” means subtract, not add, so 2x − 7 = 9."),
        ]),
      },
      {
        heading: "Mixtures are conserved quantities",
        paragraphs: [
          "A mixture written as 2 parts to 3 is a statement about the whole. The whole has five parts, so the first amount is 2/5 of the mixture and the second is 3/5. If the whole is 40 litres, the parts are 16 and 24 litres; if one part is 12 litres, the whole is 30 litres. The parts add to 5, not 2 or 3, so always add them before you share out.",
          "In a mixture problem, track the substance that changes. Twenty litres at 30% holds 6 litres of concentrate. Adding x litres of pure concentrate adds x to the concentrate and x to the whole volume, so the new share is (6 + x)/(20 + x). The component equation says concentrate before plus concentrate added equals concentrate after: 6 + x = 0.5(20 + x), giving 6 + x = 10 + 0.5x and x = 8 litres. Turn every percentage into an amount before you add anything: 30% of 20 litres is 6 litres, and 50% of a different total is a different amount. Alloys, salt water and paint obey the same rule, and a mixture always sits between its two starting strengths.",
        ],
        keyTerms: ["mixture", "concentrate", "component"],
        question: "A 40-litre mixture is 25% concentrate. How many litres of concentrate does it hold?",
        choices: [
          c("10 litres", true, "25% of 40 litres = 0.25 × 40 = 10 litres of concentrate."),
          c("25 litres", false, "25 is the percentage, not litres. 25% of 40 = 0.25 × 40 = 10 litres."),
          c("1.6 litres", false, "This divides 40 by 25 instead of multiplying by 0.25. 25% of 40 = 10 litres."),
          c("30 litres", false, "This subtracts 10 from 40, giving the other ingredient. The concentrate is 0.25 × 40 = 10 litres."),
        ],
        why: "25% of 40 litres = 0.25 × 40 = 10 litres of concentrate.",
        rule: "In a mixture, convert every percentage to an amount, then balance the changing component: amount before plus amount added equals amount after.",
        formula: {
          notation: "2 : 3 parts → whole 5 parts → 2/5 and 3/5\n20 L at 30%: concentrate = 0.3 × 20 = 6 L\nadd x L pure: (6 + x)/(20 + x) = 0.5\n6 + x = 10 + 0.5x → 0.5x = 4 → x = 8 L\ncheck: 14 L in 28 L = 50%",
          meaning: "Adding pure concentrate increases both the concentrate and the total volume. The new share is the new concentrate divided by the new total.",
          example: "Mix 10 litres at 20% with 30 litres at 60%: concentrate = 2 + 18 = 20 litres in 40 litres, so the strength is 50%, between 20% and 60%.",
        },
        quickGo: q("20 litres of 30% juice is mixed with 20 litres of 50% juice. What is the strength of the mixture?", [
          c("40%", true, "Concentrate = 6 + 10 = 16 litres in 40 litres, so 16/40 = 40%."),
          c("80%", false, "Percentages cannot be added: 30% + 50% ignores the amounts. The mixture is 16 litres in 40 = 40%."),
          c("30%", false, "The mixture must lie between 30% and 50%. It holds 6 + 10 = 16 litres of concentrate in 40 litres, giving 40%."),
          c("45%", false, "This is not the weighted result: 16 litres of concentrate in 40 litres gives 40%."),
        ]),
      },
      {
        heading: "The answer must survive the story",
        paragraphs: [
          "A solution can fit the equation and still be impossible. A negative time cannot answer a question about hours, and 2.5 people cannot be a group size. Read the story for the domain first: lengths and times are positive, and a share sits between 0 and 1. Put the value back into the original sentence and read it: does it answer what was asked, or only the variable? Write down the possible values before you solve, so the choice is deliberate.",
          "Rates add, times do not. One painter does 1/4 of a job each hour and another does 1/6, so together they do 1/4 + 1/6 = 5/12 of the job per hour. The job takes the reciprocal, 12/5 = 2.4 hours, which is faster than either painter alone; adding 4 and 6 to get 10 hours would be slower than either. A thrown object can have a negative time root that fits the algebra but not the story, so reject values outside the context while keeping the mathematics.",
        ],
        keyTerms: ["rates", "reciprocal", "domain"],
        question: "One tap fills a tank in 6 hours and another in 3 hours. Working together, how long do they take?",
        choices: [
          c("2 hours", true, "Combined rate = 1/6 + 1/3 = 1/2 tank per hour, so the time is the reciprocal, 2 hours."),
          c("4.5 hours", false, "This averages 6 and 3, but rates add, not times. Combined rate 1/6 + 1/3 = 1/2 per hour, so time = 2 hours."),
          c("9 hours", false, "This adds the times, which would be slower together than the faster tap. Rates add: 1/6 + 1/3 = 1/2, so 2 hours."),
          c("1/2 hour", false, "1/2 is the fraction of the tank filled per hour, not the time. Its reciprocal is 2 hours."),
        ],
        why: "Combined rate = 1/6 + 1/3 = 1/2 tank per hour, so the time is the reciprocal, 2 hours.",
        rule: "Rates add and times do not: add the rates, then take the reciprocal for the combined time, and reject solutions that break the story's limits.",
        formula: {
          notation: "tap A rate = 1/6 tank per hour\ntap B rate = 1/3 tank per hour\ncombined rate = 1/6 + 1/3 = 3/6 = 1/2\ntime = reciprocal of 1/2 = 2 hours\ncheck: 2/6 + 2/3 = 1 tank",
          meaning: "In one hour each worker or tap completes a fraction of the job. The fractions add, and the time is the reciprocal of the combined rate.",
          example: "A painter at 1/4 job per hour and an assistant at 1/6 job per hour finish 1/4 + 1/6 = 5/12 in an hour, so the job takes 12/5 = 2.4 hours.",
        },
        quickGo: q("A solution gives x = −4 for the number of hours a trip took. What should you do?", [
          c("Reject it, because a time cannot be negative.", true, "A negative time does not fit the story's domain, so reject it."),
          c("Keep it, because it solves the equation.", false, "Solving the equation is necessary but not enough. A time of −4 hours cannot describe the trip, so reject it."),
          c("Change its sign and keep 4 hours.", false, "Do not alter a solution to fit; check x = −4 against the original story and reject it as outside the domain."),
          c("Keep it and say the trip went back in time.", false, "A negative time is not a valid answer about a real trip. Reject it and check the translation."),
        ]),
      },
    ],
    summary: [
      "Can you define the unknown in words and translate a sentence in the correct order?",
      "Can you share a mixture by adding its parts and convert percentages into amounts?",
      "Can you balance the changing component before and after a mixture is altered?",
      "Can you add rates to find a combined time and check that the answer fits the story?",
    ],
  },

  "growth-decay": {
    hook:
      "A town of 1,200 people grows by 5% a year. After one year it holds 1,260. Why does the next 5% add more than the first 60 people, and why is 5% for ten years not 50% in total?",
    why:
      "Simple interest and compound growth both start with a percentage; the base is what differs. Simple change uses the original amount every time. Exponential change uses the current amount. A multiplier and a power write that rule in one short expression.",
    sections: [
      {
        heading: "A percentage change is a multiplier",
        paragraphs: [
          "Every repeated percentage step has a multiplier. An increase of 5% gives 105% of the old amount, so the multiplier is 1.05; a decrease of 12% leaves 88%, so its multiplier is 0.88. To repeat the same step across several periods, multiply by that number each time, and a power is the short way to write the repeats: after n periods the amount is the start multiplied by the multiplier raised to n.",
          "The multiplier must match the length of the period. A rate of 5% each year is not 5% each month, so either change the rate to match the period or count the time in years. Writing the unit beside the multiplier catches the common slip of pairing a yearly multiplier with a monthly count. The rule assumes the rate stays constant for every period; if the rate changes, multiply by each period's own multiplier in turn.",
        ],
        keyTerms: ["multiplier", "percentage", "power", "period"],
        question: "A price falls by 12%. What multiplier describes the change?",
        choices: [
          c("0.88", true, "A 12% fall leaves 88% of the amount, so the multiplier is 0.88."),
          c("0.12", false, "0.12 is the fraction removed. What remains is 100% − 12% = 88%, so the multiplier is 0.88."),
          c("1.12", false, "1.12 would be a 12% increase. A 12% fall leaves 88%, multiplier 0.88."),
          c("−0.12", false, "A multiplier cannot be negative here; the new price is 0.88 times the old. Use 1 − 0.12 = 0.88."),
        ],
        why: "A 12% fall leaves 88% of the amount, so the multiplier is 0.88.",
        rule: "A percentage change is a multiplier: 1 + r for growth and 1 − r for decay, applied once for each period.",
        formula: {
          notation: "+5% → multiplier 1.05\n−12% → multiplier 0.88\nafter n periods: start × multiplierⁿ\n£500 at 4%: 500 × 1.04³ = £562.43\nsimple interest: 500 + 3 × 20 = £560",
          meaning: "The multiplier is the fraction of the old amount that remains after the change. Raising it to a power repeats the change for each period.",
          example: "A population growing 6% a year has multiplier 1.06 per year. After 10 years it is 1200 × 1.06¹⁰ ≈ 2,149, not 1200 + 10 × 72 = 1,920.",
        },
        quickGo: q("A population grows by 3% each year. What multiplier applies each year?", [
          c("1.03", true, "A 3% increase leaves 103%, so the multiplier is 1.03."),
          c("0.03", false, "0.03 is only the increase. Add the original 1 to get the multiplier 1.03."),
          c("1.3", false, "1.3 would be a 30% increase. A 3% rise gives 1.03."),
          c("0.97", false, "0.97 would be a 3% decrease. Growth uses 1 + 0.03 = 1.03."),
        ]),
      },
      {
        heading: "Compound growth uses the new total each time",
        paragraphs: [
          "Start with £500 at 4% a year. After one year the amount is £520; the next year's interest is 4% of £520, not 4% of £500. So 500 × 1.04² gives £540.80, and a third year gives 500 × 1.04³ = £562.43. The extra money is interest paid on interest from earlier years: that is what compound interest means, and each year the base is the total at the start of that year.",
          "The same rule fits a growing town, a spreading infection and savings. This is exponential growth: the amount is multiplied by the same factor each period. The model assumes the same rate for every period and nothing caps the growth, but real populations meet food and space limits and real rates rise and fall. A town growing 5% a year for ten years ends about 1.63 times as big, since 1.05¹⁰ ≈ 1.6289, not 50% bigger. So state the assumptions and treat a long prediction with care.",
        ],
        keyTerms: ["compound interest", "base", "exponential", "model"],
        question: "£500 earns 4% compound interest per year. How much is there after 2 years?",
        choices: [
          c("£540.80", true, "A = 500 × 1.04² = 500 × 1.0816 = £540.80."),
          c("£540", false, "£540 is simple interest: 500 + 20 + 20. The second year's 4% is on £520, giving 520 × 1.04 = £540.80."),
          c("£520", false, "This is the amount after one year. A second year multiplies by 1.04 again: 500 × 1.04² = £540.80."),
          c("£1,040", false, "This treats the growth as adding 40% or doubling. The multiplier is 1.04 each year: 500 × 1.04² = £540.80."),
        ],
        why: "A = 500 × 1.04² = 500 × 1.0816 = £540.80.",
        rule: "Compound growth multiplies by the same factor each period, so the new total becomes the base for the next period: A = P(1 + r)ⁿ.",
        formula: {
          notation: "A = P(1 + r)ⁿ\nP = 500, r = 0.04, n = 3\n500 × 1.04 = 520 (year 1)\n520 × 1.04 = 540.80 (year 2)\n500 × 1.04³ = £562.43 (year 3)\n1.05¹⁰ ≈ 1.6289 → 62.89% total growth",
          meaning: "Each period multiplies the whole current amount. The exponent counts periods, and the growth is larger than simple interest because interest earns interest.",
          example: "A town of 800 grows 5% a year: after two years 800 × 1.05² = 882, compared with simple growth of 800 + 40 + 40 = 880.",
        },
        quickGo: q("A town of 1,200 grows by 5% a year. What is its population after 2 years?", [
          c("1,323", true, "1200 × 1.05² = 1200 × 1.1025 = 1,323."),
          c("1,320", false, "1,320 is simple growth: 1200 + 60 + 60. The second year's 5% is on 1,260, giving 1,323."),
          c("2,400", false, "This doubles the population. Two years of 5% give 1200 × 1.05² = 1,323."),
          c("1,260", false, "This is after only one year. A second multiplication by 1.05 gives 1,323."),
        ]),
      },
      {
        heading: "Decay is a multiplier below one",
        paragraphs: [
          "A 12% yearly fall has the multiplier 0.88, so three years give start × 0.88³. Half-life is a specific case: the multiplier is 1/2 for one set interval. With half-life h years and time t years, the exponent is t/h and the fraction left is (1/2) raised to t/h, so after three half-lives one eighth remains; subtracting three halves is the wrong move. A 20-year half-life removes half the amount in 20 years, and the next 20 years remove half of what is left.",
          "Doubling time is the growth partner of half-life: if a quantity doubles every d years, the multiplier is 2 raised to t/d, where t is the time you wait. Doubling every 10 years has the same shape as halving every 10 years, only the base changes. One expression therefore covers both growth and decay. Multiply out a simple case to check that you compounded, and remember the model assumes the same factor in every equal period and no ceiling.",
        ],
        keyTerms: ["half-life", "doubling time", "exponent", "decay"],
        question: "A sample has a half-life of 5 years. What fraction remains after 15 years?",
        choices: [
          c("1/8", true, "15 ÷ 5 = 3 half-lives, and (1/2)³ = 1/8 remains."),
          c("0", false, "Each half-life halves what is left; it never reaches zero. After 3 half-lives, 1/8 remains."),
          c("1/2", false, "1/2 remains after one half-life. Fifteen years is three half-lives, leaving (1/2)³ = 1/8."),
          c("3/8", false, "The amount is multiplied by 1/2 three times, not subtracted from 1. After three half-lives, (1/2)³ = 1/8 remains."),
        ],
        why: "Three half-lives leave (1/2)³ = 1/8 of the original mass.",
        rule: "Decay multiplies by a factor below 1 each period, and for half-life or doubling the exponent is the time divided by the interval: A = A₀(1/2)^(t/h) or A₀ × 2^(t/d).",
        formula: {
          notation: "A = A₀ × (1/2)^(t/h)\n80 g, h = 5 yr, t = 15 yr: t/h = 3\n80 × (1/2)³ = 80 × 1/8 = 10 g\na 12% fall: multiplier 0.88 per year\ndoubling every d years: A₀ × 2^(t/d)",
          meaning: "The exponent counts intervals, not years. Each half-life multiplies what is left by 1/2, and each doubling time multiplies it by 2.",
          example: "32 g with a 5-year half-life: after 20 years, t/h = 4, so 32 × (1/2)⁴ = 32 ÷ 16 = 2 g remains.",
        },
        quickGo: q("A quantity doubles every 10 years. By what factor does it grow in 30 years?", [
          c("8", true, "30 ÷ 10 = 3 doubling intervals, so the factor is 2³ = 8."),
          c("3", false, "3 is the number of intervals, not the factor. Each interval doubles, so the factor is 2³ = 8."),
          c("6", false, "This adds 2 three times. Doubling multiplies: 2³ = 8, not 2 × 3 = 6."),
          c("30", false, "This adds 10 three times. The factor for three doublings is 2³ = 8."),
        ]),
      },
    ],
    summary: [
      "Can you write a percentage change as a multiplier that matches the period of the rate?",
      "Can you use A = P(1 + r)ⁿ for compound growth and explain why the base changes each period?",
      "Can you use a multiplier below 1 for decay and apply half-life with exponent t/h?",
      "Can you apply doubling time with exponent t/d and state the assumptions of an exponential model?",
    ],
  },

  logs: {
    hook:
      "A population doubles every 10 years. How long until it is 20 times the start? The unknown sits in the exponent of a power of 2. What question can you ask to bring that exponent down?",
    why:
      "Logs are often taught as button presses with no meaning. The meaning is an exponent. Once that is clear, the laws come from the index laws: multiplying powers adds exponents, so adding logs multiplies the arguments. The domain stays visible, because a log of zero has no real value.",
    sections: [
      {
        heading: "A logarithm is an exponent",
        paragraphs: [
          "A logarithm answers a question about a power: which exponent turns a chosen base into a given number? Read log₂ 32 as “two to what power makes 32?”, and since 2⁵ = 32, the value is 5. In the same way, log₁₀ 1000 = 3 and log₃ 81 = 4. The small number below the log is the base, the large number beside it is the argument, and the answer is the exponent, not the argument itself.",
          "Two identities follow from the definition: logₐ 1 = 0 because a⁰ = 1, and logₐ a = 1 because a¹ = a. Some answers are negative: log₂ (1/8) = −3 because 2⁻³ = 1/8, which is no mistake, since it records an exponent below zero. A positive base raised to any power stays positive, so zero and negative arguments have no real logarithm; your calculator's error states the domain, not a machine fault. A log written with no base means base ten in most texts, and ln means base e; both obey the same laws.",
        ],
        keyTerms: ["logarithm", "base", "argument", "domain"],
        question: "What is log₃ 81?",
        choices: [
          c("4", true, "3⁴ = 81, so log₃ 81 = 4."),
          c("3", false, "3 is the base, not the exponent. 3⁴ = 81, so log₃ 81 = 4."),
          c("27", false, "This divides 81 by 3. The logarithm asks for the exponent: 3⁴ = 81, so the answer is 4."),
          c("81", false, "81 is the argument. The answer is the power you raise 3 to, which is 4."),
        ],
        why: "3⁴ = 81, so log₃ 81 = 4.",
        rule: "logₐ b = c means aᶜ = b: a logarithm is the exponent that turns the base into the argument, valid for a > 0, a ≠ 1 and b > 0.",
        formula: {
          notation: "logₐ b = c ⇔ aᶜ = b\nlog₂ 32 = 5 because 2⁵ = 32\nlog₁₀ 1000 = 3 because 10³ = 1000\nlog₂ (1/8) = −3 because 2⁻³ = 1/8\nlogₐ 1 = 0; logₐ a = 1; domain b > 0",
          meaning: "The logarithm returns the exponent. The base stays positive and not equal to 1, and the argument must be positive.",
          example: "log₅ 125 = 3 because 5³ = 125, and log₄ (1/16) = −2 because 4⁻² = 1/16. A negative answer is a valid exponent.",
        },
        quickGo: q("What is log₂ (1/16)?", [
          c("−4", true, "2⁻⁴ = 1/16, so log₂ (1/16) = −4."),
          c("4", false, "2⁴ = 16, not 1/16. A negative exponent gives the reciprocal: 2⁻⁴ = 1/16."),
          c("−2", false, "2⁻² = 1/4, not 1/16. Since 2⁴ = 16 and the argument is 1/16, the answer is −4."),
          c("1/4", false, "This divides the argument by the base. The exponent is −4 because 2⁻⁴ = 1/16."),
        ]),
      },
      {
        heading: "The laws come from adding exponents",
        paragraphs: [
          "The laws of logs come from the index laws. When you multiply two powers of the same base, the exponents add, so log a + log b = log(ab). Division subtracts exponents, so log(a/b) = log a − log b, and a power lifts to the front, so log(aⁿ) = n log a. None of these is new: each is an index law read the other way. For example, log 4 + log 9 = log 36, log 100 − log 4 = log 25 and 2 log 3 = log 9.",
          "Each law needs matching bases and positive arguments. log 4 + log 9 = log 36 works in base ten, but log 4 + log₃ 9 cannot be combined directly because the bases differ; a change of base must come first. A common slip is log a + log b = log(a + b): test a = 10 and b = 90, since log 10 + log 90 ≈ 2.954 while log 100 = 2. There is no simple law that splits a sum.",
        ],
        keyTerms: ["index laws", "positive arguments", "bases"],
        question: "What is log 4 + log 9 (same base) equal to?",
        choices: [
          c("log 36", true, "Adding logs multiplies the arguments: log 4 + log 9 = log(4 × 9) = log 36."),
          c("log 13", false, "The product law multiplies the arguments: 4 × 9 = 36, so log 4 + log 9 = log 36."),
          c("log 9/4", false, "This is the quotient law log 9 − log 4, not the product law. Adding logs multiplies the arguments: log 36."),
          c("2 log 13", false, "This doubles 4 + 9 = 13. The product law gives log(4 × 9) = log 36."),
        ],
        why: "Adding logs multiplies the arguments: log 4 + log 9 = log(4 × 9) = log 36.",
        rule: "For matching bases and positive arguments: log a + log b = log(ab), log a − log b = log(a/b), and log(aⁿ) = n log a.",
        formula: {
          notation: "log a + log b = log(ab)\nlog a − log b = log(a/b)\nlog(aⁿ) = n log a\nlog 4 + log 9 = log 36\nlog 80 − log 5 = log 16\n2 log 3 = log 9",
          meaning: "Each law is an index law reversed: products add logs, quotients subtract them, and powers multiply them.",
          example: "log 2 + log 5 = log 10 = 1, because 2 × 5 = 10. And 3 log 2 = log 2³ = log 8.",
        },
        quickGo: q("What is log 60 − log 5 (same base) equal to?", [
          c("log 12", true, "Subtracting logs divides the arguments: 60 ÷ 5 = 12, so log 12."),
          c("log 55", false, "This subtracts the arguments: 60 − 5 = 55, but that is not a log law. Subtracting logs divides: log(60 ÷ 5) = log 12."),
          c("log 300", false, "This multiplies the arguments, which would be log 60 + log 5. Subtraction gives log(60 ÷ 5) = log 12."),
          c("12", false, "12 is the argument, not the log value. log 60 − log 5 = log 12."),
        ]),
      },
      {
        heading: "Taking logs turns an exponent into a factor",
        paragraphs: [
          "Logs undo exponentiation, which solves equations. Take 3ˣ = 20: apply log to both sides, giving log(3ˣ) = log 20. The power law moves the exponent down: x log 3 = log 20, so x = log 20 ÷ log 3 ≈ 2.727. The unknown is now a multiplier, not an exponent. Check by substitution: 3^2.727 is about 20, and x lies between 2 and 3 because 3² = 9 and 3³ = 27.",
          "The change-of-base formula is the same division: logₐ b = log b ÷ log a lets a calculator handle any base. It also solves half-life and growth questions, and the same steps work whenever the unknown sits in an exponent. Before you answer, test the result against the nearest powers and check the domain: every argument must be positive, so if an equation gives a log of zero or a negative value, that branch has no real solution. For 5ˣ = 40, x = log 40 ÷ log 5 ≈ 2.292, between 2 and 3 since 5² = 25 and 5³ = 125.",
        ],
        keyTerms: ["change-of-base formula", "power law", "exponent"],
        question: "Solve 3ˣ = 20 to three decimal places.",
        choices: [
          c("x ≈ 2.727", true, "x log 3 = log 20, so x = log 20 ÷ log 3 ≈ 2.727."),
          c("x ≈ 0.366", false, "This divides log 3 by log 20, upside down. x = log 20 ÷ log 3 ≈ 2.727."),
          c("x ≈ 6", false, "This divides 20 by 3. With the unknown in the exponent, take logs: x = log 20 ÷ log 3 ≈ 2.727."),
          c("x ≈ 9.5", false, "This is not the log ratio. Take logs: x log 3 = log 20, so x = log 20 ÷ log 3 ≈ 2.727."),
        ],
        why: "x log 3 = log 20, so x = log 20 ÷ log 3 ≈ 2.727.",
        rule: "To solve aˣ = b, take logs of both sides, bring the exponent down with the power law, and divide: x = log b ÷ log a.",
        formula: {
          notation: "3ˣ = 20\nlog(3ˣ) = log 20\nx log 3 = log 20\nx = log 20 ÷ log 3 ≈ 2.727\ncheck: 3² = 9 < 20 < 27 = 3³\nchange of base: logₐ b = log b ÷ log a",
          meaning: "Taking logs of both sides and using the power law moves the unknown out of the exponent. Change of base lets any base use a calculator's log button.",
          example: "Solve 2^(t/10) = 20: t/10 = log 20 ÷ log 2 ≈ 4.322, so t ≈ 43.2 years, between 4 and 5 doubling times as 2⁴ = 16 and 2⁵ = 32.",
        },
        quickGo: q("Solve 5ˣ = 40, to three decimal places.", [
          c("x ≈ 2.292", true, "x = log 40 ÷ log 5 ≈ 1.602 ÷ 0.699 ≈ 2.292."),
          c("x ≈ 8", false, "This divides 40 by 5. With x in the exponent, x = log 40 ÷ log 5 ≈ 2.292."),
          c("x ≈ 0.436", false, "This divides log 5 by log 40, upside down. x = log 40 ÷ log 5 ≈ 2.292."),
          c("x ≈ 3", false, "5³ = 125, too large; 5² = 25, too small. The exact value is log 40 ÷ log 5 ≈ 2.292."),
        ]),
      },
    ],
    summary: [
      "Can you explain a logarithm as an exponent and switch between logₐ b = c and aᶜ = b?",
      "Can you state the domain of a logarithm and evaluate exact powers, including negative logs?",
      "Can you use the product, quotient and power laws for logs with matching bases?",
      "Can you solve aˣ = b by taking logs and use the change-of-base formula?",
    ],
  },

  "calculus-diff": {
    hook:
      "A ball's height is h = 20t − 5t². At what time does it stop rising? The height changes at every instant, so a single gradient for the whole curve cannot answer that. What tool gives the gradient at one point?",
    why:
      "The derivative is often taught as a rule for bringing down a power. The idea behind the rule is a limit: the gradient of a curve at a point is the gradient of the tangent there. This lesson links the rule to that geometry, then uses stationary points and optimisation.",
    sections: [
      {
        heading: "The derivative is the gradient at a point",
        paragraphs: [
          "A straight line keeps one gradient along its whole length. A curve changes slope, so its gradient belongs to a chosen point. Imagine two points on the curve and the chord between them. Slide one point toward the other, and the chord settles toward the tangent. The gradient of that tangent is the derivative, the rate of change at that exact instant.",
          "The power rule comes from that same limiting idea. For f(x) = xⁿ, compare f(x + h) with f(x). Expanding (x + h)ⁿ gives xⁿ plus n xⁿ⁻¹ h and smaller terms. Subtract xⁿ and divide by h; every remaining term still carries a factor h. Let h shrink to zero and only n xⁿ⁻¹ survives. For n = 2 the quotient is 2x + h, which tends to 2x.",
          "Two more rules finish polynomials. A constant has zero gradient, because its graph is flat. A constant multiplier stays in front of the derivative. Together they let you differentiate term by term: y = 4x³ − 7x + 2 becomes dy/dx = 12x² − 7.",
        ],
        keyTerms: ["derivative", "tangent", "power rule", "gradient"],
        question: "What is the gradient of y = x² at x = 3?",
        choices: [
          c("6", true, "The derivative of x² is 2x, so at x = 3 the gradient is 2 × 3 = 6."),
          c("3", false, "This uses x itself. The gradient of x² is 2x, so at x = 3 it is 6."),
          c("9", false, "This is the value of y = x² at x = 3, not the gradient there."),
          c("2", false, "This is the coefficient in 2x. At x = 3 the gradient is 2 × 3 = 6."),
        ],
        why: "The derivative of x² is 2x, so at x = 3 the gradient is 6.",
        rule: "The derivative is the gradient of the tangent at a point; for xⁿ it is n xⁿ⁻¹, and a constant differentiates to zero.",
        formula: {
          notation: "d/dx (axⁿ) = an xⁿ⁻¹\nd/dx (constant) = 0\ny = 4x³ − 7x + 2 ⇒ dy/dx = 12x² − 7\nat x = 2: 12(4) − 7 = 41",
          meaning: "Multiply by the power, then lower the power by one. A constant term disappears because it does not change the gradient.",
          example: "For y = 3x² − 4x + 1, dy/dx = 6x − 4. At x = 2 the gradient is 6(2) − 4 = 8, so the curve rises there.",
        },
        quickGo: q("Differentiate y = 5x³ − 2x.", [
          c("15x² − 2", true, "Differentiate 5x³ to 15x² and −2x to −2, giving 15x² − 2."),
          c("15x²", false, "This differentiates 5x³ correctly but drops the −2 from the −2x term."),
          c("5x² − 2", false, "This lowers the power but forgets to multiply by the old power 3."),
          c("15x³ − 2", false, "This multiplies by 3 but does not lower the power of x by one."),
        ]),
      },
      {
        heading: "Stationary points are where the gradient is zero",
        paragraphs: [
          "At a maximum or minimum the tangent runs flat, so the derivative equals zero there. Solve dy/dx = 0 to find the x values of stationary points, then put each x back into the original equation to get y. A flat spot is not always a turn: a point of inflection is stationary too, yet the curve continues in the same direction. A zero gradient alone therefore settles nothing.",
          "The second derivative describes how the gradient itself changes. Differentiate once more to find it. If the second derivative is positive, the gradient is growing and the curve bends upward, so the point is a minimum. If it is negative, the gradient is shrinking and the curve bends downward, so the point is a maximum. When it is zero the test gives no answer, so check the sign of dy/dx just either side.",
          "Work it on y = 3x² − 12x + 5. The derivative is 6x − 12, which is zero at x = 2, and the y value there is −7. The second derivative is 6, which is positive, so (2, −7) is a minimum.",
        ],
        keyTerms: ["stationary point", "second derivative", "minimum", "maximum", "point of inflection"],
        question: "For y = x² − 6x + 1, where is the stationary point?",
        choices: [
          c("x = 3", true, "dy/dx = 2x − 6, which is zero at x = 3."),
          c("x = 6", false, "This uses the constant 6 without halving it. 2x − 6 = 0 gives x = 3."),
          c("x = −3", false, "The sign is wrong: 2x − 6 = 0 gives x = 3, not −3."),
          c("x = 0", false, "At x = 0 the gradient is −6, not zero. Solve 2x − 6 = 0 for x = 3."),
        ],
        why: "dy/dx = 2x − 6, which is zero at x = 3.",
        rule: "A stationary point has zero gradient; classify it with the second derivative or a sign change.",
        formula: {
          notation: "y = 3x² − 12x + 5\ndy/dx = 6x − 12 = 0 ⇒ x = 2\ny = 3(4) − 24 + 5 = −7\nd²y/dx² = 6 > 0 ⇒ minimum at (2, −7)",
          meaning: "Set the first derivative to zero for the x value, use the original equation for y, then read the sign of the second derivative.",
          example: "For y = x³ at x = 0, dy/dx = 3x² = 0 and d²y/dx² = 6x = 0. The gradient is positive on both sides, so (0, 0) is a point of inflection, not a turn.",
        },
        quickGo: q("For y = x² + 4x + 1, what is the y value at the stationary point?", [
          c("−3", true, "The stationary point is at x = −2, so y = 4 − 8 + 1 = −3."),
          c("−1", false, "This has an arithmetic slip: 4 − 8 + 1 = −3, not −1."),
          c("1", false, "This uses x = 0, giving y = 1. The stationary point is at x = −2, giving −3."),
          c("3", false, "This has the wrong sign. At x = −2, y = 4 − 8 + 1 = −3."),
        ]),
      },
      {
        heading: "Optimisation turns a constraint into one variable",
        paragraphs: [
          "An optimisation problem asks for a largest or smallest value. A constraint ties two variables together, so use it to rewrite the target in one variable. For a rectangle with perimeter 20, the sides are x and 10 − x. The area is A = x(10 − x) = 10x − x². Differentiate to get 10 − 2x, set it to zero and x = 5. The second derivative is negative, so the area is a maximum there.",
          "The allowed domain belongs in every answer. A side length must be positive, so x lies between 0 and 10. A stationary point outside that range means nothing here. The two ends of the range are candidates as well, so compare them with the stationary value before you conclude. Differentiation finds turning points; it does not tell you whether a boundary wins.",
        ],
        keyTerms: ["optimisation", "constraint", "domain", "stationary value"],
        question: "A rectangle has perimeter 16 cm. If one side is x, what is the other side?",
        choices: [
          c("8 − x", true, "The perimeter gives 2x + 2y = 16, so x + y = 8 and y = 8 − x."),
          c("16 − x", false, "This forgets to halve the perimeter. 2x + 2y = 16 gives x + y = 8."),
          c("8 + x", false, "The sides must add to 8, so the other side is 8 − x, not 8 + x."),
          c("4 − x", false, "This divides 16 by 4 instead of 2. The other side is 8 − x."),
        ],
        why: "The perimeter gives 2x + 2y = 16, so x + y = 8 and y = 8 − x.",
        rule: "Use the constraint to write the target in one variable, differentiate, and check the stationary point against the valid domain and the ends.",
        formula: {
          notation: "P = 2x + 2y = 20 ⇒ y = 10 − x\nA = x(10 − x) = 10x − x²\ndA/dx = 10 − 2x = 0 ⇒ x = 5\nd²A/dx² = −2 < 0 ⇒ maximum\nA = 5 × 5 = 25 cm²",
          meaning: "The constraint removes one variable. Setting the derivative to zero finds the turning point, and the negative second derivative confirms a maximum.",
          example: "A rectangle has perimeter 24 cm, so y = 12 − x and A = 12x − x². Then dA/dx = 12 − 2x = 0 gives x = 6 and y = 6, with area 36 cm².",
        },
        quickGo: q("A rectangle has perimeter 12 cm. What is its maximum area?", [
          c("9 cm²", true, "The sides are x and 6 − x, so A = 6x − x² and dA/dx = 6 − 2x = 0 gives x = 3; area = 9 cm²."),
          c("12 cm²", false, "This confuses perimeter with area. The maximum is the square 3 cm by 3 cm, giving 9 cm²."),
          c("6 cm²", false, "This uses a 3 cm by 2 cm rectangle, which has perimeter 10 cm, not 12 cm."),
          c("36 cm²", false, "This is the maximum area for perimeter 24, not 12. For perimeter 12 the maximum is 9 cm²."),
        ]),
      },
    ],
    summary: [
      "Can you explain the derivative as the gradient of the tangent at a point and use the power rule?",
      "Can you differentiate a polynomial term by term, including constants and constant multipliers?",
      "Can you find a stationary point and classify it with the second derivative or a sign change?",
      "Can you use a constraint to optimise a quantity and check the answer against the valid domain?",
    ],
  },

  "calculus-int": {
    hook:
      "A speedometer shows how fast a car goes at each moment. How can you work out the distance travelled from that speed alone? Adding up many thin strips of speed times time gives the distance, and integration is the rule for that sum.",
    why:
      "Integration is often taught as a rule: add one to the power, then divide. The rule works, but it hides the meaning. The meaning is accumulation: multiply a rate by a tiny interval and add the amounts. The constant of integration appears because many functions share one derivative.",
    sections: [
      {
        heading: "Integration reverses the power rule",
        paragraphs: [
          "Differentiation reduces the power of x by one and multiplies by the old power. Integration runs that process backwards: raise the power by one, then divide by the new power. So the integral of xⁿ is xⁿ⁺¹ over n + 1, as long as n is not −1. Check it by differentiating the answer: you get the original expression back. A constant factor stays outside the integral, and a sum is dealt with one term at a time.",
          "The answer is called an antiderivative, or an indefinite integral. Look at 6x²: raising the power gives x³, and dividing by 3 gives x³ over 3 times 6, which is 2x³. Differentiate 2x³ to get 6x². The reverse is not unique: x², x² + 3 and x² − 100 all differentiate to 2x. A constant disappears under differentiation, so its value cannot be recovered. The indefinite integral therefore carries + C, which marks a whole family of curves that are vertical shifts of one another.",
        ],
        keyTerms: ["integration", "antiderivative", "indefinite integral", "constant factor"],
        question: "What is the derivative of x³?",
        choices: [
          c("3x²", true, "The power rule multiplies by 3 and lowers the power by one, giving 3x²."),
          c("x²", false, "This lowers the power but forgets to multiply by the old power 3."),
          c("3x³", false, "This multiplies by 3 but does not lower the power of x by one."),
          c("x³/3", false, "This integrates x² instead of differentiating x³."),
        ],
        why: "The power rule multiplies by 3 and lowers the power by one, giving 3x².",
        rule: "Integration reverses differentiation: raise the power by one, divide by the new power, and add C for an indefinite integral.",
        formula: {
          notation: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C, for n ≠ −1\n∫ 6x² dx = 2x³ + C\ncheck: d/dx (2x³) = 6x²\n∫ (3x² + 2x) dx = x³ + x² + C",
          meaning: "Raise the power, divide by the new power, and add the constant C. Differentiating the result checks the answer.",
          example: "∫ 4x³ dx = x⁴ + C, because the derivative of x⁴ is 4x³. A constant factor such as 4 stays in front of the integral.",
        },
        quickGo: q("Find ∫ 10x⁴ dx.", [
          c("2x⁵ + C", true, "Raise the power to 5 and divide by 5: 10x⁵/5 = 2x⁵, then add C."),
          c("10x⁵ + C", false, "This raises the power but forgets to divide by the new power 5."),
          c("40x³ + C", false, "This differentiates instead of integrating, multiplying by 4 and lowering the power."),
          c("2x⁴ + C", false, "This divides by 5 but does not raise the power from 4 to 5."),
        ]),
      },
      {
        heading: "A definite integral is a difference of boundary values",
        paragraphs: [
          "To evaluate a definite integral, find any antiderivative F, work out F at the upper limit and F at the lower limit, then subtract the second from the first. The notation with a and b at the ends is an instruction to subtract, not a multiplication. The result is a number, not a function. Multiply the units of the integrand by the units of x to get the units of the answer: velocity in metres per second over seconds gives metres.",
          "Try the integral of 2x from 1 to 3. An antiderivative is x². At x = 3 that is 9, and at x = 1 it is 1, so the difference is 8. Try x² from 0 to 2: its antiderivative is x³ over 3. At 2 that is 8/3, about 2.667, and at 0 it is 0, so the integral is about 2.667.",
          "The fundamental theorem explains why area and antiderivatives agree. Let A(x) be the accumulated area from a to x. Increase x by a tiny amount h; that adds a thin strip of height about f(x) and width h, so A changes by roughly f(x) times h. Divide by h and let h shrink to zero: the gradient of A becomes f(x). The accumulation function is therefore an antiderivative of the height, and the area from a to b is F(b) − F(a).",
        ],
        keyTerms: ["definite integral", "upper limit", "lower limit", "fundamental theorem"],
        question: "What is the antiderivative of 2x?",
        choices: [
          c("x² + C", true, "Raise the power to 2 and divide by 2: 2x²/2 = x², then add C."),
          c("2 + C", false, "This differentiates 2x to 2 instead of integrating it."),
          c("x²/2 + C", false, "This divides by 2 twice. 2x²/2 simplifies to x², not x²/2."),
          c("2x² + C", false, "This raises the power but forgets to divide by the new power 2."),
        ],
        why: "Raise the power to 2 and divide by 2: 2x²/2 = x², then add C.",
        rule: "A definite integral is F(b) − F(a): evaluate an antiderivative at both limits and subtract.",
        formula: {
          notation: "∫ₐᵇ f(x) dx = [F(x)]ₐᵇ = F(b) − F(a)\n∫₁³ 2x dx = [x²]₁³ = 9 − 1 = 8\n∫₀² x² dx = [x³/3]₀² = 8/3 − 0 = 8/3\n∫₁³ 3x² dx = [x³]₁³ = 27 − 1 = 26",
          meaning: "Find any antiderivative, substitute the upper limit and the lower limit, and subtract. The constant C cancels, so a definite integral is a single number.",
          example: "For velocity v = 3t² metres per second, displacement from t = 0 to t = 4 is ∫₀⁴ 3t² dt = [t³]₀⁴ = 64 − 0 = 64 metres.",
        },
        quickGo: q("Evaluate ∫₀² 4x³ dx.", [
          c("16", true, "∫ 4x³ dx = x⁴, so [x⁴]₀² = 16 − 0 = 16."),
          c("8", false, "This halves 16. The antiderivative is x⁴, and 2⁴ = 16."),
          c("32", false, "This multiplies 16 by 2. The antiderivative is x⁴, so the value is 16."),
          c("64", false, "This uses 4 × 2⁴ = 64 and forgets to divide by the new power 4."),
        ]),
      },
      {
        heading: "Signed area and context need interpretation",
        paragraphs: [
          "A definite integral counts area below the x-axis as negative. That habit suits displacement, because moving back cancels moving forward, but it does not equal total distance travelled. For distance, split the interval where the curve crosses the axis, integrate each piece, then make every piece positive and add them. Take the integral of 2x from −2 to 2: by symmetry the two signed areas cancel and the result is 0. The total area is not 0; it is 4 plus 4, which is 8.",
          "In modelling, the constant and the limits answer different questions. An initial condition selects one curve from the family: if a tank holds 500 litres at time zero, substituting that pair fixes C. A definite integral instead answers a question about one stretch of time, so adding + C to a definite answer shows the roles are mixed up.",
          "The trapezium rule offers a numerical check when the function is awkward. It slices the area into strips and treats each as a trapezium. With two strips, take the average of the end heights, add the middle height, then multiply by the strip width. More strips give a closer estimate, because the curve is closer to a straight line on each narrow strip.",
        ],
        keyTerms: ["signed area", "displacement", "initial condition", "trapezium rule"],
        question: "What is ∫₋₁¹ 2x dx?",
        choices: [
          c("0", true, "An antiderivative is x², so [x²]₋₁¹ = 1 − 1 = 0; the signed areas cancel."),
          c("2", false, "This is the total area, not the signed integral. The two signed areas cancel to 0."),
          c("1", false, "This is the area on one side only. The two sides cancel to 0."),
          c("4", false, "This doubles the total area. The signed integral is 1 − 1 = 0."),
        ],
        why: "An antiderivative is x², so [x²]₋₁¹ = 1 − 1 = 0; the signed areas cancel.",
        rule: "A definite integral gives signed area; split at axis crossings and make each piece positive for total distance.",
        formula: {
          notation: "∫₋₂² 2x dx = [x²]₋₂² = 4 − 4 = 0\narea = ∫₋₂⁰ (−2x) dx + ∫₀² 2x dx = 4 + 4 = 8\ntrapezium rule, two strips: width × (½y₀ + y₁ + ½y₂)",
          meaning: "Signed area cancels above and below the axis. Total area makes each region positive. The trapezium rule estimates area by averaging each strip's end heights.",
          example: "For v = 3t² from t = 0 to 4, the integral is 64 m. If a tank starts with 500 litres, an initial condition fixes C; a definite integral over a time interval does not need C.",
        },
        quickGo: q("A velocity graph lies below the time axis from t = 0 to 2 and above it from t = 2 to 5. What does ∫₀⁵ v dt give?", [
          c("Displacement", true, "A definite integral of velocity gives signed displacement; total distance needs each region made positive."),
          c("Total distance", false, "Total distance makes both regions positive. The signed integral cancels the negative part."),
          c("Acceleration", false, "Acceleration is the gradient of a velocity-time graph, not its integral."),
          c("Average speed", false, "Average speed is total distance divided by time, not the signed integral."),
        ]),
      },
    ],
    summary: [
      "Can you reverse the power rule to find an indefinite integral and check it by differentiating?",
      "Can you explain why an indefinite integral needs + C while a definite integral is a single number?",
      "Can you evaluate a definite integral by subtracting the antiderivative at the limits?",
      "Can you interpret signed area, total distance and the trapezium rule in context?",
    ],
  },

  kinematics: {
    hook:
      "A train speeds up from 10 m/s to 26 m/s in 4 seconds. How far does it travel? The average speed is 18 m/s, so in 4 seconds it covers 72 m. Which graph shows why that works?",
    why:
      "The constant-acceleration equations are often memorised as letters with no link to a graph. The graph explains the formulas and their limits: gradient is acceleration and area is displacement. This lesson picks the equation from the information given, then checks the answer against the graph and the signs.",
    sections: [
      {
        heading: "Five quantities, four equations",
        paragraphs: [
          "Five quantities describe motion with a steady acceleration: displacement s, starting velocity u, final velocity v, acceleration a and time t. Each equation in the list leaves one of the five out. v = u + at has no s; s = ut + ½at² has no v; v² = u² + 2as has no t; and s = ½(u + v)t has no a.",
          "Choosing an equation starts with a list. Write the three values the question gives, mark the value it asks for, then pick the equation that does not use the fourth detail. That single rule removes most wrong choices. Reading a formula from memory can add a quantity that never appeared; the letters you were given decide the equation.",
          "These equations assume a constant acceleration along a straight line, and that the motion starts at the moment you time from. When a car speeds up, cruises and then brakes, no single value of a fits. Cut the trip into stages and treat each stage alone, or read the story off a velocity-time graph. Set a positive direction before any numbers go in.",
        ],
        keyTerms: ["displacement", "acceleration", "constant acceleration", "velocity-time graph"],
        question: "A car starts at 5 m/s and accelerates at 2 m/s² for 3 s. What is its final velocity?",
        choices: [
          c("11 m/s", true, "v = u + at = 5 + 2 × 3 = 11 m/s."),
          c("6 m/s", false, "This uses at = 2 × 3 = 6 and forgets to add the starting velocity 5 m/s."),
          c("10 m/s", false, "This multiplies 5 by 2. The rule is v = u + at = 5 + 6 = 11 m/s."),
          c("16 m/s", false, "This adds 10 and 6. The acceleration term is 2 × 3 = 6, so v = 5 + 6 = 11 m/s."),
        ],
        why: "v = u + at = 5 + 2 × 3 = 11 m/s.",
        rule: "List u, v, a, s and t, then choose the constant-acceleration equation that omits the quantity you neither know nor need.",
        formula: {
          notation: "v = u + at\ns = ut + ½at²\nv² = u² + 2as\ns = ½(u + v)t\nfor u = 10, a = 4, t = 4: v = 26 m/s, s = 72 m",
          meaning: "Each equation links four of the five quantities. The missing letter tells you which equation to choose.",
          example: "A cyclist starts at 10 m/s and accelerates at 4 m/s² for 4 s. v = 10 + 4 × 4 = 26 m/s and s = 10 × 4 + ½ × 4 × 16 = 40 + 32 = 72 m.",
        },
        quickGo: q("A ball starts from rest and accelerates at 3 m/s² for 4 s. How far does it travel?", [
          c("24 m", true, "u = 0, so s = ½at² = ½ × 3 × 16 = 24 m."),
          c("12 m", false, "This uses 3 × 4 = 12, which is the final velocity, not the distance."),
          c("48 m", false, "This uses at² = 3 × 16 = 48 and forgets the factor of ½."),
          c("7 m", false, "This adds 3 and 4 instead of using s = ½at²."),
        ]),
      },
      {
        heading: "The velocity-time graph is the model",
        paragraphs: [
          "On a velocity-time graph the gradient gives the acceleration. Gradient means rise over run, so metres per second over seconds. A flat stretch means no acceleration; a rising line means positive acceleration and a falling line negative acceleration. The space between the line and the time axis gives the displacement.",
          "A trapezium under a straight line has parallel sides u and v and height t. Its area is ½(u + v)t, which is one of the four equations. Substitute v = u + at into that area and out drops s = ut + ½at². Square the first equation and tidy the algebra to get v² = u² + 2as. So the graph is not a rival method; it is the source of the algebra and a check on it. A negative area below the axis counts as negative displacement.",
        ],
        keyTerms: ["gradient", "trapezium", "displacement", "velocity-time graph"],
        question: "On a velocity-time graph, what does the area under the line represent?",
        choices: [
          c("Displacement", true, "Velocity in m/s times time in s gives metres, so the area is displacement."),
          c("Acceleration", false, "Acceleration is the gradient of the line, not the area under it."),
          c("Speed", false, "Speed is read from the height of the line, not from the area."),
          c("Time", false, "Time is read along the horizontal axis, not from the area."),
        ],
        why: "Velocity in m/s times time in s gives metres, so the area is displacement.",
        rule: "On a velocity-time graph, the gradient is acceleration and the area under the line is displacement.",
        formula: {
          notation: "gradient = Δv/Δt = acceleration\narea = ½(u + v)t = displacement\narea = ½(10 + 26) × 4 = 72 m\nv = u + at ⇒ s = ut + ½at²",
          meaning: "The gradient reads acceleration from the slope. The area between the line and the time axis reads displacement, with area below the axis negative.",
          example: "For u = 10 m/s, v = 26 m/s and t = 4 s, the trapezium area is ½(10 + 26) × 4 = 72 m, matching s = ut + ½at².",
        },
        quickGo: q("A velocity-time graph is a horizontal line at 6 m/s for 5 s. What is the displacement?", [
          c("30 m", true, "The area is a rectangle: 6 × 5 = 30 m."),
          c("11 m", false, "This adds 6 and 5. The area is the product 6 × 5 = 30 m."),
          c("6 m", false, "This ignores the 5 seconds. The rectangle area is 6 × 5 = 30 m."),
          c("1.2 m", false, "This divides 6 by 5. The area is the product 6 × 5 = 30 m."),
        ]),
      },
      {
        heading: "Signs and stopping distances",
        paragraphs: [
          "Braking is ordinary motion with a deceleration: the acceleration points backwards. Choose the direction of travel as positive, then write the acceleration as a negative number. A car slows from 20 m/s at 5 m/s². Its stopping time is 4 s and its stopping distance is 40 m. Take the same car at 30 m/s and the distance is 90 m. Doubling a speed can quadruple the distance, because v² is in the formula.",
          "Units catch other mistakes. Velocity is metres per second, acceleration metres per second squared, and time seconds. Then ut is a distance and so is ½at². Suppose an answer arrives in metres per second when the question wanted metres; then the wrong equation was used. Check the size too: a bicycle braking gently needs a few metres, not a few hundred.",
          "One check ties everything together. List u, v, a, s and t with their signs under one sign convention, pick the equation that skips the unused letter, and work it out. Then look at the velocity-time graph in your head: does the area look like the distance, and does the gradient look like the acceleration? If the two agree, the answer is ready.",
        ],
        keyTerms: ["braking", "deceleration", "sign convention", "stopping distance"],
        question: "A car at 20 m/s brakes at 5 m/s². How long does it take to stop?",
        choices: [
          c("4 s", true, "v = u + at gives 0 = 20 − 5t, so t = 4 s."),
          c("5 s", false, "This divides 20 by 4 instead of 5. 0 = 20 − 5t gives t = 4 s."),
          c("100 s", false, "This multiplies 20 by 5. The time is 20 ÷ 5 = 4 s."),
          c("2 s", false, "This divides 20 by 10. The deceleration is 5 m/s², so t = 20 ÷ 5 = 4 s."),
        ],
        why: "v = u + at gives 0 = 20 − 5t, so t = 4 s.",
        rule: "Choose a positive direction, give velocity and acceleration consistent signs, and check units and size against the graph.",
        formula: {
          notation: "u = 20 m/s, v = 0, a = −5 m/s²\nv = u + at ⇒ 0 = 20 − 5t ⇒ t = 4 s\nv² = u² + 2as ⇒ 0 = 400 + 2(−5)s ⇒ s = 40 m\nat 30 m/s: s = 900/10 = 90 m",
          meaning: "With forward positive, braking acceleration is negative. The squared-speed equation gives stopping distance without needing time.",
          example: "A car at 30 m/s braking at 5 m/s² stops in 90 m, because 0 = 900 − 10s. Doubling speed from 20 to 40 m/s would raise the distance from 40 m to 160 m.",
        },
        quickGo: q("A car brakes from 12 m/s to rest at 3 m/s². What is its stopping distance?", [
          c("24 m", true, "v² = u² + 2as gives 0 = 144 − 6s, so s = 24 m."),
          c("12 m", false, "This uses the initial speed 12 m/s as the distance. The distance is 144 ÷ 6 = 24 m."),
          c("48 m", false, "This forgets the 2 in 2as: 144 ÷ 3 = 48. The correct distance is 144 ÷ 6 = 24 m."),
          c("4 m", false, "This divides 12 by 3, which gives the stopping time, not the distance."),
        ]),
      },
    ],
    summary: [
      "Can you list the five motion quantities and choose the equation that omits the unused one?",
      "Can you read acceleration as the gradient and displacement as the area on a velocity-time graph?",
      "Can you set a positive direction and give velocity and acceleration consistent signs?",
      "Can you split a journey when acceleration changes and check units and size?",
    ],
  },

  proof: {
    hook:
      "Someone says every odd square is one more than a multiple of eight. Checking 3, 5 and 7 works, but does that prove it for every odd number? What kind of argument covers every case at once?",
    why:
      "Proof is where mathematics stops being a set of calculations and becomes an argument. This lesson separates three methods: direct algebra for all integers, exhaustion for a finite list, and a counterexample for a false claim. Notation is part of the reasoning: an odd number is 2n + 1, not an odd-looking number.",
    sections: [
      {
        heading: "Algebra turns a pattern into a general statement",
        paragraphs: [
          "An even integer has the form 2n, and an odd integer has the form 2n + 1, where n is any integer. That form covers every odd number, not a chosen few. Two odd numbers can be written 2m + 1 and 2n + 1. Two consecutive integers are n and n + 1, and consecutive odd integers are 2n + 1 and 2n + 3. Once the letters are in place, the working covers all cases at once.",
          "A direct proof begins from definitions such as these, and each step follows by valid algebra. The last line must show the structure the claim names. A sum is even when it is written as 2 times an integer, and a product is divisible by 3 when it ends as 3 times an integer. Ending with a phrase like it looks even is not enough; the required form has to be visible on the page.",
        ],
        keyTerms: ["even integer", "odd integer", "consecutive integers", "direct proof"],
        question: "How can you write any odd integer algebraically?",
        choices: [
          c("2n + 1", true, "An odd integer is one more than an even integer, and every even integer is 2n."),
          c("2n", false, "This form is even, because it is a multiple of 2."),
          c("n² + 1", false, "This is not always odd: for n = 1 it gives 2, which is even."),
          c("n + 1", false, "This is not always odd: for n = 1 it gives 2, which is even."),
        ],
        why: "An odd integer is one more than an even integer, and every even integer is 2n.",
        rule: "Represent even and odd integers as 2n and 2n + 1, then end a direct proof in the structure the claim names.",
        formula: {
          notation: "even: 2n; odd: 2n + 1\nconsecutive: n and n + 1\n(2m + 1) + (2n + 1) = 2(m + n + 1)\nn² + (n + 1)² = 2(n² + n) + 1",
          meaning: "The letters stand for any integers. Factoring out 2 proves a sum is even; leaving 2k + 1 proves it is odd.",
          example: "The sum of two odd integers is (2m + 1) + (2n + 1) = 2m + 2n + 2 = 2(m + n + 1), which is 2 times an integer, so it is even.",
        },
        quickGo: q("Prove that the sum of an even integer and an odd integer is odd. Which final form completes the proof?", [
          c("2(m + n) + 1", true, "2m + (2n + 1) = 2(m + n) + 1, which is one more than an even number."),
          c("2(m + n)", false, "This form is even, so it cannot prove the sum is odd."),
          c("2mn + 1", false, "This multiplies m and n instead of adding them; the sum is 2m + 2n + 1."),
          c("m + n + 1", false, "This omits the factor 2 that makes the even part explicit."),
        ]),
      },
      {
        heading: "One counterexample defeats a universal claim",
        paragraphs: [
          "A universal statement says that something holds for every case. One valid exception is enough to disprove it, and that exception is called a counterexample. The counterexample must satisfy the conditions of the statement. Testing n = 0 against a claim about positive integers proves nothing; testing an integer squarely where it belongs does prove something.",
          "A counterexample also has a limit. It proves the general claim is false, but it does not show the property fails for every value. The square of 2 is 4, which is even; that one case ends the claim that all squares are odd, while other squares such as 9 and 25 are still odd. So the careful conclusion is narrow: the claim is not true for all integers. The converse of a statement may also be false, and a proof of one direction says nothing about the other.",
        ],
        keyTerms: ["universal statement", "counterexample", "converse"],
        question: "Which value is a counterexample to the claim “every prime number is odd”?",
        choices: [
          c("2", true, "2 is prime and even, so it satisfies the conditions and breaks the claim."),
          c("3", false, "3 is prime and odd, so it supports the claim rather than breaking it."),
          c("4", false, "4 is not prime, so it does not satisfy the conditions of the claim."),
          c("9", false, "9 is not prime, so it does not satisfy the conditions of the claim."),
        ],
        why: "2 is prime and even, so it satisfies the conditions and breaks the claim.",
        rule: "One valid counterexample disproves a universal statement, but it does not prove the property fails for every value.",
        formula: {
          notation: "claim: n² is odd for every integer n\ncounterexample: n = 2, n² = 4, which is even\nconclusion: the claim is false\nnot proved: that every square is even",
          meaning: "A counterexample must meet the claim's conditions and break its conclusion. It disproves the universal claim only.",
          example: "The claim “every prime is odd” fails at 2, because 2 is prime and even. That does not show every prime is even; 3, 5 and 7 are odd.",
        },
        quickGo: q("A student checks n = 1, 2 and 3 and finds n² + n + 41 is prime. What can they conclude?", [
          c("Nothing about all integers", true, "Three examples cannot prove a universal claim; a proof or a counterexample is needed."),
          c("It is prime for every integer", false, "Examples show only those three values, not every integer."),
          c("It is composite for every integer", false, "No counterexample has been found, so this conclusion is also unsupported."),
          c("It is prime for n = 4 only", false, "n = 4 was not tested, and the claim was about all integers."),
        ]),
      },
      {
        heading: "Exhaustion is for a finite set of cases",
        paragraphs: [
          "Proof by exhaustion checks every case that could occur. It only works when the list of cases is finite. Modulo 4 gives four cases, namely remainders 0, 1, 2 and 3, and a square modulo 4 is never 3. Check each remainder and the claim is settled. The same idea works for the last digit of a square: a square can only end in 0, 1, 4, 5, 6 or 9, and those six endings cover every possible integer.",
          "Exhaustion fails when the set is infinite. Integers go on with no end, so no checklist reaches them; checking 1, 2 and 3 only proves those three cases. State why the case split covers every possibility. The last digit works because there are ten digits and no more, and a remainder list works because division by k has exactly k remainders. Write that reason beside the cases, and the argument is complete.",
        ],
        keyTerms: ["proof by exhaustion", "finite", "case split", "remainder"],
        question: "How many cases must be checked to prove a claim about remainders modulo 5?",
        choices: [
          c("5", true, "Division by 5 has exactly five possible remainders: 0, 1, 2, 3 and 4."),
          c("4", false, "This misses one remainder. Modulo 5 has five cases: 0, 1, 2, 3 and 4."),
          c("10", false, "This confuses remainders with decimal digits. Modulo 5 has five cases."),
          c("Infinitely many", false, "Modulo 5 has only five possible remainders, so the list is finite."),
        ],
        why: "Division by 5 has exactly five possible remainders: 0, 1, 2, 3 and 4.",
        rule: "Proof by exhaustion is valid only when the case list is finite and you state why it covers every possibility.",
        formula: {
          notation: "mod 4: remainders 0, 1, 2, 3\nn = 4k: n² ≡ 0\nn = 4k + 1: n² ≡ 1\nn = 4k + 2: n² ≡ 0\nn = 4k + 3: n² ≡ 1\nso a square is never 3 mod 4",
          meaning: "Every integer has one of the four remainders modulo 4. Checking all four cases proves the claim for every integer.",
          example: "Last digits of squares: 0² = 0, 1² = 1, 2² = 4, 3² = 9, 4² = 16, 5² = 25, 6² = 36, 7² = 49, 8² = 64, 9² = 81. The possible endings are 0, 1, 4, 5, 6 and 9.",
        },
        quickGo: q("A claim is made about all multiples of 7. Why can checking 7, 14 and 21 not prove it?", [
          c("There are infinitely many multiples", true, "The list of multiples of 7 is infinite, so checking three cases is only a sample."),
          c("7 is not a multiple", false, "7 is a multiple of 7, so this reason is false."),
          c("Three cases are too few for any proof", false, "A finite list of three cases can be exhausted; this list is infinite."),
          c("Multiples of 7 are all odd", false, "Multiples of 7 include even numbers such as 14, so this reason is false."),
        ]),
      },
    ],
    summary: [
      "Can you represent even and odd integers algebraically and build a direct proof?",
      "Can you end a proof in the required form, such as 2k for even or 2k + 1 for odd?",
      "Can you use a valid counterexample to disprove a universal claim and state the limit of that conclusion?",
      "Can you use exhaustion for a finite case list and explain why the list is complete?",
    ],
  },

  "matrices-intro": {
    hook:
      "A computer rotates an image by 90°, then reflects it. Applying the transformations in the other order gives a different picture. How can an array of numbers record that order?",
    why:
      "A matrix is often introduced as a grid of numbers to multiply by a rule. The rule is row-by-column because each output component is a dot product of a row with the input vector. Once that is clear, the determinant and inverse have geometric meanings: area scaling and undoing a transformation.",
    sections: [
      {
        heading: "Matrix multiplication composes transformations",
        paragraphs: [
          "A matrix is a rectangular array of numbers. Its order tells you how many rows and columns it has, and the numbers inside are called elements. A 2×3 matrix has two rows and three columns. Multiplying matrices needs the columns of one to match the rows of the other: a 2×3 times a 3×2 gives a 2×2 answer. The transpose swaps rows and columns, which reverses its order. Addition and subtraction work entry by entry, but only for matrices of the same order.",
          "Each entry of the product comes from one row and one column: multiply matching entries and add the results. Take the left matrix with rows (2, 1) and (0, 3), and the right matrix with rows (1, 4) and (2, 0). The product has rows (4, 8) and (6, 0). Check one entry: 2 × 1 + 1 × 2 = 4. Reversing the order gives rows (2, 13) and (4, 2) instead, so the product changes when the order changes. Matrix multiplication is associative, though, and the identity matrix has 1s along the main diagonal and 0s elsewhere.",
        ],
        keyTerms: ["matrix", "order", "transpose", "identity matrix", "associative"],
        question: "What is the order of the product of a 2×3 matrix and a 3×4 matrix?",
        choices: [
          c("2×4", true, "The inner dimensions 3 match, and the outer dimensions 2 and 4 give a 2×4 product."),
          c("3×3", false, "This uses the matching inner dimensions. The product takes the outer dimensions, 2×4."),
          c("4×2", false, "This reverses the outer dimensions. The product is 2×4, not 4×2."),
          c("2×3", false, "This copies the left matrix. The product of 2×3 and 3×4 is 2×4."),
        ],
        why: "The inner dimensions 3 match, and the outer dimensions 2 and 4 give a 2×4 product.",
        rule: "Multiply matrices row by column, matching inner dimensions; the product has the outer dimensions and order matters.",
        formula: {
          notation: "[[a, b], [c, d]] × [[e, f], [g, h]] = [[ae + bg, af + bh], [ce + dg, cf + dh]]\n[[2, 1], [0, 3]] × [[1, 4], [2, 0]] = [[4, 8], [6, 0]]\nreversed: [[2, 13], [4, 2]]",
          meaning: "Each output entry pairs a row of the left matrix with a column of the right matrix. Reversing the order usually changes the product.",
          example: "For A = [[1, 2], [3, 4]] and B = [[2, 0], [1, 1]], AB = [[4, 2], [10, 4]]: the top-left entry is 1 × 2 + 2 × 1 = 4.",
        },
        quickGo: q("What is the top-left entry of [[3, 1], [2, 0]] × [[2, 5], [4, 1]]?", [
          c("10", true, "Top-left = first row dot first column = 3 × 2 + 1 × 4 = 10."),
          c("6", false, "This uses only 3 × 2 and omits 1 × 4. The entry is 6 + 4 = 10."),
          c("16", false, "This pairs the first row with the second column: 3 × 5 + 1 × 1 = 16."),
          c("7", false, "This adds 3 and 4 instead of multiplying and adding the matching entries."),
        ]),
      },
      {
        heading: "The determinant measures area scaling",
        paragraphs: [
          "For a 2×2 matrix the determinant is quick to work out. With rows (a, b) and (c, d), it is ad − bc: subtract the two cross products in that order. Take the matrix with rows (2, 3) and (1, 4). Its determinant is 2 × 4 − 3 × 1 = 5. The size of the number is the area scale factor, so a unit square gains an area of five under this map. A determinant of 0.5 halves every area instead. The sum of the diagonal entries is called the trace.",
          "The sign of the determinant is the second piece of information. It says whether orientation has been kept or reversed. A negative determinant means a reflection has flipped the plane, so clockwise and anticlockwise swap over. A determinant of zero is a special alarm: the whole plane is squashed onto one line or one point, areas shrink to nothing, and two different inputs can land on the same output. No inverse can pull them apart again, which is why a zero determinant rules out an inverse. A matrix with zero determinant is called singular.",
          "Determinants behave nicely when maps are chained together: the determinant of a product equals the product of the determinants. One map doubles area and the next triples it, so together the pair scales area by six. A rotation has determinant 1, because area and orientation both survive. A reflection has determinant −1; area survives while orientation flips. A rotation after a reflection therefore has determinant −1.",
        ],
        keyTerms: ["determinant", "area scale factor", "trace", "singular", "orientation"],
        question: "What is the determinant of [[3, 2], [1, 4]]?",
        choices: [
          c("10", true, "det = 3 × 4 − 2 × 1 = 12 − 2 = 10."),
          c("14", false, "This adds the cross products. The determinant subtracts: 12 − 2 = 10."),
          c("5", false, "This halves 10. The determinant is 3 × 4 − 2 × 1 = 10."),
          c("−10", false, "The sign is wrong: 12 − 2 = 10, not −10."),
        ],
        why: "det = 3 × 4 − 2 × 1 = 12 − 2 = 10.",
        rule: "For a 2×2 matrix, det = ad − bc; its size scales area, its sign records orientation, and zero means no inverse.",
        formula: {
          notation: "det [[a, b], [c, d]] = ad − bc\ndet [[2, 3], [1, 4]] = 2 × 4 − 3 × 1 = 5\ndet(AB) = det A × det B\nrotation: det 1; reflection: det −1",
          meaning: "The determinant is the difference of the diagonal products. Its absolute value is the area scale factor, and its sign tells whether orientation is preserved.",
          example: "For [[2, 3], [1, 4]], det = 8 − 3 = 5, so areas are multiplied by 5 and orientation is preserved. A matrix with det 0 collapses area and is singular.",
        },
        quickGo: q("What does a determinant of −3 tell you about a transformation?", [
          c("Area scales by 3 and orientation flips", true, "The size 3 is the area scale factor, and the negative sign shows orientation is reversed."),
          c("Area scales by 3 and orientation is kept", false, "This ignores the negative sign. A negative determinant reverses orientation."),
          c("Area shrinks by 3", false, "The size 3 is a scale factor greater than 1, so area grows by 3, not shrinks."),
          c("The matrix has no inverse", false, "Only a zero determinant rules out an inverse; −3 is non-zero, so an inverse exists."),
        ]),
      },
      {
        heading: "Inverses undo a transformation",
        paragraphs: [
          "The inverse of a 2×2 matrix undoes its map. Swap the two diagonal entries and negate the other two, then divide every entry by the determinant. Multiply a matrix by its inverse and you get the identity matrix, which leaves every vector exactly as it started. So an inverse exists only when the determinant is not zero.",
          "The matrix with rows (2, 3) and (1, 4) has determinant 5. Swapping the diagonal entries gives (4, 2), and negating the off-diagonal entries gives (−3, −1). Dividing by 5 gives rows (4/5, −3/5) and (−1/5, 2/5).",
          "Inverse matrices solve simultaneous equations written as a matrix equation. If A times x equals b, then x equals A inverse times b, provided A is invertible. This is the same elimination method in compact form. The determinant condition is the matrix version of independent equations: when the determinant is zero, the two equations share a dependency, so the system has either no solution or infinitely many.",
        ],
        keyTerms: ["inverse", "identity matrix", "invertible", "simultaneous equations"],
        question: "What is the inverse of [[1, 0], [0, 1]]?",
        choices: [
          c("[[1, 0], [0, 1]]", true, "The identity matrix has determinant 1, and swapping and negating leaves it unchanged."),
          c("[[0, 1], [1, 0]]", false, "This swaps the two coordinates, which is not the inverse of the identity."),
          c("[[−1, 0], [0, −1]]", false, "This negates the identity. Multiplying by it gives the negative of each vector."),
          c("It has no inverse", false, "Its determinant is 1, which is not zero, so the inverse exists."),
        ],
        why: "The identity matrix has determinant 1, and swapping and negating leaves it unchanged.",
        rule: "A⁻¹ = (1/(ad − bc))[[d, −b], [−c, a]], and it exists only when ad − bc ≠ 0.",
        formula: {
          notation: "A = [[a, b], [c, d]]\nA⁻¹ = (1/(ad − bc)) [[d, −b], [−c, a]]\nA = [[2, 3], [1, 4]], det = 5\nA⁻¹ = (1/5)[[4, −3], [−1, 2]] = [[4/5, −3/5], [−1/5, 2/5]]\nA A⁻¹ = I",
          meaning: "Swap the diagonal entries, negate the off-diagonal entries, and divide by the determinant. The product with the original matrix is the identity.",
          example: "Check the top-left entry of A A⁻¹: 2(4/5) + 3(−1/5) = 8/5 − 3/5 = 1. The top-right is 2(−3/5) + 3(2/5) = 0, as the identity requires.",
        },
        quickGo: q("For A = [[4, 1], [2, 3]], what is the top-left entry of A⁻¹?", [
          c("3/10", true, "det = 10, and the top-left entry of A⁻¹ is d/det = 3/10."),
          c("4/10", false, "This uses a instead of d. The top-left entry of A⁻¹ is d/det = 3/10."),
          c("−1/10", false, "This is the top-right entry, −b/det. The top-left entry is 3/10."),
          c("10/3", false, "This is the reciprocal of the correct entry. The top-left entry is 3/10."),
        ]),
      },
    ],
    summary: [
      "Can you multiply matrices row by column and explain why order matters?",
      "Can you compute a 2×2 determinant and read its area scale and orientation?",
      "Can you explain why a zero determinant means the matrix is singular and has no inverse?",
      "Can you find a 2×2 inverse and use it to undo a transformation?",
    ],
  },

  "sets-venn": {
    hook:
      "A survey asks 30 pupils about football and tennis. Eighteen play football, twelve play tennis and five play both. How many pupils play neither sport? Adding 18 and 12 counts the five who play both twice, so a Venn diagram is needed to see the overlap.",
    why:
      "Set notation is short, and the short form can hide the decision that matters: does a pupil sit in one set, the other, both, or neither? The addition rule is what happens when two lists overlap. This lesson fills the diagram from the overlap outward, then the arithmetic follows the regions.",
    sections: [
      {
        heading: "The four regions of a two-set diagram",
        paragraphs: [
          "Two sets drawn as circles split a whole group into four separate areas. One area holds the people in A alone, another holds the people in B alone, the middle area holds the people in both, and the last area outside the circles holds everyone in neither. The rectangle around the circles is the universal set. The union A ∪ B covers the first three areas together, the intersection A ∩ B is just the middle overlap, and the complement A′ is everything outside the A circle, including the outside area.",
          "Read each symbol before you fill anything in. Union joins two lists into one, so it means in either set or in both. Intersection keeps only the members that appear on both lists. Complement flips membership, so A′ means everything not in A, including the region outside both circles. A set lying inside another is a subset: if every member of A sits in B too, then the A circle sits wholly inside B.",
        ],
        keyTerms: ["universal set", "union", "intersection", "complement", "subset"],
        question: "In a Venn diagram, which region is A ∩ B?",
        choices: [
          c("The overlap of the two circles", true, "Intersection means members in both sets, which is the middle overlap."),
          c("Everything outside both circles", false, "This is the neither region, the complement of the union."),
          c("Both circles together", false, "This is the union A ∪ B, which includes the overlap and both exclusive parts."),
          c("Only the part of A outside B", false, "This is A only. The intersection is the part shared by both sets."),
        ],
        why: "Intersection means members in both sets, which is the middle overlap.",
        rule: "A two-set Venn diagram has four regions: only A, only B, both and neither.",
        formula: {
          notation: "A ∪ B = in A or B or both\nA ∩ B = in both\nA′ = everything outside A\nn(A ∪ B) = n(A) + n(B) − n(A ∩ B)",
          meaning: "Union covers both circles, intersection is the overlap, and complement is everything outside the named set. The addition rule subtracts the overlap once.",
          example: "For A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}, the shared elements are 4 and 5, so n(A ∪ B) = 5 + 4 − 2 = 7.",
        },
        quickGo: q("If A = {1, 2, 3} and B = {3, 4}, what is A ∩ B?", [
          c("{3}", true, "The only element in both sets is 3."),
          c("{1, 2, 3, 4}", false, "This is the union A ∪ B, which joins all the elements together."),
          c("{1, 2, 4}", false, "This leaves out the shared element 3. The intersection is {3}."),
          c("Empty set", false, "The sets share the element 3, so the intersection is not empty."),
        ]),
      },
      {
        heading: "Build from the overlap outward",
        paragraphs: [
          "Start with a survey of thirty pupils about two sports. Eighteen play football, twelve play tennis, and five play both. The five belongs in the middle, where the circles overlap. Next work outwards from that middle figure: subtract five from eighteen to get thirteen football-only, and subtract five from twelve to get seven tennis-only. The three inside areas total thirteen plus five plus seven, which is twenty-five. Thirty minus twenty-five leaves five pupils outside both circles.",
          "The addition rule says the union size is eighteen plus twelve minus five, which gives twenty-five and matches the diagram. The subtraction repairs a double count: each pupil in the middle sits in both lists, so adding both totals counts those five twice. Taking the overlap off once leaves every person counted exactly once. Write it as |A ∪ B| = 18 + 12 − 5 = 25.",
          "Sometimes the overlap is the missing piece. Suppose thirty pupils name tea or coffee, with eight naming neither. Fourteen like tea and eleven like coffee. The union is thirty minus eight, which is twenty-two. The overlap must make fourteen plus eleven drop to twenty-two, so the overlap is twenty-five minus twenty-two, which is three. The regions then read eleven tea only, eight coffee only, three both, and eight neither.",
        ],
        keyTerms: ["overlap", "double count", "addition rule", "regions"],
        question: "In a class of 20, 12 play football, 9 play tennis and 4 play both. How many play neither?",
        choices: [
          c("3", true, "The union is 12 + 9 − 4 = 17, so 20 − 17 = 3 play neither."),
          c("1", false, "This adds 12 and 9 and subtracts 20, ignoring the overlap. The union is 17, so 3 play neither."),
          c("4", false, "This is the overlap, not the neither region. The union is 17, so 3 play neither."),
          c("8", false, "This counts football only, not the neither region. The union is 17, so 3 play neither."),
        ],
        why: "The union is 12 + 9 − 4 = 17, so 20 − 17 = 3 play neither.",
        rule: "Fill the overlap first, subtract it from each set total, then subtract the union from the universal total.",
        formula: {
          notation: "football only = 18 − 5 = 13\ntennis only = 12 − 5 = 7\nboth = 5\nunion = 13 + 5 + 7 = 25\nneither = 30 − 25 = 5",
          meaning: "The overlap is counted in both set totals, so subtract it once to get the union. The neither region is the universal total minus the union.",
          example: "For 30 pupils with 14 liking tea, 11 liking coffee and 8 liking neither, the union is 22, so the overlap is 14 + 11 − 22 = 3.",
        },
        quickGo: q("In a survey of 40 pupils, 25 like maths, 20 like science and 10 like both. How many like at least one?", [
          c("35", true, "The union is 25 + 20 − 10 = 35."),
          c("45", false, "This adds 25 and 20 and counts the 10 who like both twice. The union is 35."),
          c("30", false, "This subtracts the overlap from the total 40 instead of using the union rule. The union is 35."),
          c("15", false, "This counts only one subject. At least one includes both, giving 35."),
        ]),
      },
      {
        heading: "“Either” and “only one” are different questions",
        paragraphs: [
          "Now read carefully what the question asks for. Plays either sport covers the union, both included. Plays only one sport means the union minus the overlap, which is twenty here: thirteen football-only plus seven tennis-only. Probability puts a region's count over the universal total. The chance a pupil plays both is five over thirty, which simplifies to one sixth. The chance a pupil plays either is twenty-five over thirty, which is five sixths, and the chance of neither is the complement, one sixth.",
          "The rule for adding probabilities assumes each pupil is equally likely to be chosen. Check that every probability sits between zero and one. The union's chance cannot be smaller than one set's chance; if it is, you probably added the overlap instead of subtracting it.",
        ],
        keyTerms: ["either", "only one", "probability", "equally likely"],
        question: "In the 30-pupil survey, how many play only one of football and tennis?",
        choices: [
          c("20", true, "Only one sport is 13 football-only plus 7 tennis-only, which is 20."),
          c("25", false, "This is the union, which includes the 5 who play both. Only one is 20."),
          c("5", false, "This is the number who play both, not only one. Only one is 13 + 7 = 20."),
          c("18", false, "This is the football total, which includes the 5 who play both. Only one is 20."),
        ],
        why: "Only one sport is 13 football-only plus 7 tennis-only, which is 20.",
        rule: "“Either” includes both sets; “only one” excludes the overlap, and probability is a region count over the universal total.",
        formula: {
          notation: "both = 5/30 = 1/6\neither = 25/30 = 5/6\nneither = 5/30 = 1/6\nonly one = 13 + 7 = 20\ncheck: neither + either = 1/6 + 5/6 = 1",
          meaning: "A probability is a region count divided by the universal total. “Either” uses the union, while “only one” uses the two exclusive regions.",
          example: "For the 30 pupils, the chance of playing both is 5/30 = 1/6. The chance of playing neither is also 5/30 = 1/6, and the chance of playing either is 25/30 = 5/6.",
        },
        quickGo: q("In a class of 40, 15 play piano, 12 play guitar and 5 play both. What is the probability a pupil plays only one instrument?", [
          c("17/40", true, "Piano only is 10 and guitar only is 7, so 17 of 40 play only one."),
          c("22/40", false, "This is the union, which includes the 5 who play both. Only one is 17/40."),
          c("5/40", false, "This is the probability of playing both, not only one. Only one is 17/40."),
          c("27/40", false, "This adds 15 and 12 and counts the 5 who play both twice. Only one is 17/40."),
        ]),
      },
    ],
    summary: [
      "Can you name the four regions of a two-set Venn diagram and the symbols for union, intersection and complement?",
      "Can you fill a Venn diagram from the overlap outward and check the totals?",
      "Can you use n(A ∪ B) = n(A) + n(B) − n(A ∩ B) to remove a double count?",
      "Can you tell “either” from “only one” and turn a region into a probability?",
    ],
  },

  "financial-maths": {
    hook:
      "Two accounts both advertise 4%. One pays simple interest and the other pays compound. After one year the balances match. Why is the compound account ahead after ten years?",
    why:
      "Financial maths is percentage change with time added. Three choices decide the answer: does the rate act on the original amount or the current balance, is the rate yearly or monthly, and are fees paid once or every period? This lesson computes both interest types and applies the same multipliers to depreciation.",
    sections: [
      {
        heading: "Simple interest uses the original amount every time",
        paragraphs: [
          "Simple interest pays a set percentage of the starting sum at every period. The starting sum has a name: the principal. Put £500 in an account at 4% simple interest. Each year pays 4% of £500, which is £20. After three years the interest totals £60, and the balance is £560. The rule multiplies principal, rate and number of years; interest is never added to the base, so the base never grows.",
          "That rule assumes the rate stays fixed for the whole term and that no money is paid in or taken out. Under those conditions the growth is linear: ten years at the same rate adds £200, and the balance is £700. Most bank accounts do not work this way. They add interest to the balance, and then pay interest on that larger figure.",
          "Read the wording of a question with care. Interest on the original sum means simple interest; interest on the current balance means compound interest. The two phrases look alike but give different totals. A short loan of one year hides the gap, because both methods agree after one period; the difference appears in the second year and widens after that.",
        ],
        keyTerms: ["simple interest", "principal", "linear", "compound interest"],
        question: "What is the simple interest on £200 at 5% per year for 3 years?",
        choices: [
          c("£30", true, "Simple interest is P × r × t = 200 × 0.05 × 3 = £30."),
          c("£10", false, "This is one year's interest. Three years gives 3 × £10 = £30."),
          c("£31.53", false, "This is compound interest, not simple interest. Simple interest is £30."),
          c("£230", false, "This is the total amount, including the £200 principal. The interest is £30."),
        ],
        why: "Simple interest is P × r × t = 200 × 0.05 × 3 = £30.",
        rule: "Simple interest is I = P × r × t, calculated on the original principal every period.",
        formula: {
          notation: "I = P × r × t\nA = P + I\nP = £500, r = 0.04, t = 3\nI = 500 × 0.04 × 3 = £60\nA = 500 + 60 = £560",
          meaning: "The rate is a decimal, and the time is in the same period as the rate. The principal stays fixed, so each year pays the same interest.",
          example: "For £500 at 4% simple interest for ten years, I = 500 × 0.04 × 10 = £200, so the balance is £700.",
        },
        quickGo: q("What is the simple interest on £800 at 3% per year for 4 years?", [
          c("£96", true, "I = 800 × 0.03 × 4 = £96."),
          c("£24", false, "This is one year's interest. Four years gives 4 × £24 = £96."),
          c("£100.41", false, "This is compound interest, not simple interest. Simple interest is £96."),
          c("£896", false, "This is the total amount, including the £800 principal. The interest is £96."),
        ]),
      },
      {
        heading: "Compound interest applies the rate to the current balance",
        paragraphs: [
          "Compound interest adds each payment to the balance before the next period, so the next percentage works on a bigger amount. Add 4% to £500 and you get £520 after one year. The second year pays 4% of £520, which is £20.80, and the third year pays 4% of £540.80, which is £21.63. The balance rounds to £562.43.",
          "The formula collects those steps into one line. Write the multiplier as 1 + r, where r is the decimal rate. After n periods the balance is P(1 + r)ⁿ. Put P = £500, r = 0.04 and n = 3: you get 500 × 1.04³, which is £562.43. The extra £2.43 over simple interest is interest paid on interest.",
          "The period must match the rate. A yearly rate of 4% paid monthly uses 4%/12 each month, and three years then gives 36 periods, not three. The effective annual rate puts both accounts on one footing: it is the single yearly percentage that gives the same year-end total. The formula assumes the rate never changes and interest is added on a fixed schedule. Round only at the end, because rounding each year's interest builds an error.",
        ],
        keyTerms: ["compound interest", "multiplier", "period", "effective annual rate"],
        question: "What is the multiplier for a 6% annual increase?",
        choices: [
          c("1.06", true, "A 6% increase keeps 100% and adds 6%, so the multiplier is 1 + 0.06 = 1.06."),
          c("0.06", false, "This is the rate as a decimal. The multiplier is 1 + 0.06 = 1.06."),
          c("1.6", false, "This places the decimal wrongly. A 6% increase gives 1.06, not 1.6."),
          c("0.94", false, "This is the multiplier for a 6% decrease, not an increase."),
        ],
        why: "A 6% increase keeps 100% and adds 6%, so the multiplier is 1 + 0.06 = 1.06.",
        rule: "Compound growth uses A = P(1 + r)ⁿ, with the rate and the number of periods in matching units.",
        formula: {
          notation: "A = P(1 + r)ⁿ\nP = £500, r = 0.04, n = 3\nA = 500 × 1.04³ = 500 × 1.124864 = £562.43\nsimple interest: £560; extra = £2.43",
          meaning: "Each period multiplies the current balance by 1 + r. The exponent counts periods, so the rate and the time must use the same period.",
          example: "For £500 at 4% compound for three years, 500 × 1.04³ = £562.43. The extra £2.43 over simple interest is interest on interest.",
        },
        quickGo: q("What is the value of £1,000 after 2 years at 5% compound interest per year?", [
          c("£1,102.50", true, "A = 1000 × 1.05² = 1000 × 1.1025 = £1,102.50."),
          c("£1,100", false, "This is simple interest: 1000 + 2 × 50 = £1,100. Compound interest gives £1,102.50."),
          c("£1,050", false, "This is the value after one year. Two years gives 1000 × 1.05² = £1,102.50."),
          c("£1,102", false, "This drops the 50p instead of keeping the full amount. The exact amount is £1,102.50."),
        ]),
      },
      {
        heading: "Depreciation and loans are the same structure",
        paragraphs: [
          "Depreciation is the same method with a multiplier below one. A car worth £12,000 loses 15% of its value each year, so each year it keeps 85% and the multiplier is 0.85. Three years of loss give 12000 × 0.85³, which is about £7,369.50. Do not take 15% of the original every year: that would give £6,600, which is too low. Later losses come from a smaller base.",
          "A discount or tax uses the same kind of multiplier, and profit and loss use the same percentage change on a cost price. A loan uses the same growth in reverse. Each payment covers the interest first, then cuts the principal. Early payments are mostly interest, because the balance is large; later payments reduce the principal faster.",
          "Two offers compare fairly only on total cost. Add every fee, use the same term, and state when repayment happens. That total, worked over the same period, is the honest comparison.",
        ],
        keyTerms: ["depreciation", "multiplier", "principal", "total cost"],
        question: "What is the multiplier for a 20% annual decrease?",
        choices: [
          c("0.8", true, "Keeping 80% of the value means multiplying by 0.8 each year."),
          c("0.2", false, "This is the fraction lost. The fraction kept is 1 − 0.2 = 0.8."),
          c("1.2", false, "This is the multiplier for a 20% increase, not a decrease."),
          c("0.98", false, "This places the decimal wrongly. A 20% decrease leaves 80%, so the multiplier is 0.8."),
        ],
        why: "Keeping 80% of the value means multiplying by 0.8 each year.",
        rule: "Depreciation multiplies by 1 − r each period; compare loans by total cost over the same term.",
        formula: {
          notation: "V = P(1 − r)ᵗ\nP = £12,000, r = 0.15, t = 3\nV = 12000 × 0.85³ = £7,369.50\nstraight 15% of original: 12000 − 3 × 1800 = £6,600",
          meaning: "A 15% loss leaves 85% each year, so the multiplier is 0.85. The loss shrinks as the value falls, unlike subtracting 15% of the original.",
          example: "After one year the car is worth £10,200; after two years £8,670; after three years about £7,369.50. The first year loses £1,800 and the second only £1,530.",
        },
        quickGo: q("A laptop worth £800 loses 10% of its value each year. What is it worth after 2 years?", [
          c("£648", true, "V = 800 × 0.9² = 800 × 0.81 = £648."),
          c("£640", false, "This subtracts 20% of the original £800. Depreciation acts on the current value, giving £648."),
          c("£720", false, "This is the value after one year. Two years gives 800 × 0.9² = £648."),
          c("£650", false, "This rounds £648 to the nearest £10. The exact value is £648."),
        ]),
      },
    ],
    summary: [
      "Can you calculate simple interest from the original principal and explain why it grows linearly?",
      "Can you use A = P(1 + r)ⁿ for compound interest and match the rate to the period?",
      "Can you apply the same multiplier structure to depreciation with a factor below one?",
      "Can you compare financial offers fairly by total cost over the same term?",
    ],
  },

  bounds: {
    hook:
      "A table is measured as 120 cm to the nearest centimetre. Its true length is not exactly 120 cm; it could be 119.6 cm or 120.3 cm. If the width is rounded too, what range of areas is possible?",
    why:
      "Bounds are the arithmetic of uncertainty. A rounded measurement stands for an interval, and a calculation combines intervals. The rules are not arbitrary: a maximum product uses both upper bounds, because both factors can be largest, while a minimum difference uses the lower first value and the upper second.",
    sections: [
      {
        heading: "A rounded value represents an interval",
        paragraphs: [
          "Rounding to the nearest whole number puts the true value within 0.5 of the report. So 12 stands for the interval 11.5 ≤ x < 12.5. The lower bound is included and the upper bound is not, because a value of exactly 12.5 would round up to 13, not down to 12. The half-step comes from the rounding place, not from the digits written down.",
          "One decimal place uses a half-step of 0.05, so 7.4 stands for 7.35 ≤ x < 7.45. Two decimal places use 0.005. That rule assumes the rounding was done in the usual way, to the nearest value. Write the interval first, and the rest of the lesson becomes a question about ranges.",
          "Some questions round to significant figures instead of decimal places. A value reported as 47 to two significant figures has its own interval: it stands for 46.5 ≤ x < 47.5, because the step between neighbouring reports is one and the half-step is 0.5. The inequality signs matter as much as the numbers: the lower bound is included and the upper bound is left out. Writing ≤ at the top would make 47.5 round to two different reports at once.",
        ],
        keyTerms: ["interval", "lower bound", "upper bound", "significant figures"],
        question: "What is the error interval for 8 rounded to the nearest whole number?",
        choices: [
          c("7.5 ≤ x < 8.5", true, "The half-step is 0.5, and 8.5 would round up to 9, so the upper bound is excluded."),
          c("7.6 ≤ x < 8.4", false, "This interval is too narrow. The half-step for whole numbers is 0.5, giving 7.5 to 8.5."),
          c("7.5 ≤ x ≤ 8.5", false, "This includes 8.5, but 8.5 rounds up to 9, so the upper bound must be excluded."),
          c("7 ≤ x < 9", false, "This interval is too wide. The half-step is 0.5, not 1."),
        ],
        why: "The half-step is 0.5, and 8.5 would round up to 9, so the upper bound is excluded.",
        rule: "A rounded value stands for an interval of half a unit of the last reported place on each side, with the upper bound excluded.",
        formula: {
          notation: "12 to nearest whole: 11.5 ≤ x < 12.5\n7.4 to 1 d.p.: 7.35 ≤ x < 7.45\n47 to 2 s.f.: 46.5 ≤ x < 47.5\nhalf-step = ½ × place value",
          meaning: "The true value lies within half a step of the reported value. The lower bound is included and the upper bound is excluded.",
          example: "For 3.6 to one decimal place, the half-step is 0.05, so 3.55 ≤ x < 3.65. A value of 3.65 would round up to 3.7.",
        },
        quickGo: q("What is the error interval for 20 rounded to the nearest ten?", [
          c("15 ≤ x < 25", true, "The rounding place is ten, so the half-step is 5; 25 rounds up to 30, so it is excluded."),
          c("19.5 ≤ x < 20.5", false, "This is the interval for rounding to the nearest whole number, not the nearest ten."),
          c("15 ≤ x ≤ 25", false, "This includes 25, but 25 rounds up to 30, so the upper bound must be excluded."),
          c("10 ≤ x < 30", false, "This interval is too wide. The half-step for the nearest ten is 5, not 10."),
        ]),
      },
      {
        heading: "Combine bounds according to the operation",
        paragraphs: [
          "For a sum, the largest possible total uses both upper bounds, and the smallest uses both lower bounds. For a difference, the largest answer takes the upper first value and the lower second, while the smallest reverses that pair. Subtraction is where the wrong pair is easiest to choose, because its direction matters.",
          "Try 9 and 4, each rounded to the nearest whole number. The sum lies between 8.5 + 3.5 = 12 and 9.5 + 4.5 = 14. The difference lies between 8.5 − 4.5 = 4 and 9.5 − 3.5 = 6. Notice that the second pairing gives a smaller answer than the first.",
          "For a product of positive amounts, the maximum uses both upper bounds and the minimum uses both lower bounds. For a quotient, the maximum divides the upper numerator by the lower denominator, and the minimum divides the lower numerator by the upper denominator. Test it on a rectangle: a table top measures 5 cm by 4 cm to the nearest centimetre. The smallest area is 4.5 × 3.5 = 15.75 square centimetres, and the largest is 5.5 × 4.5 = 24.75 square centimetres. The reported 20 square centimetres sits between them.",
        ],
        keyTerms: ["upper bounds", "lower bounds", "difference", "quotient"],
        question: "If a is between 6 and 7 and b is between 2 and 3, what is the largest possible value of a − b?",
        choices: [
          c("5", true, "To make a difference large, use the largest a and the smallest b: 7 − 2 = 5."),
          c("4", false, "This uses 6 − 2 = 4. The largest difference uses the largest a, 7, giving 7 − 2 = 5."),
          c("1", false, "This subtracts 6 from 7. The difference a − b uses one value from each interval, giving at most 5."),
          c("9", false, "This adds 7 and 2 instead of subtracting. The largest difference is 7 − 2 = 5."),
        ],
        why: "To make a difference large, use the largest a and the smallest b: 7 − 2 = 5.",
        rule: "For a difference, max(a − b) = a_upper − b_lower and min(a − b) = a_lower − b_upper.",
        formula: {
          notation: "max(a + b) = a_upper + b_upper\nmin(a + b) = a_lower + b_lower\nmax(a − b) = a_upper − b_lower\nmin(a − b) = a_lower − b_upper\nmax(ab) = a_upper × b_upper\nmin(ab) = a_lower × b_lower",
          meaning: "Choose the bounds that push the result to the end you want. Addition pushes both the same way, while subtraction turns the second value around.",
          example: "For a between 7 and 8 and b between 2 and 3, a − b ranges from 7 − 3 = 4 to 8 − 2 = 6. For a 5 cm by 4 cm rectangle to the nearest centimetre, the area ranges from 4.5 × 3.5 = 15.75 to 5.5 × 4.5 = 24.75 cm².",
        },
        quickGo: q("A rectangle measures 8 cm by 3 cm to the nearest centimetre. What is its minimum possible area?", [
          c("18.75 cm²", true, "Minimum area = 7.5 × 2.5 = 18.75 cm²."),
          c("24 cm²", false, "This is the reported area 8 × 3. The minimum uses the lower bounds, giving 18.75 cm²."),
          c("29.75 cm²", false, "This is the maximum area 8.5 × 3.5. The minimum uses the lower bounds, giving 18.75 cm²."),
          c("21 cm²", false, "This uses 7 × 3, mixing a lower bound with the reported value. The minimum is 7.5 × 2.5 = 18.75 cm²."),
        ]),
      },
      {
        heading: "Report the interval, not a false precision",
        paragraphs: [
          "A result cannot be sharper than the measurements behind it. The two sides are known only to the nearest centimetre, so quoting an area to five decimal places is false precision. The honest report gives the central value together with its bounds, or states the error interval beside a rounded number. That habit stops a learner treating a rounded figure as exact.",
          "Bounds show when a claim is unsafe. A part may need a length of at least 50 mm. Measure it as 50 mm to the nearest millimetre: that reading has a lower bound of 49.5 mm. That lower bound sits below the threshold, so the measurement does not prove a fit. The central value looked fine, but the bound tells the truth. That is why tolerances appear on an engineering drawing. Choose the bound that matters for the decision, not the number that looks neat.",
        ],
        keyTerms: ["false precision", "error interval", "tolerance", "threshold"],
        question: "A length is 40 mm to the nearest millimetre. What is its lower bound?",
        choices: [
          c("39.5 mm", true, "The half-step for the nearest millimetre is 0.5 mm, so the lower bound is 40 − 0.5 = 39.5 mm."),
          c("39 mm", false, "This subtracts 1 mm. The half-step is 0.5 mm, so the lower bound is 39.5 mm."),
          c("40.5 mm", false, "This is the upper bound, not the lower bound. The lower bound is 39.5 mm."),
          c("35 mm", false, "This is the lower bound if the value were rounded to the nearest ten, not the nearest millimetre."),
        ],
        why: "The half-step for the nearest millimetre is 0.5 mm, so the lower bound is 40 − 0.5 = 39.5 mm.",
        rule: "Report a calculated result with its error interval, and use the bound that matters for the decision.",
        formula: {
          notation: "measured 50 mm to nearest mm: 49.5 ≤ x < 50.5\nthreshold: at least 50 mm\nlower bound 49.5 < 50, so fit is not proved\nreport: 20 cm² with interval 15.75 to 24.75 cm²",
          meaning: "A rounded result carries an interval. A claim is only safe if the relevant bound still meets the requirement.",
          example: "A 5 cm by 4 cm table top to the nearest centimetre has area between 15.75 and 24.75 cm². Reporting 20 cm² alone hides that range.",
        },
        quickGo: q("A rod must be at least 80 mm long. It measures 80 mm to the nearest millimetre. What is its lower bound?", [
          c("79.5 mm", true, "The half-step is 0.5 mm, so the lower bound is 80 − 0.5 = 79.5 mm."),
          c("79 mm", false, "This subtracts 1 mm. The half-step is 0.5 mm, so the lower bound is 79.5 mm."),
          c("80.5 mm", false, "This is the upper bound, not the lower bound. The lower bound is 79.5 mm."),
          c("75 mm", false, "This is the lower bound if the value were rounded to the nearest ten, not the nearest millimetre."),
        ]),
      },
    ],
    summary: [
      "Can you write the error interval for a value rounded to a given place or significant figure?",
      "Can you combine bounds for sums, differences, products and quotients?",
      "Can you use the correct pair of bounds for a maximum or minimum?",
      "Can you report a result with its interval and judge whether a claim is safe?",
    ],
  },

  "loci-constructions": {
    hook:
      "A gardener wants a tree 5 metres from a wall and 3 metres from a tap. The wall rule alone gives two parallel lines, one on each side, and the tap rule gives a circle. Where can the tree stand?",
    why:
      "Loci are often taught as a list of shapes to learn. The reasoning matters more, because it carries over to new problems. A fixed distance from a point gives a circle, since every radius is equal. A fixed distance from two points gives the perpendicular bisector of the two points.",
    sections: [
      {
        heading: "A locus is a set defined by a condition",
        paragraphs: [
          "A locus is the collection of every point that obeys one rule. It is never a single point, unless the rule leaves only one. The wording of the rule decides the shape you draw. Take a fixed point A: all points exactly 4 cm from A form a circle with radius 4 cm. Now change the wording to no more than 4 cm; the locus becomes the whole filled disc, edge included. Read carefully for words such as exactly, at least and at most.",
          "Distance from a straight line is always measured at right angles. Points a set distance from a line form two parallel lines, one on either side. A line segment has two ends, and past each end the nearest point changes: beyond an endpoint, the closest part of the segment is that endpoint. So around each end the locus is a semicircle, and the full locus is two parallel lines joined by two semicircles.",
        ],
        keyTerms: ["locus", "circle", "parallel lines", "semicircle"],
        question: "What is the locus of points exactly 3 cm from a fixed point P?",
        choices: [
          c("A circle of radius 3 cm centred on P", true, "Every point at exactly 3 cm from P lies on the circle with centre P and radius 3 cm."),
          c("A filled disc of radius 3 cm", false, "A filled disc answers “at most 3 cm”, not “exactly 3 cm”."),
          c("A line 3 cm from P", false, "A fixed distance from a point gives a circle, not a line."),
          c("Two parallel lines 3 cm apart", false, "Two parallel lines come from a fixed distance from a line, not a point."),
        ],
        why: "Every point at exactly 3 cm from P lies on the circle with centre P and radius 3 cm.",
        rule: "A locus is the set of points satisfying a rule; an equality gives a boundary and an inequality gives a region.",
        formula: {
          notation: "locus = {P : OP = r}\nr = 3 cm ⇒ circle of radius 3 cm\nOP ≤ 3 cm ⇒ filled disc\npoints d cm from a line ⇒ two parallel lines",
          meaning: "A fixed distance from a point draws a circle. A fixed distance from a line draws two parallel lines, one on each side.",
          example: "For r = 3 cm, every point on the circle is exactly 3 cm from O. The inside of the circle is not part of the locus; only a rule of “at most” includes it.",
        },
        quickGo: q("What is the locus of points 2 cm from a straight line?", [
          c("Two parallel lines 2 cm from the line", true, "Distance from a line is measured at right angles, so there is a parallel line on each side."),
          c("A circle of radius 2 cm", false, "A circle comes from a fixed distance from a point, not from a line."),
          c("One line 2 cm away", false, "Points can lie on either side of the line, so there are two parallel lines."),
          c("A filled strip 2 cm wide", false, "A filled strip answers “at most 2 cm”, not “exactly 2 cm”."),
        ]),
      },
      {
        heading: "Equal distances produce bisectors",
        paragraphs: [
          "Two points A and B can be equally far from a third point P. Every point with PA equal to PB lies on one special line: the perpendicular bisector of AB. It crosses AB at the midpoint, and it meets AB at 90°. To construct it, set a compass wider than half of AB. Draw arcs of the same radius from A, above and below the segment, then do the same from B with the radius unchanged. Join the two crossing points with a straight edge.",
          "An angle can also be cut into two equal halves. The line that does this is called the angle bisector, and any point on that line has the same perpendicular distance to each arm. Start with an arc centred on the corner, cutting both arms at D and E. From D, draw an arc inside the angle, and with the same radius draw an arc from E. The two arcs meet at F, and a straight line from the corner through F divides the angle equally.",
        ],
        keyTerms: ["perpendicular bisector", "midpoint", "angle bisector", "perpendicular distance"],
        question: "What is the locus of points equidistant from two points A and B?",
        choices: [
          c("The perpendicular bisector of AB", true, "Every point on the perpendicular bisector has equal distances to A and B."),
          c("A circle through A and B", false, "Points on a circle through A and B are not all equally far from A and B."),
          c("A line parallel to AB", false, "A parallel line does not keep equal distances to A and B."),
          c("The midpoint of AB", false, "The midpoint is only one point; the full locus is the whole perpendicular bisector."),
        ],
        why: "Every point on the perpendicular bisector has equal distances to A and B.",
        rule: "Equidistance from two points gives the perpendicular bisector; equidistance from two lines gives the angle bisectors.",
        formula: {
          notation: "locus = {P : PA = PB}\n⇒ perpendicular bisector of AB\ncrosses AB at its midpoint at 90°\nangle bisector: equal perpendicular distance to both arms",
          meaning: "Equal distances to two fixed points place P on the perpendicular bisector. Equal distances to two lines place P on an angle bisector.",
          example: "To bisect AB, draw equal-radius arcs from A and B above and below AB. Join the two crossing points; the line meets AB at its midpoint at 90°.",
        },
        quickGo: q("A point P is equally far from both arms of an angle. Which line contains P?", [
          c("The angle bisector", true, "Points equally far from both arms lie on the angle bisector of the corner."),
          c("The perpendicular bisector of a segment", false, "That locus is for equal distances from two points, not two lines."),
          c("A circle", false, "A circle is the locus for a fixed distance from one point."),
          c("The corner only", false, "Every point on the angle bisector is equally far from both arms, not only the corner."),
        ]),
      },
      {
        heading: "Combine loci by intersecting their boundaries",
        paragraphs: [
          "Some questions give a point two conditions at the same time. Draw the locus for each condition separately, and the answer is found where the two drawings meet, so you are intersecting the two loci. A tree five metres from a wall lies on two parallel lines, and a tree three metres from a tap lies on a circle. Places that fit both rules sit where the circle cuts the lines. Count those crossing points before you write the answer: a circle might cut a line twice, once, or not at all.",
          "Sometimes the rule uses inequalities rather than one exact distance. Then each condition describes a region instead of a curve, and the solution is the overlap, the area satisfying both conditions. Its border is built from parts of the two loci. Say which arcs and line pieces make the boundary, and say also which side of each boundary counts. A useful check is to pick one test point inside your region and test it against both conditions.",
        ],
        keyTerms: ["intersecting", "region", "boundary", "test point"],
        question: "A point is 4 m from a wall and 2 m from a tap. How many possible positions can there be at most?",
        choices: [
          c("4", true, "The wall gives two parallel lines and the circle can cut each line twice, giving at most four points."),
          c("2", false, "This counts one line only. There are two parallel lines, so the circle can cut each twice."),
          c("1", false, "This counts one crossing. The circle can cut each of the two lines twice, giving at most four."),
          c("0", false, "The circle may miss the lines, but it can also cut them, so the maximum is not zero."),
        ],
        why: "The wall gives two parallel lines and the circle can cut each line twice, giving at most four points.",
        rule: "Combine loci by intersecting their boundaries, and test a point to confirm a shaded region.",
        formula: {
          notation: "5 m from a wall: two parallel lines\n3 m from a tap: a circle\nsolution = intersections of the circle with the lines\nat most 4 points (2 per line)",
          meaning: "Both conditions must hold, so the answer is where the two loci meet. For inequalities, the answer is the overlapping region.",
          example: "A tree 5 m from a wall and 3 m from a tap must sit where the 3 m circle cuts the two lines 5 m from the wall. Count the crossing points before you answer.",
        },
        quickGo: q("A point must be within 3 m of A and within 2 m of B. What is the solution?", [
          c("The overlap of the two discs", true, "“Within” gives a filled disc for each condition, so both hold in their overlap."),
          c("The two circles only", false, "“Within” includes the inside of each disc, not only the boundary circles."),
          c("The points outside both circles", false, "This is the complement of the conditions, not the points satisfying both."),
          c("The line joining A and B", false, "The solution is a region, not the line joining the two centres."),
        ]),
      },
    ],
    summary: [
      "Can you describe the locus for a fixed distance from a point or from a line segment?",
      "Can you construct the perpendicular bisector and the angle bisector with equal-radius arcs?",
      "Can you combine two loci by finding their intersections and counting the points?",
      "Can you shade a region for inequalities and check it with a test point?",
    ],
  },

  bearings: {
    hook:
      "A ship leaves port on a bearing of 060°. To go home, it cannot steer 060° again, because that would take it further out. Which direction takes it straight back?",
    why:
      "A bearing is one rule plus some geometry. The rule is easy to state and easy to break: clockwise, from north, three digits. The geometry is what travels to new problems. A journey there and back turns the direction by a half turn, and a journey between two places makes a triangle.",
    sections: [
      {
        heading: "North is the reference line",
        paragraphs: [
          "A bearing tells you which way to face. It is an angle, counted clockwise, starting at north. Draw a short line pointing up and call it north; zero sits on that line. Turn to the right and the numbers grow: east is 090°, south is 180°, and west is 270°. The flat edge of the paper never matters; only the north line is the starting point. A whole turn reaches 360°, which points north again.",
          "Bearings are written with three digits, so they always look the same. The angle 45° becomes 045°, and 5° becomes 005°. This habit stops a reader confusing a bearing with a slope, and it marks the value as a bearing at a glance. Keep the answer from 000° up to but not including 360°; a full turn counts as 000°, not 360°. Some questions give a turn anticlockwise, so subtract that angle from 360° to convert it.",
        ],
        keyTerms: ["bearing", "clockwise", "north", "three digits"],
        question: "What is the bearing of east?",
        choices: [
          c("090°", true, "East is a quarter turn clockwise from north, which is 090°."),
          c("000°", false, "000° is north, not east. East is a quarter turn clockwise, giving 090°."),
          c("180°", false, "180° is south. East is halfway between north and south, giving 090°."),
          c("270°", false, "270° is west. East is a quarter turn clockwise from north, giving 090°."),
        ],
        why: "East is a quarter turn clockwise from north, which is 090°.",
        rule: "A bearing is measured clockwise from north and written with three digits from 000° up to but not including 360°.",
        formula: {
          notation: "north = 000°\neast = 090°\nsouth = 180°\nwest = 270°\n45° clockwise from north = 045°\n30° anticlockwise from north = 330°",
          meaning: "Start at north and turn clockwise. Write three digits so the value is clearly a bearing.",
          example: "A direction 40° east of north is 040°. A direction 40° west of north is 360° − 40° = 320°.",
        },
        quickGo: q("What is the bearing of south-west?", [
          c("225°", true, "South-west is halfway between south 180° and west 270°, which is 225°."),
          c("135°", false, "135° is south-east, halfway between south and east. South-west is 225°."),
          c("315°", false, "315° is north-west, halfway between north and west. South-west is 225°."),
          c("270°", false, "270° is due west. South-west is halfway between south and west, giving 225°."),
        ]),
      },
      {
        heading: "The back bearing is a half turn",
        paragraphs: [
          "Suppose a boat leaves A on a bearing and reaches B. The direction from B back to A is the back bearing. It looks back along the same straight line, so the two directions differ by exactly half a turn. Add 180° to the outward bearing; if the total reaches 360° or more, subtract 360°. Try 060°: adding 180° gives 240°. Try 310°: adding 180° gives 490°, then subtracting 360° gives 130°.",
          "Every separate leg of a journey has its own bearing. Turning a corner starts a new bearing from the new point, so never add a back bearing to the next leg. Instead, draw a fresh north line at every station. Sketch the points roughly to scale before you calculate anything, and a sketch with those parallel north lines keeps each angle honest. The drawing assumes every north line points in the same direction across the page, which is a good model for a small area of the Earth.",
        ],
        keyTerms: ["back bearing", "half a turn", "north line", "station"],
        question: "What is the back bearing of 070°?",
        choices: [
          c("250°", true, "Add 180°: 70° + 180° = 250°, which is in the range 000° up to but not including 360°."),
          c("110°", false, "This adds 40°, not 180°. The back bearing is 70° + 180° = 250°."),
          c("290°", false, "This subtracts 70° from 360°. The back bearing is 70° + 180° = 250°."),
          c("070°", false, "This repeats the outward bearing. The back bearing is a half turn away, 250°."),
        ],
        why: "Add 180°: 70° + 180° = 250°, which is in the range 000° up to but not including 360°.",
        rule: "The back bearing is θ + 180°, adjusted into the range 000° up to but not including 360° by subtracting 360° if needed.",
        formula: {
          notation: "back bearing = θ + 180° (mod 360°)\n060° → 240°\n310° + 180° = 490° → 490° − 360° = 130°\n070° → 250°",
          meaning: "The return direction is a half turn from the outward direction. If the sum passes 360°, subtract 360°.",
          example: "A ship sails from A to B on 060°. The bearing of A from B is 060° + 180° = 240°.",
        },
        quickGo: q("What is the back bearing of 200°?", [
          c("020°", true, "200° + 180° = 380°, and subtracting 360° gives 020°."),
          c("380°", false, "This is the raw sum, but a bearing must lie from 000° up to but not including 360°."),
          c("160°", false, "This subtracts 200° from 360°. The back bearing is 200° + 180° = 380°, then 020°."),
          c("180°", false, "This is only the half turn, not the back bearing. 200° + 180° gives 020°."),
        ]),
      },
      {
        heading: "Bearings turn into triangle problems",
        paragraphs: [
          "Two routes leaving one point form the arms of an angle. Subtract the smaller bearing from the larger one; if the difference is more than 180°, subtract it from 360°. That result is the angle inside the triangle, the included angle between the two sides. Now pick the right rule: if you know two sides and the angle between them, use the cosine rule; if you know a matching side and angle pair, the sine rule fits. The bearings help you build the triangle, so work through the triangle to find lengths or missing angles.",
          "An angle found by a rule is not yet a heading. Turn it back into a bearing and think about direction, because the same sized angle could point towards many headings. A sketch shows which side of north your answer lies on. Draw north, then the direction, then mark the angle. Write the answer with three digits, just as the question expects. If a total passes 360°, subtract 360° to bring it back. For example, an angle of 40° east of north is 040°, and 40° west of north is 320°.",
        ],
        keyTerms: ["included angle", "cosine rule", "sine rule", "heading"],
        question: "Two ships leave a port on bearings 040° and 100°. What is the angle between their routes?",
        choices: [
          c("60°", true, "Both bearings start from the same north line, so the angle between them is 100° − 40° = 60°."),
          c("140°", false, "This adds the bearings. The angle between the routes is their difference, 60°."),
          c("80°", false, "This subtracts 20° from 100°. The angle between the routes is 100° − 40° = 60°."),
          c("40°", false, "This is one bearing only. The angle between the routes is 100° − 40° = 60°."),
        ],
        why: "Both bearings start from the same north line, so the angle between them is 100° − 40° = 60°.",
        rule: "The angle between two routes from one point is the difference of their bearings, adjusted by 360° if it exceeds 180°; then use the cosine or sine rule.",
        formula: {
          notation: "included angle = larger bearing − smaller bearing\nif difference > 180°, included angle = 360° − difference\n100° − 40° = 60°\nc² = a² + b² − 2ab cos C\nfor a = 8, b = 5, C = 60°: c² = 64 + 25 − 40 = 49, c = 7",
          meaning: "Subtract the bearings to get the angle at the shared point. If the difference is more than 180°, subtract it from 360° to get the smaller angle inside the triangle.",
          example: "Two ships leave a port, one sailing 8 km on 030° and the other 5 km on 090°. The angle is 60°, so c² = 64 + 25 − 2 × 8 × 5 × 0.5 = 49 and c = 7 km. For bearings 010° and 300°, the difference is 290°, so the included angle is 360° − 290° = 70°.",
        },
        quickGo: q("Two ships leave a port on bearings 020° and 080°, sailing 6 km and 4 km. How far apart are they?", [
          c("√28 km", true, "The angle is 60°, so c² = 36 + 16 − 24 = 28 and c = √28 km."),
          c("√76 km", false, "This adds the cross term instead of subtracting it. The cosine rule subtracts 2ab cos C, giving √28 km."),
          c("√52 km", false, "This omits the cross term 2ab cos C. Including it gives c² = 28."),
          c("10 km", false, "This adds the two sides. The angle between them is 60°, so the distance is √28 km."),
        ]),
      },
    ],
    summary: [
      "Can you measure and write a bearing clockwise from north with three digits?",
      "Can you find a back bearing by adding 180° and adjusting into range?",
      "Can you find the included angle between two routes from their bearings?",
      "Can you use the cosine or sine rule and convert the result back to a bearing?",
    ],
  },

  "proportional-graphs": {
    hook:
      "A shop sells notebooks at one price. Twice as many notebooks cost twice as much, and the graph of cost against number is straight and starts at zero. A car on a fixed journey behaves differently: twice the speed means half the time. How can one word describe both relationships?",
    why:
      "Direct and inverse proportion are often two formulas to memorise. The graph tells you which one fits: a straight line through the origin is direct, and a curve that never touches an axis is inverse. The constant of proportionality links the two quantities, so one known pair gives every other pair.",
    sections: [
      {
        heading: "Direct proportion keeps the ratio fixed",
        paragraphs: [
          "In direct proportion, y divided by x never changes. Call that fixed value k; then the rule is y = kx. Every pair on the line gives the same ratio, and the graph is a straight line that passes through the origin. Zero of x gives zero of y, and the gradient of that line is k. Double x and y doubles; triple x and y triples.",
          "A straight line that misses the origin is not direct proportion. It may have a fixed starting cost, and then the ratio y/x changes as x grows. The origin is part of the definition, not a drawing detail. Read the axes before you decide: a taxi fare with a fixed charge is one example, because its graph starts above zero. The 5 in y = 2x + 5 is that starting charge, and at x = 0 the fare is already 5.",
        ],
        keyTerms: ["direct proportion", "ratio", "origin", "gradient"],
        question: "y is directly proportional to x, and y = 12 when x = 4. What is k?",
        choices: [
          c("3", true, "Direct proportion means y = kx, so k = y/x = 12/4 = 3."),
          c("48", false, "This multiplies 12 by 4. Direct proportion uses the ratio y/x = 12/4 = 3."),
          c("8", false, "This subtracts 4 from 12. The constant is the ratio 12/4 = 3."),
          c("1/3", false, "This is the reciprocal of the constant. k = y/x = 12/4 = 3."),
        ],
        why: "Direct proportion means y = kx, so k = y/x = 12/4 = 3.",
        rule: "Direct proportion means y = kx: the ratio y/x is constant and the graph is a straight line through the origin.",
        formula: {
          notation: "y = kx\ny/x = k\ny = 6 when x = 4 ⇒ k = 6/4 = 1.5\nthen x = 10 ⇒ y = 1.5 × 10 = 15",
          meaning: "The constant k is the value of y for one unit of x, and it is the gradient of the line. The line must pass through (0, 0).",
          example: "For y = 1.5x, the points (0, 0), (2, 3), (4, 6) and (10, 15) lie on one straight line through the origin.",
        },
        quickGo: q("y is directly proportional to x, and y = 20 when x = 5. What is y when x = 8?", [
          c("32", true, "k = 20/5 = 4, so y = 4 × 8 = 32."),
          c("23", false, "This adds the increase in x (8 − 5 = 3) to 20 instead of multiplying by k = 4."),
          c("2.5", false, "This treats the relationship as inverse: 20/8 = 2.5. Direct proportion gives 32."),
          c("40", false, "This doubles 20. Since x rises from 5 to 8, y = 4 × 8 = 32."),
        ]),
      },
      {
        heading: "Inverse proportion keeps the product fixed",
        paragraphs: [
          "Inverse proportion keeps a product fixed, not a ratio. Multiply the two quantities and the answer never changes. Call that product k; then the rule is y = k/x. The graph is a curve that bends towards both axes. It never touches an axis, because y can never be zero. As x grows, y shrinks; as x gets close to zero, y grows without limit. Doubling x halves y.",
          "A falling straight line is not inverse proportion. That line also drops as x rises, so the pattern looks similar, but a straight line crosses an axis in the end and its product xy is not constant. Multiply a few pairs on y = 10 − x and see the product change. Inverse proportion keeps xy at 24 in every pair, while a subtraction pattern falls by a fixed amount instead. A fixed journey is the everyday example: twice the speed takes half the time, so speed times time stays the same.",
        ],
        keyTerms: ["inverse proportion", "product", "curve", "constant"],
        question: "y is inversely proportional to x, and y = 8 when x = 3. What is k?",
        choices: [
          c("24", true, "Inverse proportion means xy = k, so k = 8 × 3 = 24."),
          c("8/3", false, "This is the ratio y/x, which belongs to direct proportion. Inverse proportion uses the product 24."),
          c("11", false, "This adds 8 and 3. The constant is the product 8 × 3 = 24."),
          c("3/8", false, "This is the reciprocal of the ratio. The constant is the product 8 × 3 = 24."),
        ],
        why: "Inverse proportion means xy = k, so k = 8 × 3 = 24.",
        rule: "Inverse proportion means y = k/x: the product xy is constant and the graph is a curve that never touches an axis.",
        formula: {
          notation: "y = k/x\nxy = k\ny = 6 when x = 4 ⇒ k = 24\nthen x = 8 ⇒ y = 24/8 = 3",
          meaning: "The constant k is the fixed product xy. Doubling x halves y, and the curve approaches both axes without touching them.",
          example: "For y = 24/x, the points (1, 24), (2, 12), (3, 8), (4, 6) and (8, 3) all have xy = 24.",
        },
        quickGo: q("y is inversely proportional to x, and y = 10 when x = 2. What is y when x = 5?", [
          c("4", true, "k = 10 × 2 = 20, so y = 20/5 = 4."),
          c("25", false, "This treats the relationship as direct: y = 5 × 5 = 25. Inverse proportion gives 4."),
          c("10", false, "This repeats the original y. Since x rises from 2 to 5, y falls to 4."),
          c("2", false, "This is the original x, not the new y. y = 20/5 = 4."),
        ]),
      },
      {
        heading: "Choose the model from the relationship",
        paragraphs: [
          "Two points can fit more than one model, so test both. Direct proportion needs a constant ratio, and inverse proportion needs a constant product. With several pairs, work out both values in a table; the one that stays steady is the model. A steady difference means neither model fits. With a description, reason about the cause instead: a fixed distance makes speed and time inverse, and a fixed price makes cost and quantity direct. Ask what happens when one quantity doubles, and the answer names the model.",
          "The constant carries units, and the units say what it means. In a direct model, k is the amount of y for each unit of x. In an inverse model, k is a product, so its units are multiplied. Units tell a rate from a total, and they also catch an upside-down model. A tidy number with the wrong units is still wrong. Suppose 4 pens cost £6; then k is £1.50 for each pen. Suppose 6 painters take 4 days; then k is 24 painter-days.",
        ],
        keyTerms: ["constant ratio", "constant product", "units", "model"],
        question: "A fixed journey is driven at different speeds. How are speed and time related?",
        choices: [
          c("Inversely proportional", true, "A fixed distance means speed × time is constant, so doubling speed halves time."),
          c("Directly proportional", false, "Direct proportion would make speed and time rise together, but a fixed journey makes time fall as speed rises."),
          c("Linearly with a positive intercept", false, "A fixed journey gives a constant product, not a straight-line graph with an intercept."),
          c("Not related", false, "Speed and time are linked by the fixed distance, so they are related."),
        ],
        why: "A fixed distance means speed × time is constant, so doubling speed halves time.",
        rule: "Choose direct proportion for a constant ratio and inverse proportion for a constant product; check the units of k.",
        formula: {
          notation: "direct: y/x = k, y = kx\ninverse: xy = k, y = k/x\n4 pens cost £6 ⇒ k = £1.50 per pen\n6 painters take 4 days ⇒ k = 24 painter-days",
          meaning: "A steady ratio names direct proportion, and a steady product names inverse proportion. The units of k say whether it is a rate or a total.",
          example: "For 4 pens costing £6, k = 6/4 = £1.50 per pen, so 10 pens cost £15. For 6 painters taking 4 days, k = 24 painter-days, so 8 painters take 3 days.",
        },
        quickGo: q("A table shows xy = 36 for every pair. What relationship is this?", [
          c("y = 36/x", true, "A constant product xy = 36 rearranges to y = 36/x, the inverse proportion rule."),
          c("y = 36x", false, "This is direct proportion, where y/x is constant. A constant product gives y = 36/x."),
          c("y = 36 − x", false, "This is a linear relationship with a constant sum, not a constant product."),
          c("y = x/36", false, "This rearranges to xy = x²/36, which is not constant. The rule is y = 36/x."),
        ]),
      },
    ],
    summary: [
      "Can you recognise direct proportion from a constant ratio and a line through the origin?",
      "Can you recognise inverse proportion from a constant product and a curve that misses both axes?",
      "Can you tell a linear graph with an intercept from direct proportion?",
      "Can you choose the model from a table or a description and interpret the units of k?",
    ],
  },

  "quadratic-graphs": {
    hook:
      "A ball goes up, slows, turns and falls. Its height over time is a quadratic, and the graph holds the whole story. What do the roots and the vertex tell you about the ball?",
    why:
      "Plotting points gives a shape, but no reason. The algebra gives the structure: factorise for the roots, complete the square for the vertex, and read the y-intercept from the constant. The axis of symmetry sits halfway between the roots, so a sketch becomes an argument.",
    sections: [
      {
        heading: "The coefficient of x² decides the shape",
        paragraphs: [
          "Every quadratic graph is a curve called a parabola. Its equation has the form y = ax² + bx + c. The sign of a tells you which way the arms point: when a is positive, both arms rise and the curve has a lowest point; when a is negative, both arms fall and the curve has a highest point. A bigger value of a squeezes the curve narrower, and a small fraction below one widens it. The number c is the height where the curve meets the y-axis, because putting x equal to zero leaves only c; that point is the y-intercept.",
          "Where the curve crosses the x-axis, the value of y is zero, and those crossing points are the roots of the equation. A quadratic can cross twice, touch once or miss the axis. The discriminant, written b² − 4ac, settles which case occurs: a positive result means two separate crossings, zero means the curve just touches the axis, and a negative result means the curve never reaches y = 0. The graph and the algebra must tell the same story.",
        ],
        keyTerms: ["parabola", "y-intercept", "roots", "discriminant"],
        question: "For y = x² − 5x + 6, what is the y-intercept?",
        choices: [
          c("6", true, "Put x = 0: y = 0 − 0 + 6 = 6, so the curve meets the y-axis at (0, 6)."),
          c("−5", false, "This is the coefficient of x. The y-intercept is the constant term, 6."),
          c("1", false, "This is the coefficient of x². The y-intercept is the constant term, 6."),
          c("0", false, "This would mean the curve passes through the origin. At x = 0, y = 6."),
        ],
        why: "Put x = 0: y = 0 − 0 + 6 = 6, so the curve meets the y-axis at (0, 6).",
        rule: "The sign of a decides whether a parabola opens upward or downward, and c is the y-intercept.",
        formula: {
          notation: "y = ax² + bx + c\na > 0 opens upward; a < 0 opens downward\ny-intercept = c\nroots: y = 0\ndiscriminant = b² − 4ac\n> 0 two roots; = 0 one root; < 0 no real roots",
          meaning: "The coefficient a sets the direction and width, c gives the y-intercept, and the discriminant counts the x-intercepts.",
          example: "For y = x² − 4x + 3, a = 1 > 0 so the parabola opens upward, c = 3 so the y-intercept is (0, 3), and b² − 4ac = 16 − 12 = 4 > 0 so there are two roots.",
        },
        quickGo: q("How many times does y = x² + 2x + 5 cross the x-axis?", [
          c("0", true, "b² − 4ac = 4 − 20 = −16 < 0, so the curve never reaches y = 0."),
          c("1", false, "One crossing needs b² − 4ac = 0. Here it is −16, so there are no crossings."),
          c("2", false, "Two crossings need b² − 4ac > 0. Here it is −16, so there are no crossings."),
          c("3", false, "A quadratic can cross the x-axis at most twice, and here it does not cross at all."),
        ]),
      },
      {
        heading: "Completing the square locates the vertex",
        paragraphs: [
          "Rewriting a quadratic by completing the square shows the turning point at a glance. The pattern looks like y = (x − h)² + k. A square can never be negative, so its smallest value is zero, and that happens when x equals h. At that moment y equals k, so the point (h, k) is the vertex. When the arms point upward, the vertex is a minimum; a reflected pattern such as y = −(x − h)² + k gives a maximum instead.",
          "Take y = x² − 4x + 3. Completing the square turns it into (x − 2)² − 1, so the vertex is (2, −1). The vertical line through a vertex cuts the curve into two mirror halves, and that line is the axis of symmetry, with equation x = h. When two roots exist, the axis lies exactly halfway between them: add the roots and halve the total. For roots 1 and 3, the midpoint is 2, which agrees with the vertex at x = 2.",
        ],
        keyTerms: ["completing the square", "vertex", "minimum", "axis of symmetry"],
        question: "What is the vertex of y = (x − 3)² + 2?",
        choices: [
          c("(3, 2)", true, "The bracket is zero at x = 3, and then y = 2, so the vertex is (3, 2)."),
          c("(−3, 2)", false, "The sign of the x-coordinate is wrong: x − 3 = 0 gives x = 3, not −3."),
          c("(3, −2)", false, "The sign of the y-coordinate is wrong: the constant is +2, so y = 2."),
          c("(−3, −2)", false, "Both signs are wrong: x − 3 = 0 gives x = 3 and the constant is +2."),
        ],
        why: "The bracket is zero at x = 3, and then y = 2, so the vertex is (3, 2).",
        rule: "The completed-square form y = (x − h)² + k gives the vertex (h, k) and the axis of symmetry x = h.",
        formula: {
          notation: "y = (x − h)² + k ⇒ vertex (h, k), axis x = h\ny = x² − 4x + 3 = (x − 2)² − 1\nvertex (2, −1), axis x = 2\nroots 1 and 3: midpoint (1 + 3)/2 = 2",
          meaning: "The bracket is zero at x = h, so the smallest or largest y is k. The axis of symmetry is the vertical line through the vertex.",
          example: "For y = (x + 2)² − 9, the bracket is zero at x = −2, so the vertex is (−2, −9) and the axis is x = −2.",
        },
        quickGo: q("What is the vertex of y = (x + 4)² − 5?", [
          c("(−4, −5)", true, "Set x + 4 = 0 to get x = −4, and then y = −5, so the vertex is (−4, −5)."),
          c("(4, −5)", false, "The x-coordinate has the wrong sign: x + 4 = 0 gives x = −4."),
          c("(−4, 5)", false, "The y-coordinate has the wrong sign: the constant is −5, so y = −5."),
          c("(4, 5)", false, "Both signs are wrong: x + 4 = 0 gives x = −4 and the constant is −5."),
        ]),
      },
      {
        heading: "Sketch the shape from the algebra",
        paragraphs: [
          "A reliable sketch shows four features, not a scatter of plotted points. Mark the roots on the x-axis where the curve crosses, mark the y-intercept where x is zero, mark the vertex with a clear minimum or maximum, and make the arms follow the sign of a. Those four pieces fix the shape well enough to answer questions, and they show where the graph is positive or negative. A short table of values can add detail, but it should not decide the shape.",
          "The same sketch solves quadratic inequalities. Picture a curve that opens upward and crosses at 1 and 3. Between those roots the curve dips below the x-axis, and outside them both arms rise above it. So x² − 4x + 3 is negative for values strictly between 1 and 3, and positive when x is less than 1 or greater than 3. Reading this from a sketch works only when your roots and direction are right.",
        ],
        keyTerms: ["sketch", "roots", "vertex", "quadratic inequalities"],
        question: "For y = x² − 4x + 3, where is the graph below the x-axis?",
        choices: [
          c("Between x = 1 and x = 3", true, "The curve opens upward and crosses at 1 and 3, so it dips below the axis between the roots."),
          c("x < 1 or x > 3", false, "This is where the curve is above the x-axis, not below it."),
          c("Only at x = 2", false, "The vertex at x = 2 is the lowest point, but the curve stays below the axis from x = 1 to x = 3."),
          c("Everywhere", false, "The curve crosses the x-axis at 1 and 3, so it is not below the axis everywhere."),
        ],
        why: "The curve opens upward and crosses at 1 and 3, so it dips below the axis between the roots.",
        rule: "Sketch a quadratic from its roots, y-intercept, vertex and the sign of a, then read inequalities from the curve.",
        formula: {
          notation: "y = x² − 4x + 3 = (x − 1)(x − 3)\nroots 1 and 3; y-intercept 3; vertex (2, −1)\nopens upward (a = 1 > 0)\ny < 0 for 1 < x < 3\ny > 0 for x < 1 or x > 3",
          meaning: "The roots and the sign of a show where the curve is above or below the x-axis. The vertex and y-intercept fix the shape.",
          example: "The sketch of y = x² − 4x + 3 passes through (0, 3), (1, 0), (2, −1), (3, 0) and (4, 3), so it is negative only between x = 1 and x = 3.",
        },
        quickGo: q("For y = (x − 2)(x + 1), where is the graph below the x-axis?", [
          c("−1 < x < 2", true, "The roots are −1 and 2, and a = 1 > 0, so the curve is below the axis between them."),
          c("x < −1 or x > 2", false, "This is where the curve is above the x-axis, not below it."),
          c("−2 < x < 1", false, "The roots are −1 and 2, not −2 and 1. The curve is below the axis between −1 and 2."),
          c("x > 0", false, "This includes values above the axis. The curve is below the axis only between −1 and 2."),
        ]),
      },
    ],
    summary: [
      "Can you use the sign of a and the value c to describe a parabola's direction and y-intercept?",
      "Can you use the discriminant to count the real roots of a quadratic?",
      "Can you complete the square to find the vertex and the axis of symmetry?",
      "Can you sketch a quadratic from its key features and solve a quadratic inequality?",
    ],
  },

  "algebraic-fractions": {
    hook:
      "The fraction (x² − 9)/(x + 3) looks hard until the top is factorised. Then it is (x − 3)(x + 3) over (x + 3), and the common bracket cancels. What condition must stay beside the simplified answer?",
    why:
      "An algebraic fraction is an ordinary fraction with letters, and the same rules hold. Factorise before you cancel, and build a common denominator before you add. Multiply through before you solve. The new part is the domain: cancelling leaves a hole, and multiplying can add a false solution.",
    sections: [
      {
        heading: "Factorise before cancelling",
        paragraphs: [
          "A fraction can shrink only when its top and its bottom share a factor. Take (x² − 9)/(x + 3). The top is a difference of squares, so it factorises to (x − 3)(x + 3). Now the bracket x + 3 appears above and below the line; cancel that shared bracket and x − 3 remains. Many learners try to cancel single letters straight away, and that fails: in (x + 2)/3, the x does not divide the 3. You may remove a factor, and never an addend.",
          "The cancelled factor can itself be zero. In the example, x + 3 = 0 when x = −3, so the original fraction is undefined there because its bottom is zero. The simplified form x − 3 gives −6 at x = −3, so the two expressions disagree at that one point. Write x ≠ −3 beside the answer. Cancelling assumes the bracket you remove is not zero, and every cancelled factor needs this check.",
        ],
        keyTerms: ["factor", "difference of squares", "undefined", "cancelled factor"],
        question: "Simplify (x² − 16)/(x + 4).",
        choices: [
          c("x − 4, x ≠ −4", true, "(x² − 16) = (x − 4)(x + 4), so the x + 4 cancels, leaving x − 4 with x ≠ −4."),
          c("x − 4, for all x", false, "This misses the hole at x = −4, where the original denominator is zero."),
          c("x + 4, x ≠ 4", false, "This cancels the wrong factor. The shared factor is x + 4, leaving x − 4."),
          c("x² − 4", false, "This cancels only the 4s, which are terms, not factors."),
        ],
        why: "(x² − 16) = (x − 4)(x + 4), so the x + 4 cancels, leaving x − 4 with x ≠ −4.",
        rule: "Factorise top and bottom, cancel whole factors only, and state the values that make a cancelled factor zero.",
        formula: {
          notation: "(x² − 9)/(x + 3) = (x − 3)(x + 3)/(x + 3) = x − 3, x ≠ −3\ncheck x = 5: 16/8 = 2 and 5 − 3 = 2\n(x + 2)/3 cannot cancel the x",
          meaning: "Only common factors cancel. The simplified expression keeps the restriction from the original denominator.",
          example: "For (x² − 16)/(x + 4), factorise to (x − 4)(x + 4)/(x + 4) = x − 4, with x ≠ −4.",
        },
        quickGo: q("Simplify (x² − 25)/(x − 5).", [
          c("x + 5, x ≠ 5", true, "(x² − 25) = (x − 5)(x + 5), so the x − 5 cancels, leaving x + 5 with x ≠ 5."),
          c("x + 5, for all x", false, "This misses the hole at x = 5, where the original denominator is zero."),
          c("x − 5, x ≠ 5", false, "This cancels the wrong factor. The shared factor is x − 5, leaving x + 5."),
          c("x² + 5", false, "This cancels only the 5s, which are terms, not factors."),
        ]),
      },
      {
        heading: "A common denominator is built from factors",
        paragraphs: [
          "Adding fractions needs equal bottoms. For 1/x and 1/(x + 1), the bottoms x and x + 1 differ. Multiply the top and bottom of the first by (x + 1), and multiply the second by x. Now both share the common denominator x(x + 1). Do not add the bottoms to get 2x + 1; that slip is a common exam error. The numerators become (x + 1) and x, and adding them gives 2x + 1, so the sum is (2x + 1)/(x(x + 1)).",
          "Sometimes the two bottoms already share a factor. Look at 1/(x + 1) and 1/(x + 1)². The smallest common denominator here is (x + 1)²; using (x + 1)³ also works, but it forces extra cancelling later. Factorise each bottom first to see what they share, then build the smallest denominator that fits. Subtraction follows the same plan: change the plus to a minus and subtract the numerators, while the denominator stays the same.",
        ],
        keyTerms: ["common denominator", "factorise", "numerator", "denominator"],
        question: "What is the common denominator for 1/x and 1/(x + 2)?",
        choices: [
          c("x(x + 2)", true, "The distinct factors are x and x + 2, so the smallest common denominator is x(x + 2)."),
          c("2x + 2", false, "This adds the denominators. The common denominator is the product x(x + 2)."),
          c("x + 2", false, "This omits the factor x. Both fractions need x(x + 2) on the bottom."),
          c("x² + 2", false, "This squares x but leaves 2 unchanged. The product is x(x + 2) = x² + 2x."),
        ],
        why: "The distinct factors are x and x + 2, so the smallest common denominator is x(x + 2).",
        rule: "Build the smallest common denominator from the distinct factors, then add or subtract only the numerators.",
        formula: {
          notation: "1/x + 1/(x + 1) = (x + 1)/(x(x + 1)) + x/(x(x + 1)) = (2x + 1)/(x(x + 1))\n1/(x + 1) + 1/(x + 1)² = (x + 1 + 1)/(x + 1)² = (x + 2)/(x + 1)²",
          meaning: "Each fraction is multiplied top and bottom by the factor its own denominator lacks. The denominators are never added together.",
          example: "For 1/x + 1/(x + 1), the common denominator is x(x + 1), so the sum is (2x + 1)/(x(x + 1)), with x ≠ 0 and x ≠ −1.",
        },
        quickGo: q("Write 1/x + 1/(x − 1) as a single fraction.", [
          c("(2x − 1)/(x(x − 1))", true, "The common denominator is x(x − 1), and the numerators are (x − 1) + x = 2x − 1."),
          c("(2x + 1)/(x(x − 1))", false, "The numerator sign is wrong: (x − 1) + x = 2x − 1, not 2x + 1."),
          c("2/(2x − 1)", false, "This adds the denominators. The common denominator is x(x − 1)."),
          c("1/(x(x − 1))", false, "This omits the numerators. They add to (x − 1) + x = 2x − 1."),
        ]),
      },
      {
        heading: "Multiplying through can create false solutions",
        paragraphs: [
          "To solve 3/(x − 1) = 2, first note that x cannot equal 1. Then multiply both sides by x − 1. The left side becomes 3 and the right side becomes 2(x − 1), so 3 = 2x − 2, which gives x = 2.5. Check the candidate in the original: 3/(2.5 − 1) = 3/1.5 = 2, so the answer works.",
          "Some equations give a candidate that fails. Consider x/(x − 2) = 2/(x − 2). Cross multiplying gives x = 2, but x = 2 makes both bottoms zero, so the original equation has no value there. Such a candidate is extraneous and must be rejected, so this equation has no solution at all. Checking every candidate in the original catches this; checking only the cleared equation would not.",
          "Dividing by a fraction means multiplying by its reciprocal. Take x/(x − 2) divided by 3/(x − 2). Flip the second fraction and multiply: x/(x − 2) × (x − 2)/3 = x/3 for x ≠ 2. Simplifying keeps an expression, while solving finds a value; both need the forbidden values listed first, and the final answer carries the condition the algebra created.",
        ],
        keyTerms: ["extraneous", "reciprocal", "forbidden values", "candidate"],
        question: "Solve 4/(x − 2) = 2.",
        choices: [
          c("x = 4", true, "Multiply by x − 2: 4 = 2(x − 2), so 4 = 2x − 4 and x = 4; x ≠ 2."),
          c("x = 2", false, "x = 2 makes the denominator zero, so it is forbidden and cannot be the solution."),
          c("x = 3", false, "Check: 4/(3 − 2) = 4, not 2. The solution is x = 4."),
          c("x = 6", false, "Check: 4/(6 − 2) = 1, not 2. The solution is x = 4."),
        ],
        why: "Multiply by x − 2: 4 = 2(x − 2), so 4 = 2x − 4 and x = 4; x ≠ 2.",
        rule: "List forbidden values first, multiply through, then reject any candidate that makes an original denominator zero.",
        formula: {
          notation: "3/(x − 1) = 2, x ≠ 1\n3 = 2(x − 1) ⇒ 3 = 2x − 2 ⇒ x = 2.5\ncheck: 3/(2.5 − 1) = 3/1.5 = 2\nx/(x − 2) = 2/(x − 2) ⇒ x = 2, rejected because x ≠ 2",
          meaning: "Multiplying by a denominator can introduce a value that makes it zero. Check every candidate in the original equation.",
          example: "For x/(x − 2) = 2/(x − 2), cross multiplying gives x = 2, but x = 2 makes both denominators zero, so there is no solution.",
        },
        quickGo: q("Solve 6/(x + 1) = 3.", [
          c("x = 1", true, "Multiply by x + 1: 6 = 3(x + 1), so 6 = 3x + 3 and x = 1; x ≠ −1."),
          c("x = −1", false, "x = −1 makes the denominator zero, so it is forbidden and cannot be the solution."),
          c("x = 2", false, "Check: 6/(2 + 1) = 2, not 3. The solution is x = 1."),
          c("x = 3", false, "Check: 6/(3 + 1) = 1.5, not 3. The solution is x = 1."),
        ]),
      },
    ],
    summary: [
      "Can you factorise and cancel only common factors in an algebraic fraction?",
      "Can you state the values that make a denominator zero and exclude them?",
      "Can you build a common denominator from factors to add or subtract fractions?",
      "Can you solve an equation by multiplying through and reject extraneous solutions?",
    ],
  },

  iteration: {
    hook:
      "A calculator's solve button does not factorise. It starts with a guess, applies a rule, and feeds the result back in. How can repeating a simple rule settle on a root?",
    why:
      "Iteration is number work, not symbol work. The equation is rewritten as x = g(x), and each output becomes the next input. A good rearrangement closes in fast, while a poor one drifts away even when the root is the same. This lesson starts with a simple rule, so convergence is visible.",
    sections: [
      {
        heading: "A rearrangement turns a root into a fixed point",
        paragraphs: [
          "Some equations cannot be neatly solved by factorising, and iteration offers a way to approximate their roots. First rewrite the equation in the form x = g(x). For x³ + x = 20, one rewrite is x = ∛(20 − x), where the right-hand side is the rule g. A root of the original makes both sides equal, so the input matches the output; such a value is called a fixed point of g.",
          "The notation xₙ₊₁ = g(xₙ) marks the step number. A small number beside x is a step label, not a power. Start with x₀, a chosen starting value, then x₁ = g(x₀) and x₂ = g(x₁). Pick the rearrangement with care: x = (x + 2)/x and x = x² − 2 both rearrange x² − x − 2 = 0, yet one can close in while the other moves away. Near the root 2, the second has a gradient of 4, so a gap there is multiplied by about four each step.",
        ],
        keyTerms: ["iteration", "fixed point", "rearrangement", "starting value"],
        question: "If xₙ₊₁ = (xₙ + 5)/2 and x₀ = 1, what is x₁?",
        choices: [
          c("3", true, "x₁ = (1 + 5)/2 = 6/2 = 3."),
          c("2.5", false, "This divides 5 by 2 and ignores x₀. x₁ = (1 + 5)/2 = 3."),
          c("6", false, "This adds 1 and 5 but forgets to divide by 2. x₁ = 6/2 = 3."),
          c("4", false, "This is x₂, not x₁. x₁ = (1 + 5)/2 = 3."),
        ],
        why: "x₁ = (1 + 5)/2 = 6/2 = 3.",
        rule: "An iteration rewrites an equation as x = g(x) and feeds each output back as the next input.",
        formula: {
          notation: "xₙ₊₁ = g(xₙ)\nfixed point: x = g(x)\nx³ + x = 20 ⇒ x = ∛(20 − x)\nx² − x − 2 = 0 ⇒ x = (x + 2)/x or x = x² − 2",
          meaning: "A fixed point of g is a root of the original equation. The step label n counts iterations and is not a power.",
          example: "For g(x) = (x + 5)/2 with x₀ = 1, x₁ = (1 + 5)/2 = 3 and x₂ = (3 + 5)/2 = 4. The fixed point is x = 5, because 5 = (5 + 5)/2.",
        },
        quickGo: q("If xₙ₊₁ = xₙ² − 3 and x₀ = 2, what is x₁?", [
          c("1", true, "x₁ = 2² − 3 = 4 − 3 = 1."),
          c("4", false, "This squares 2 but forgets to subtract 3. x₁ = 4 − 3 = 1."),
          c("7", false, "This adds 3 instead of subtracting it. x₁ = 4 − 3 = 1."),
          c("−1", false, "This has the wrong sign: 2² − 3 = 4 − 3 = 1, not −1."),
        ]),
      },
      {
        heading: "Convergence is a shrinking gap",
        paragraphs: [
          "Start with x₀ = 1 and use xₙ₊₁ = (xₙ + 5)/2. The values go 1, 3, 4, 4.5, 4.75 and so on. The gaps are 2, 1, 0.5 and 0.25, so each gap is half the gap before it. The sequence settles toward the fixed point 5, and a sequence like this is said to converge. The rule has gradient 1/2, and its size is below one, which is why every step shrinks the gap.",
          "Other sequences behave badly. A poor rearrangement makes the gaps grow, and the values then run away from the root; that behaviour is called divergence. Some rules swing between two values forever, which is oscillation and never settles. Test a few steps before you trust a rule, and watch the gaps rather than one value alone. A single quiet step can still be the start of a drift, so write down every value so you can see the pattern.",
        ],
        keyTerms: ["converge", "divergence", "oscillation", "gaps"],
        question: "A sequence goes 10, 7, 5.5, 4.75. What is happening to the gaps?",
        choices: [
          c("They are halving", true, "The gaps are 3, 1.5 and 0.75, so each gap is half the one before."),
          c("They are doubling", false, "The gaps are 3, 1.5 and 0.75, which shrink rather than double."),
          c("They are constant", false, "The gaps change from 3 to 1.5 to 0.75, so they are not constant."),
          c("They are growing", false, "The gaps are shrinking: 3, 1.5, 0.75. They are not growing."),
        ],
        why: "The gaps are 3, 1.5 and 0.75, so each gap is half the one before.",
        rule: "An iteration converges when the gaps shrink toward zero; growing gaps mean divergence and a two-value swing is oscillation.",
        formula: {
          notation: "g(x) = (x + 5)/2, x₀ = 1\nx₁ = 3, x₂ = 4, x₃ = 4.5, x₄ = 4.75\ngaps: 2, 1, 0.5, 0.25\nfixed point: x = 5\ngradient 1/2 < 1 ⇒ gaps shrink",
          meaning: "When the rule's gradient near the fixed point has size below one, each step shrinks the gap and the sequence converges.",
          example: "Starting at 1, the rule (x + 5)/2 gives 1, 3, 4, 4.5, 4.75, approaching 5. The gaps halve each time.",
        },
        quickGo: q("A sequence goes 2, 6, 2, 6, 2. What behaviour is this?", [
          c("Oscillation", true, "The sequence swings between two values forever, which is oscillation rather than convergence."),
          c("Convergence", false, "Convergence means the values settle toward one limit, but this sequence keeps swinging."),
          c("Divergence to infinity", false, "The values stay between 2 and 6; they do not grow without limit."),
          c("A fixed point", false, "A fixed point would repeat one value, but this sequence alternates between two."),
        ]),
      },
      {
        heading: "Accuracy and checking",
        paragraphs: [
          "An iteration gives an approximation, so report it to the accuracy asked. Stop when two successive values round to the same answer, then state your answer to that many decimal places. Always check the final value in the original equation: substitute it into x³ + x = 20 and find the residual. A value may satisfy the rearrangement and fail the original if a rounding slip or a different fixed point is involved. Round only at the end, and keep extra digits while you work.",
          "Your starting value decides which root you find, because a rule can have more than one fixed point. A sketch or a sign change shows where the root lies, so pick a start on the correct side of it. For x³ + x = 20, x₀ = 2 gives x₁ ≈ 2.621, then x₂ ≈ 2.590 and x₃ ≈ 2.592. The values have settled near 2.59. Check it: 2.59³ + 2.59 ≈ 19.96, which is close to 20, and 2.59 is the root to two decimal places.",
        ],
        keyTerms: ["approximation", "residual", "starting value", "accuracy"],
        question: "Why check an iterative answer in the original equation?",
        choices: [
          c("To confirm it satisfies the original, not just the rearrangement", true, "The rearrangement can have extra fixed points or rounding errors, so the original equation is the real test."),
          c("To find the next iterate", false, "Checking the original equation tests the answer; it does not produce the next iterate."),
          c("To round it to fewer places", false, "Rounding is separate from checking. The original equation tests whether the value is a root."),
          c("To choose a starting value", false, "The starting value is chosen before iterating, not from the final check."),
        ],
        why: "The rearrangement can have extra fixed points or rounding errors, so the original equation is the real test.",
        rule: "Stop when successive values agree to the required accuracy, then check the result in the original equation.",
        formula: {
          notation: "xₙ₊₁ = ∛(20 − xₙ), x₀ = 2\nx₁ = ∛18 ≈ 2.621\nx₂ = ∛(20 − 2.621) ≈ 2.590\nx₃ ≈ 2.592\ncheck: 2.59³ + 2.59 ≈ 19.96 ≈ 20",
          meaning: "Two successive values agreeing to the required decimal places suggest convergence. Substituting into the original equation checks the residual.",
          example: "For x³ + x = 20, the iteration from x₀ = 2 settles near 2.59. Since 2.59³ + 2.59 ≈ 19.96, the root is 2.59 to two decimal places.",
        },
        quickGo: q("An iteration gives x₂ = 1.414 and x₃ = 1.415. To how many decimal places do they agree?", [
          c("Two", true, "Both values round to 1.41 to two decimal places, but they differ in the third decimal place."),
          c("Three", false, "To three decimal places they are 1.414 and 1.415, which differ in the last digit."),
          c("One", false, "They agree to two decimal places, not only one; both round to 1.41."),
          c("Four", false, "They differ in the third decimal place, so they do not agree to four places."),
        ]),
      },
    ],
    summary: [
      "Can you rearrange an equation as x = g(x) and explain what a fixed point is?",
      "Can you carry out an iteration from a starting value and record each step?",
      "Can you tell convergence from divergence or oscillation by watching the gaps?",
      "Can you check an approximation in the original equation and report it to the required accuracy?",
    ],
  },

  "number-bases": {
    hook:
      "A computer stores the number 11 as 1011. Those four digits are not a count of ones; each one marks a place value of 8, 4, 2 or 1. How does a different base change what a digit is worth?",
    why:
      "A number base is place value with a different multiplier. Once that is clear, conversion is not a set of tricks. Going one way, you expand the number in powers of the base; going the other way, you divide again and again and keep the remainders. Binary is base 2 and hexadecimal is base 16.",
    sections: [
      {
        heading: "Every base is place value",
        paragraphs: [
          "A base tells you how many symbols a counting system uses. Base ten has ten digits, 0 to 9; base two has just 0 and 1; base sixteen needs sixteen symbols, so it borrows the letters A to F for ten through fifteen. Base eight uses the digits 0 to 7. Whichever base you pick, the place value rule is the same: a digit is worth its face value times its column value, and the columns grow by a factor of the base each time you step left.",
          "In base two, the right-hand columns are worth 1, 2, 4, 8 and 16. Take the numeral 1011 with a small 2 after it; that small 2 is a subscript and names the base. The columns with a 1 switched on are 8, 2 and 1, while the 4 column holds a 0 and adds nothing. Total those values to get eleven. Never read 1011 as one thousand and eleven here; check the base before you read any digits.",
        ],
        keyTerms: ["base", "place value", "subscript", "column"],
        question: "What is 101₂ in base ten?",
        choices: [
          c("5", true, "The places are 4, 2 and 1, so 101₂ = 4 + 0 + 1 = 5."),
          c("101", false, "This reads the digits as a decimal number and ignores the base 2 subscript."),
          c("3", false, "This adds 1 and 2 instead of 4 and 1. The places are 4, 2 and 1, so 101₂ = 5."),
          c("10", false, "This treats 101₂ as ten. The places are 4, 2 and 1, giving 5."),
        ],
        why: "The places are 4, 2 and 1, so 101₂ = 4 + 0 + 1 = 5.",
        rule: "In base b, each place is a power of b, and a digit is worth its face value times its place value.",
        formula: {
          notation: "1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11\n2A₁₆ = 2×16 + 10×1 = 42\n132₅ = 1×25 + 3×5 + 2 = 42",
          meaning: "The subscript names the base. Each place is a power of that base, starting from 1 on the right.",
          example: "For 1011₂, the places from the right are 1, 2, 4 and 8. The 1s sit in the 8, 2 and 1 columns, so 1011₂ = 8 + 2 + 1 = 11.",
        },
        quickGo: q("What is 1101₂ in base ten?", [
          c("13", true, "1101₂ = 8 + 4 + 0 + 1 = 13."),
          c("11", false, "This uses 1011₂, not 1101₂. The places give 8 + 4 + 1 = 13."),
          c("14", false, "This uses the 2 column instead of the 1 column. 1101₂ = 8 + 4 + 1 = 13."),
          c("26", false, "This doubles 13. The base-ten value of 1101₂ is 13."),
        ]),
      },
      {
        heading: "Expanding goes one way. Division goes the other",
        paragraphs: [
          "Going the other way means writing a base-ten number in a new base. Divide the number by that base and note the remainder; the remainder is the least significant digit. Divide the quotient again and record the next remainder, and keep going until the quotient reaches zero. The remainders, read from the last one back to the first, spell the numeral.",
          "Let us use 42 and base two. 42 ÷ 2 = 21 with remainder 0; 21 ÷ 2 = 10 with remainder 1; 10 ÷ 2 = 5 with remainder 0; 5 ÷ 2 = 2 with remainder 1; 2 ÷ 2 = 1 with remainder 0; 1 ÷ 2 = 0 with remainder 1. Read upward: 101010. Expanding it back gives 32 + 8 + 2 = 42.",
          "Try base five with the same number, 42. 42 ÷ 5 = 8 with remainder 2; 8 ÷ 5 = 1 with remainder 3; 1 ÷ 5 = 0 with remainder 1. Read upward: 132. Check it by expanding: 1 × 25 + 3 × 5 + 2 = 42. Changing the base never changes the number; it only changes the symbols used to write it.",
        ],
        keyTerms: ["remainder", "quotient", "least significant digit", "expand"],
        question: "When converting 13 to base 2, what is the first remainder?",
        choices: [
          c("1", true, "13 ÷ 2 = 6 remainder 1, so the first remainder is 1."),
          c("0", false, "13 is odd, so dividing by 2 leaves remainder 1, not 0."),
          c("6", false, "6 is the quotient, not the remainder. 13 ÷ 2 = 6 remainder 1."),
          c("2", false, "2 is the base, not the remainder. 13 ÷ 2 leaves remainder 1."),
        ],
        why: "13 ÷ 2 = 6 remainder 1, so the first remainder is 1.",
        rule: "To convert from base ten, divide repeatedly by the new base and read the remainders upward.",
        formula: {
          notation: "42 ÷ 2: remainders 0, 1, 0, 1, 0, 1 ⇒ 101010₂\n42 ÷ 5: remainders 2, 3, 1 ⇒ 132₅\ncheck: 1×25 + 3×5 + 2 = 42\nread remainders from last to first",
          meaning: "Each remainder is the next digit from the right. The first remainder is the least significant digit, so read the list upward.",
          example: "For 42 in base two, the remainders 0, 1, 0, 1, 0, 1 read upward give 101010₂, which expands to 32 + 8 + 2 = 42.",
        },
        quickGo: q("What is 19 in base 2?", [
          c("10011₂", true, "19 = 16 + 2 + 1, so the binary numeral is 10011₂."),
          c("11001₂", false, "11001₂ = 16 + 8 + 1 = 25, not 19. The correct numeral is 10011₂."),
          c("10001₂", false, "10001₂ = 16 + 1 = 17, not 19. The correct numeral is 10011₂."),
          c("10101₂", false, "10101₂ = 16 + 4 + 1 = 21, not 19. The correct numeral is 10011₂."),
        ]),
      },
      {
        heading: "Hexadecimal is shorthand for four bits",
        paragraphs: [
          "Sixteen is two to the fourth power, which is why one hexadecimal digit matches exactly four binary digits. A single binary digit is called a bit. Split a binary numeral into groups of four, starting from the right-hand end; if the leftmost group is short, pad it with leading zeros. Convert each group separately using the sixteen four-bit patterns. 1010 1010 becomes AA, and 1111 0000 becomes F0. Eight bits make a byte, so two hex digits describe one byte.",
          "Grouping must begin at the right, where the ones column sits, because that least significant group sets the ones digit of the hex numeral. Padding on the left adds nothing to the value, while padding on the right would multiply the whole number by a power of two. A leading zero inside a four-bit group still keeps its place; dropping it would change 0011 from three into a one-bit value. Treat every group as four columns, even when some hold zeros.",
        ],
        keyTerms: ["hexadecimal", "bit", "byte", "leading zeros"],
        question: "What is 1111₂ in hexadecimal?",
        choices: [
          c("F", true, "1111₂ = 8 + 4 + 2 + 1 = 15, and 15 is written F in hexadecimal."),
          c("E", false, "E is 14 in hexadecimal. 1111₂ = 15, which is F."),
          c("15", false, "This is the decimal value. In hexadecimal, 15 is written F."),
          c("1F", false, "This adds an extra digit. 1111₂ is a single hex digit, F."),
        ],
        why: "1111₂ = 8 + 4 + 2 + 1 = 15, and 15 is written F in hexadecimal.",
        rule: "One hexadecimal digit represents four bits, because 16 = 2⁴; group binary digits in fours from the right.",
        formula: {
          notation: "16 = 2⁴ ⇒ 1 hex digit = 4 bits\n1010 1010 = AA\n1111 0000 = F0\n0110 = 6\nC3 = 1100 0011\n8 bits = 1 byte = 2 hex digits",
          meaning: "Each group of four binary digits becomes one hexadecimal digit. Group from the right and pad the leftmost group with leading zeros.",
          example: "For 1010 1100, the groups are 1010 = A and 1100 = C, so the hexadecimal numeral is AC.",
        },
        quickGo: q("What is 1011 0110 in hexadecimal?", [
          c("B6", true, "1011₂ = 11 = B and 0110₂ = 6, so the hexadecimal numeral is B6."),
          c("6B", false, "This reverses the groups. 1011 is B and 0110 is 6, giving B6."),
          c("116", false, "This reads the groups as decimal numbers. 1011₂ is B and 0110₂ is 6."),
          c("B3", false, "0110₂ = 6, not 3. The correct hexadecimal numeral is B6."),
        ]),
      },
    ],
    summary: [
      "Can you explain place value in any base and expand a numeral into base ten?",
      "Can you convert a base-ten number into another base by repeated division?",
      "Can you read remainders upward and check the result by expanding?",
      "Can you convert between binary and hexadecimal by grouping four bits?",
    ],
  },

  "circle-geometry-adv": {
    hook:
      "Two chords cross inside a circle. Multiply the two parts of one chord, then do the same for the other. Why do the two products match, even when the chords differ in length?",
    why:
      "People often learn the advanced circle theorems as separate facts, then cannot tell which one a diagram needs. The shared idea is similarity: triangles made by chords and tangents share angles, so their sides are in proportion. The product rules are those ratios written without fractions.",
    sections: [
      {
        heading: "Two chords that cross inside the circle",
        paragraphs: [
          "Two chords AB and CD cross at P inside the circle. Join the four endpoints to make two triangles. Those triangles share two angles, so they are similar, and their sides are in proportion. Cross-multiplying that proportion gives PA × PB = PC × PD. The rule works for any two chords, even when they are not perpendicular, and it works with a diameter as well.",
          "Measure each part from the crossing point P. The whole chord is 10 cm; one part is 4 cm, so the other part is 6 cm. The usual arithmetic error is mixing a whole chord with a part. Label both parts at P before you substitute, and then the product on each chord is safe.",
        ],
        keyTerms: ["chords", "similar", "proportion", "crossing point"],
        question: "Two chords cross at P. PA = 3 cm, PB = 8 cm and PC = 4 cm. What is PD?",
        choices: [
          c("6 cm", true, "PA × PB = PC × PD gives 3 × 8 = 4 × PD, so PD = 24/4 = 6 cm."),
          c("5 cm", false, "This subtracts 3 from 8. The rule multiplies: 3 × 8 = 4 × PD gives 6 cm."),
          c("12 cm", false, "This doubles 6. The product 3 × 8 = 24 gives PD = 24 ÷ 4 = 6 cm."),
          c("2 cm", false, "This divides 8 by 4. The rule gives 3 × 8 = 4 × PD, so PD = 6 cm."),
        ],
        why: "PA × PB = PC × PD gives 3 × 8 = 4 × PD, so PD = 24/4 = 6 cm.",
        rule: "When two chords cross inside a circle, the products of their parts are equal: PA × PB = PC × PD.",
        formula: {
          notation: "PA × PB = PC × PD\nPA = 4, PB = 6, PC = 3\n4 × 6 = 3 × PD ⇒ 24 = 3 × PD ⇒ PD = 8\ncheck: 3 × 8 = 24",
          meaning: "Each chord is split into two parts at the crossing point. The product of the parts is the same for both chords.",
          example: "For chords crossing at P with PA = 4 cm, PB = 6 cm and PC = 3 cm, PD = 24 ÷ 3 = 8 cm.",
        },
        quickGo: q("Two chords cross at P. PA = 5 cm, PB = 6 cm and PC = 2 cm. What is PD?", [
          c("15 cm", true, "5 × 6 = 2 × PD, so 30 = 2 × PD and PD = 15 cm."),
          c("11 cm", false, "This adds 5 and 6. The rule multiplies: 5 × 6 = 2 × PD gives 15 cm."),
          c("30 cm", false, "This is the product 5 × 6. It must be divided by PC = 2, giving 15 cm."),
          c("3 cm", false, "This divides 6 by 2. The rule gives 5 × 6 = 2 × PD, so PD = 15 cm."),
        ]),
      },
      {
        heading: "A tangent and a secant from the same point",
        paragraphs: [
          "A tangent from P touches the circle at one point, T. A secant from P cuts the circle at A and B, with A nearer P. Then PT² = PA × PB. Here PA is the outside part and PB is the whole secant. The square appears because the tangent counts twice in the similarity. The product uses the whole secant, not only the piece outside the circle.",
          "The outside part is 4 cm and the whole secant is 9 cm, so the product is 36 and the tangent is 6 cm, because 6 × 6 = 36. Using 4 × 5 would multiply the outside part by the inner chord only; that gives 20, and the square root is not a whole number.",
        ],
        keyTerms: ["tangent", "secant", "outside part", "whole secant"],
        question: "From P, a tangent PT and a secant PAB are drawn. PA = 3 cm and AB = 5 cm. What is PT?",
        choices: [
          c("√24 cm", true, "PB = 3 + 5 = 8 cm, so PT² = 3 × 8 = 24 and PT = √24 cm."),
          c("√15 cm", false, "This uses PA × AB = 3 × 5. The theorem uses the whole secant PB = 8, giving √24 cm."),
          c("4 cm", false, "This squares to 16, not 24. PT² = 3 × 8 = 24, so PT = √24 cm."),
          c("8 cm", false, "This is the whole secant PB, not the tangent. PT² = 3 × 8 = 24, so PT = √24 cm."),
        ],
        why: "PB = 3 + 5 = 8 cm, so PT² = 3 × 8 = 24 and PT = √24 cm.",
        rule: "A tangent squared equals the outside part times the whole secant: PT² = PA × PB.",
        formula: {
          notation: "PT² = PA × PB\nPA = 4, PB = 9 ⇒ PT² = 4 × 9 = 36 ⇒ PT = 6\nPB = PA + AB\nwrong: 4 × 5 = 20 uses the outside part times the inner chord, not the whole secant",
          meaning: "The tangent squared equals the outside part multiplied by the whole secant from the same external point.",
          example: "For PA = 4 cm and AB = 5 cm, PB = 9 cm, so PT² = 4 × 9 = 36 and PT = 6 cm.",
        },
        quickGo: q("From P, a tangent PT and a secant PAB are drawn. PA = 5 cm and AB = 4 cm. What is PT?", [
          c("√45 cm", true, "PB = 5 + 4 = 9 cm, so PT² = 5 × 9 = 45 and PT = √45 cm."),
          c("√20 cm", false, "This uses PA × AB = 5 × 4. The theorem uses the whole secant PB = 9, giving √45 cm."),
          c("√9 cm", false, "This uses the whole secant 9 alone instead of multiplying by PA = 5. The product is 45, giving √45 cm."),
          c("9 cm", false, "This is the whole secant PB, not the tangent. PT² = 45, so PT = √45 cm."),
        ]),
      },
      {
        heading: "The angle at the centre is twice the angle at the edge",
        paragraphs: [
          "Two points A and B on a circle subtend an angle at the centre. They subtend another angle at a point on the rest of the circle. The centre angle is twice the edge angle, because both angles stand on the same arc AB. If the centre angle is 80°, the edge angle is 40°, and the rule holds for every point on that arc.",
          "A special case is the angle in a semicircle. The centre angle is then 180°, so the edge angle is 90°. That is the reason a triangle with a diameter as its longest side has a right angle.",
        ],
        keyTerms: ["centre angle", "edge angle", "same arc", "semicircle"],
        question: "An angle at the centre is 120°. What is the angle at the edge on the same arc?",
        choices: [
          c("60°", true, "The centre angle is twice the edge angle, so the edge angle is 120° ÷ 2 = 60°."),
          c("120°", false, "This repeats the centre angle. The edge angle is half of it, 60°."),
          c("240°", false, "This doubles the centre angle. The edge angle is half, 60°."),
          c("30°", false, "This quarters the centre angle. The edge angle is half, 60°."),
        ],
        why: "The centre angle is twice the edge angle, so the edge angle is 120° ÷ 2 = 60°.",
        rule: "The angle at the centre is twice the angle at the edge when both stand on the same arc.",
        formula: {
          notation: "centre angle = 2 × edge angle\ncentre 80° ⇒ edge 40°\ncentre 180° ⇒ edge 90° (angle in a semicircle)\ncentre 120° ⇒ edge 60°",
          meaning: "Both angles stand on the same arc AB. The centre angle is double the edge angle, and a diameter gives a right angle at the edge.",
          example: "If ∠ACB = 28° on the major arc AB, then ∠AOB = 2 × 28° = 56° at the centre.",
        },
        quickGo: q("An angle at the edge on the same arc as a 150° centre angle is what size?", [
          c("75°", true, "The edge angle is half the centre angle: 150° ÷ 2 = 75°."),
          c("150°", false, "This repeats the centre angle. The edge angle is half of it, 75°."),
          c("300°", false, "This doubles the centre angle. The edge angle is half, 75°."),
          c("30°", false, "This divides 150° by 5 instead of 2. The edge angle is 75°."),
        ]),
      },
      {
        heading: "A cyclic quadrilateral has opposite angles that add to 180°",
        paragraphs: [
          "Every corner of a cyclic quadrilateral sits on one circle. Each pair of opposite angles adds to 180°. If one angle is 95°, the angle opposite it is 85°. The rule finds an angle from one fact, but check the pairing first: opposite means across the shape, not next to it.",
          "The reason uses the centre angle. Each opposite angle is half of its own arc, and the two arcs together make the whole circle, so the two halves add to 180°.",
        ],
        keyTerms: ["cyclic quadrilateral", "opposite angles", "arc", "circle"],
        question: "A cyclic quadrilateral has one angle of 110°. What is the opposite angle?",
        choices: [
          c("70°", true, "Opposite angles in a cyclic quadrilateral add to 180°, so 180° − 110° = 70°."),
          c("110°", false, "This repeats the given angle. Opposite angles add to 180°, giving 70°."),
          c("90°", false, "This assumes a right angle. Opposite angles add to 180°, giving 70°."),
          c("180°", false, "This is the sum of the pair, not the opposite angle. 180° − 110° = 70°."),
        ],
        why: "Opposite angles in a cyclic quadrilateral add to 180°, so 180° − 110° = 70°.",
        rule: "Opposite angles of a cyclic quadrilateral add to 180°.",
        formula: {
          notation: "cyclic quadrilateral: opposite angles sum to 180°\n95° + 85° = 180°\n110° + 70° = 180°\nreason: each angle is half its arc; the two arcs make 360°",
          meaning: "Each pair of opposite angles is supplementary. The two arcs they stand on together make the whole circle.",
          example: "If one angle of a cyclic quadrilateral is 95°, the angle opposite it is 180° − 95° = 85°.",
        },
        quickGo: q("A cyclic quadrilateral has angles 75° and 100° next to each other. What is the angle opposite the 75° angle?", [
          c("105°", true, "The angle opposite 75° is 180° − 75° = 105°; the 100° angle is adjacent to it."),
          c("80°", false, "This subtracts 100° from 180°, which gives the angle opposite 100°, not 75°."),
          c("75°", false, "This repeats the given angle. The opposite angle is 180° − 75° = 105°."),
          c("125°", false, "This adds 50° to 75° instead of subtracting 75° from 180°. The opposite angle is 105°."),
        ]),
      },
      {
        heading: "The alternate segment, equal tangents and a chain of reasons",
        paragraphs: [
          "A tangent and a chord meet at the point of contact. The angle between them equals the angle in the alternate segment, which lies on the other side of the chord. The rule turns a tangent angle into a circle angle. Two tangents from one external point are equal in length, so their triangle is isosceles.",
          "A longer problem chains these steps. Move an angle with the alternate segment rule, mark the isosceles triangle made by the equal tangents, then use the angle sum of the triangle. Write the name of the theorem beside each step. A correct number with no reason is not a full answer, and a named reason also makes a wrong turn easy to spot.",
        ],
        keyTerms: ["alternate segment", "point of contact", "isosceles", "angle sum"],
        question: "Two tangents PA and PB meet at P with angle APB = 50°. What is angle PAB?",
        choices: [
          c("65°", true, "PA = PB makes triangle APB isosceles, so the base angles are (180° − 50°) ÷ 2 = 65°."),
          c("50°", false, "This repeats the angle at P. The base angles are (180° − 50°) ÷ 2 = 65°."),
          c("90°", false, "This assumes a right angle. The base angles are (180° − 50°) ÷ 2 = 65°."),
          c("130°", false, "This subtracts 50° from 180° without halving. Each base angle is 65°."),
        ],
        why: "PA = PB makes triangle APB isosceles, so the base angles are (180° − 50°) ÷ 2 = 65°.",
        rule: "The tangent-chord angle equals the angle in the alternate segment, and tangents from one external point are equal.",
        formula: {
          notation: "tangent-chord angle = angle in the alternate segment\nPA = PB ⇒ triangle APB is isosceles\nangle APB = 40° ⇒ base angles = (180° − 40°)/2 = 70°\nangle PAB = 70° = alternate segment angle",
          meaning: "The alternate segment rule moves an angle between a tangent and a chord. Equal tangents give an isosceles triangle, so the base angles match.",
          example: "For two tangents PA and PB with angle APB = 40°, triangle APB is isosceles, so angle PAB = (180° − 40°) ÷ 2 = 70°. The alternate segment angle is also 70°.",
        },
        quickGo: q("Two tangents PA and PB meet at P with angle APB = 80°. What is angle PAB?", [
          c("50°", true, "PA = PB makes the triangle isosceles, so the base angles are (180° − 80°) ÷ 2 = 50°."),
          c("80°", false, "This repeats the angle at P. The base angles are (180° − 80°) ÷ 2 = 50°."),
          c("100°", false, "This subtracts 80° from 180° without halving. Each base angle is 50°."),
          c("40°", false, "This halves 80°. The base angles are (180° − 80°) ÷ 2 = 50°."),
        ]),
      },
    ],
    summary: [
      "Can you use the intersecting-chords theorem to find a missing chord part?",
      "Can you use the tangent-secant theorem with the whole secant?",
      "Can you apply the centre-angle, semicircle and cyclic-quadrilateral angle rules?",
      "Can you use the alternate segment theorem and equal tangents, naming a reason at each step?",
    ],
  },

  "logic-maths": {
    hook:
      "A website promises free delivery to members. When is that promise broken? Only when a member does not get free delivery. A non-member who gets free delivery does not break it. Why does an implication fail in just one case?",
    why:
      "Logic turns everyday words into rules with exact truth conditions. AND, OR and NOT work like intersection, union and complement, so set diagrams and truth tables support each other. Implication is the one that surprises people: it fails only when the premise is true and the conclusion is false.",
    sections: [
      {
        heading: "Propositions and the basic connectives",
        paragraphs: [
          "A proposition is a sentence we can call true or false. “The bus is late” counts as one; “Is the bus late?” does not, and neither does “Wait there”. Joining two propositions with connectives builds a compound proposition. AND says both parts hold, OR says at least one part holds and allows both, and NOT flips whatever value the statement had.",
          "A truth table lists every possible input combination and then works out the result for each row. Two propositions produce four rows, in a fixed order such as TT, TF, FT, FF. These connectives mirror set operations you already know: AND matches intersection, OR matches union, and NOT matches the complement. Three inputs double the row count to eight, and every extra input doubles the table again.",
        ],
        keyTerms: ["proposition", "compound proposition", "connectives", "truth table"],
        question: "Which sentence is a proposition?",
        choices: [
          c("The bus is late", true, "A proposition can be called true or false; a question or command cannot."),
          c("Is the bus late?", false, "This is a question, so it cannot be called true or false."),
          c("Wait there", false, "This is a command, so it cannot be called true or false."),
          c("Please sit down", false, "This is a request, so it cannot be called true or false."),
        ],
        why: "A proposition can be called true or false; a question or command cannot.",
        rule: "A proposition is true or false; AND needs both, OR needs at least one, and NOT reverses the value.",
        formula: {
          notation: "P AND Q true only when both are true\nP OR Q true when at least one is true\nNOT P true when P is false\n2 inputs ⇒ 4 rows; 3 inputs ⇒ 8 rows",
          meaning: "AND matches intersection, OR matches union, and NOT matches complement. A truth table lists every input combination.",
          example: "For P true and Q false, P AND Q is false and P OR Q is true. The two connectives differ on that row.",
        },
        quickGo: q("How many rows does a truth table with four propositions have?", [
          c("16", true, "Each proposition doubles the rows, so four inputs give 2⁴ = 16 rows."),
          c("8", false, "This is the count for three propositions. Four propositions give 2⁴ = 16 rows."),
          c("4", false, "This is the count for two propositions. Four propositions give 16 rows."),
          c("32", false, "This is the count for five propositions. Four propositions give 16 rows."),
        ]),
      },
      {
        heading: "Implication has one false case",
        paragraphs: [
          "The conditional “if P then Q” is written P → Q. It fails in just one row: P true and Q false. Every other row counts as true, including both rows where P is false. The statement is not a claim that P causes Q; it says only that P true with Q false never happens. Some call those false-premise rows vacuously true. The test is always the same: look for the forbidden pair.",
          "Swapping the two halves gives the converse, Q → P, which is a new statement with its own truth conditions. “If the shape is a square, it is a rectangle” holds, but its converse claims that every rectangle is a square, and a long thin rectangle breaks that claim. Negating both halves and keeping their order gives the inverse, NOT P → NOT Q, which has the same truth values as the converse. The contrapositive negates both halves and also swaps them: NOT Q → NOT P. It always matches the original implication, row for row.",
        ],
        keyTerms: ["conditional", "converse", "inverse", "contrapositive"],
        question: "For P → Q, which row makes the implication false?",
        choices: [
          c("P true, Q false", true, "An implication fails only when the premise is true and the conclusion is false."),
          c("P false, Q true", false, "A false premise makes the implication vacuously true, not false."),
          c("P false, Q false", false, "A false premise makes the implication vacuously true, not false."),
          c("P true, Q true", false, "This row satisfies the implication, so it is true."),
        ],
        why: "An implication fails only when the premise is true and the conclusion is false.",
        rule: "P → Q is false only when P is true and Q is false; its contrapositive NOT Q → NOT P is equivalent.",
        formula: {
          notation: "P → Q false only when P true, Q false\nconverse: Q → P\ninverse: NOT P → NOT Q\ncontrapositive: NOT Q → NOT P\nP → Q ≡ NOT Q → NOT P",
          meaning: "The implication fails on one row only. The converse swaps the parts, the inverse negates both, and the contrapositive does both.",
          example: "“If it is a square, it has four sides” is true. Its converse, “if it has four sides, it is a square”, is false for a long thin rectangle.",
        },
        quickGo: q("“If a number is divisible by 4, it is even” is true. Which statement is its converse?", [
          c("If a number is even, it is divisible by 4", true, "The converse swaps premise and conclusion: if it is even, then it is divisible by 4."),
          c("If a number is not divisible by 4, it is not even", false, "This negates both parts without swapping, which is the inverse."),
          c("If a number is not even, it is not divisible by 4", false, "This negates and swaps, which is the contrapositive."),
          c("If a number is divisible by 4, it is not even", false, "This negates only the conclusion, not the converse."),
        ]),
      },
      {
        heading: "Truth tables test equivalence",
        paragraphs: [
          "Two compound propositions are logically equivalent when their output columns agree on every row. The check does not rely on intuition or a feeling. For instance, NOT (P AND Q) gives false only when both inputs are true, while (NOT P) OR (NOT Q) is false on that same row alone. The columns match exactly, so the two expressions are equivalent. This pair is known as one of De Morgan's laws. A single differing row would be enough to show they are not equivalent.",
          "Build both columns side by side in one table, keep the input order identical between the parts you compare, and label the output columns clearly so you compare values, not positions. When the columns agree, write one sentence saying what the match proves. A complete table covers every possible combination, so nothing is left untested. That completeness is why a truth table counts as a proof for finite cases, though it cannot replace an algebraic proof for infinitely many values.",
        ],
        keyTerms: ["logically equivalent", "De Morgan's laws", "output columns", "complete table"],
        question: "Which expression is equivalent to NOT (P OR Q)?",
        choices: [
          c("(NOT P) AND (NOT Q)", true, "Negating “P or Q” means neither holds, so both P and Q are false."),
          c("(NOT P) OR (NOT Q)", false, "This is the De Morgan form for NOT (P AND Q), not NOT (P OR Q)."),
          c("P AND Q", false, "This is P AND Q, which is true only when both hold; it is not equivalent to NOT (P OR Q)."),
          c("NOT P → Q", false, "This is an implication, not the negation of a disjunction."),
        ],
        why: "Negating “P or Q” means neither holds, so both P and Q are false.",
        rule: "Two propositions are logically equivalent when their truth-table output columns match on every row.",
        formula: {
          notation: "NOT (P AND Q) = (NOT P) OR (NOT Q)\nNOT (P OR Q) = (NOT P) AND (NOT Q)\ncheck all 4 rows: TT, TF, FT, FF\none differing row ⇒ not equivalent",
          meaning: "De Morgan's laws move a NOT inside a bracket and swap AND with OR. Matching output columns prove equivalence.",
          example: "NOT (P AND Q) is false only on the TT row. (NOT P) OR (NOT Q) is false on that same row alone, so the two columns match.",
        },
        quickGo: q("On which row is NOT (P AND Q) false?", [
          c("P true, Q true", true, "P AND Q is true only when both are true, so its negation is false only on that row."),
          c("P true, Q false", false, "P AND Q is false here, so NOT (P AND Q) is true."),
          c("P false, Q true", false, "P AND Q is false here, so NOT (P AND Q) is true."),
          c("P false, Q false", false, "P AND Q is false here, so NOT (P AND Q) is true."),
        ]),
      },
    ],
    summary: [
      "Can you identify propositions and evaluate AND, OR and NOT with truth tables?",
      "Can you explain why an implication is false only when the premise is true and the conclusion is false?",
      "Can you distinguish the converse, inverse and contrapositive of an implication?",
      "Can you use a truth table to prove logical equivalence, including De Morgan's laws?",
    ],
  },
};
