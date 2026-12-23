import type { AuthoredLesson } from "../../lesson-contract";

// BINARY DATA IS NOT A LIST OF UNITS. It is the first place a learner has to
// separate a PATTERN from the VALUE it represents: 1000 is not one thousand,
// and the same byte can be a number, a character or a colour channel depending
// on the encoding. The lesson makes place value and overflow the objects of
// study, then uses hexadecimal only as a readable shorthand for four bits.
export const COMPUTING_BINARY: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "binary-data",
  version: "1.0.0",
  subject: "computing",
  curriculum: {
    reference:
      "GCSE Computer Science, data representation: binary and denary conversion, binary addition, byte range, hexadecimal and character encoding",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Convert unsigned whole numbers between 8-bit binary and denary using place values, and check the result against the original value.",
      evidence:
        "The learner writes the powers of two above the bit positions and produces 156 = 1001 1100, not a pattern copied from a table.",
    },
    {
      statement:
        "Add two 8-bit binary patterns with carries, and explain why a result that needs a ninth bit does not fit in one byte.",
      evidence:
        "The learner shows each carry, distinguishes the four-bit result from the carry out, and states that eight bits hold 256 patterns rather than every whole number.",
    },
    {
      statement:
        "Explain why hexadecimal is used for human-readable binary and why a byte has two hexadecimal digits.",
      evidence:
        "The learner groups bits into nibbles, converts 1001 1100 to 9C, and states that the computer stores bits while hexadecimal is a notation for people.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["number-bases"],
    check: [
      {
        id: "d1",
        question: "In the denary number 452, what does the 4 contribute?",
        answer:
          "It contributes four hundreds, because its position is the hundreds column. The value of a digit depends on its position, not only on the digit itself.",
        targets: ["number-bases"],
      },
      {
        id: "d2",
        question: "What is 10³ as an ordinary denary number?",
        answer:
          "10³ = 10 × 10 × 10 = 1,000. In a base-10 positional system the third place to the left of the units is the thousands place.",
        targets: ["number-bases"],
      },
    ],
  },

  introduction: {
    hook:
      "A photo on a phone is not stored as a tiny picture. It is stored as a long pattern of ones and zeros. Each pixel adds numbers for red, green and blue. Each of those numbers is itself a pattern of bits. A text message works the same way. The computer does not store the letter or the colour. It stores patterns, plus a rule that says what they mean.",
    why:
      "A bit has exactly two states, written 0 and 1. Eight bits make a byte, and a byte has 256 patterns. Binary is positional. The rightmost bit is worth 1. The next is worth 2, then 4, then 8, and so on. So the pattern 1000 is eight, not a thousand. Hex packs four bits into one digit. That is why a byte takes two hex digits. Encoding adds the meaning. The same eight bits can be the number 65, the letter A, or one colour channel. This lesson keeps pattern, value and meaning apart. Mixing them up causes most data errors.",
  },

  explanation: [
    {
      heading: "A bit is one choice; a byte is eight of them",
      paragraphs: [
        "A bit has two states, 0 and 1. One bit tells two possibilities apart. Two bits tell four apart. Eight bits tell 256 apart, because 2 to the power 8 is 256. A byte is eight bits, so it holds 256 patterns. Those patterns usually stand for the numbers 0 to 255. Zero is one of them, which is why the largest is 255.",
        "The same pattern can mean different things. The byte 01000001 is 65. It is also the ASCII code for a capital A. A red channel at 255 is a bright red part of a pixel. The same byte could be a small number in a sum. The bits carry no meaning inside them. A rule, called an encoding, says how to read them.",
      ],
    },
    {
      heading: "Place value turns a bit pattern into a number",
      paragraphs: [
        "Write the place values above an eight-bit pattern: 128, 64, 32, 16, 8, 4, 2 and 1. Each place is a power of two. Multiply each bit by its place and add the results. In 1001 1100 the ones sit at 128, 16, 8 and 4. The value is 128 + 16 + 8 + 4, which is 156. The gap between nibbles is only for reading. It does not change the value.",
        "To go the other way, subtract the largest place that fits. Write a 1 there and keep the remainder. For 202, 128 fits and leaves 74. Then 64 fits and leaves 10. Then 8 fits and leaves 2, and 2 fits. The other places get 0, giving 1100 1010. Add the chosen places back at the end. That check catches a bit in the wrong column.",
      ],
    },
    {
      heading: "Addition carries left, and a fixed width can overflow",
      paragraphs: [
        "Binary addition uses the column method from denary. Start at the right. 0 + 0 is 0 and 1 + 0 is 1. When 1 + 1 gives 10, write 0 and carry 1 left. Three ones in a column give 11: write 1 and carry 1. The carry joins the next column's sum. It is not an extra number added at the end.",
        "An eight-bit register has eight columns. Add 1111 1111 (255) and 0000 0001 (1). The sum has a 1 in a ninth column and zeros in the first eight. If that carry is dropped, the stored byte reads 0000 0000. That is not the arithmetic answer. This is overflow: the true result needs more bits. A program must detect it, widen the type, or reject the value. It must not treat the wrapped byte as correct.",
      ],
    },
    {
      heading: "Hexadecimal is shorthand, and encoding supplies meaning",
      paragraphs: [
        "Four bits make 16 patterns, so one hex digit stands for one nibble. The digits are 0 to 9 and A to F. A is ten and F is fifteen. A byte is two nibbles, so it takes two hex digits. 1001 1100 becomes 9C. The processor does not store hex. It stores bit states. Hex is a short notation that helps a person read and copy long patterns. In Python, hex(15) returns the string 0xf. Slicing off the first two characters with [2:] leaves f, which is only one hex digit. Padding the digits to a fixed width of two keeps the leading zero: format(15, \"02X\") returns 0F, and format(156, \"02X\") returns 9C.",
        "Encoding is a separate choice. ASCII maps a small set of characters to numbers. Unicode maps a much larger set, across many writing systems. An image may store three bytes per pixel, for red, green and blue. A sound file stores samples of loudness over time. The bits are the same kind of thing each time. The encoding turns them into a letter, a colour or a sound. Change the encoding and the meaning changes, with no bit changed.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "value is the number converted; bits is the binary text; place is each power-of-two column; to_binary is the function returning eight bits. The code converts 156 into 128 + 16 + 8 + 4 using place values.",
      notation: `def to_binary(value):
    if value < 0 or value > 255:
        raise ValueError("one byte holds 0 to 255")
    bits = ""
    for place in (128, 64, 32, 16, 8, 4, 2, 1):
        if value >= place:
            bits = bits + "1"
            value = value - place
        else:
            bits = bits + "0"
    return bits

print(to_binary(156))`,
      caption:
        "Each place is a power of two (2 multiplied by itself repeatedly): 128, 64, 32, 16, 8, 4, 2, 1. A place that fits gives a 1 and is subtracted; the rest get 0, so 156 becomes 10011100.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "place is the power-of-two column and remainder is what is left after subtracting; result is the binary text built. The trace shows 156 becoming 10011100 as each place fits or does not fit.",
      notation:
        "place 128: 156 >= 128 -> bit 1, remainder 28 · place 64: 28 < 64 -> 0, remainder 28 · place 32: 28 < 32 -> 0, remainder 28 · place 16: 28 >= 16 -> 1, remainder 12 · place 8: 12 >= 8 -> 1, remainder 4 · place 4: 4 >= 4 -> 1, remainder 0 · place 2: 0 < 2 -> 0 · place 1: 0 < 1 -> 0 · result = 10011100",
      caption:
        "The trace records the remainder after each choice. Checking the final bits against the arithmetic shows whether a bit is in the wrong column.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "to_binary is the function converting a number to eight-bit binary text. The tests check 0, 156 and 255 as valid bytes, and check that 256 is refused.",
      notation:
        'to_binary(0) = "00000000" · to_binary(156) = "10011100" · to_binary(255) = "11111111" · to_binary(256) raises ValueError',
      caption:
        "Testing only 156 would pass if the function lost leading zeros or accepted 256. The boundary tests check both ends of a byte.",
    },
    {
      id: "r4",
      kind: "computing.debug",
      body:
        "value is the number 156 stored by the program. The first line prints hex 0x9c; the repair prints the same byte as two uppercase digits, 9C, using format instead of changing value.",
      notation: `value = 156
print(hex(value))            # 0x9c
print(format(value, "02X"))  # 9C`,
      caption:
        "The prefix and the letter case are display choices, not a different number. The repair changes the display format, not the value.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Convert the denary number 156 into an eight-bit binary pattern. Show how the place values are used.",
      steps: [
        {
          move: "Label the columns with the place values: 128, 64, 32, 16, 8, 4, 2 and 1.",
          why:
            "Binary is positional. The leftmost bit is worth 128 in a byte, not 10 or 100, so label the columns first.",
        },
        {
          move:
            "128 fits, so write 1 and subtract: 156 − 128 = 28. The places 64 and 32 are too big, so write 0 and 0.",
          why:
            "A place is used once or not at all. Subtracting it keeps the part still to be represented.",
        },
        {
          move:
            "16 fits into 28 and leaves 12. Then 8 leaves 4, and 4 leaves 0. The places 2 and 1 get 0.",
          why:
            "Each subtraction removes the part already shown by a 1. At zero, every remaining place is 0.",
        },
        {
          move:
            "Read the bits: 1001 1100. Check: 128 + 16 + 8 + 4 = 156.",
          why:
            "Adding the chosen places back is an independent check. It catches a bit in the wrong column.",
        },
      ],
      answer:
        "156 = 1001 1100. The ones are in the 128, 16, 8 and 4 columns; the other four bits are zero.",
    },
    {
      id: "w2",
      prompt:
        "Add the two eight-bit patterns 1011 0110 and 0010 1101. Show the carries and state whether the result overflows one byte.",
      steps: [
        {
          move:
            "Check in denary: 1011 0110 is 182 and 0010 1101 is 45. The sum is 227, below 256, so eight bits can hold it.",
          why:
            "A denary estimate tells you whether a carry out should appear. Without it, a missing carry looks valid.",
        },
        {
          move:
            "Add the right nibble: 0110 (6) + 1101 (13) = 19, which is 1 0011. Write 0011 and carry 1.",
          why:
            "Nineteen needs five bits, and only four belong here. The fifth bit is the carry, not a digit to drop.",
        },
        {
          move:
            "Add the left nibble with the carry: 1011 (11) + 0010 (2) + 1 = 14, which is 1110. No carry leaves the eighth bit.",
          why:
            "The lower carry is part of this sum. Leaving it out gives 1101, which is 13 and a wrong byte.",
        },
        {
          move:
            "Join the nibbles: 1110 0011. In denary that is 128 + 64 + 32 + 2 + 1 = 227, matching 182 + 45.",
          why:
            "Both checks verify the result. No ninth bit appeared, so the byte did not overflow.",
        },
      ],
      answer:
        "1011 0110 + 0010 1101 = 1110 0011, which is 227. The right nibble produced a carry of 1; the left nibble used it and produced no further carry.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The pattern 10 means ten, because the digits look like a decimal number.",
      whyItFails:
        "A digit's value comes from its place in that base. In binary the places are powers of two. So 10 means one 2 and zero 1s, which is two. In denary the same digits mean ten, because there the places are powers of ten.",
      correction:
        "Label the columns before you read a pattern. In a byte, 0000 0010 is two and 0000 1010 is ten. The digits alone do not give the value.",
      contrast: {
        wrong: "10 in binary is ten because the digits are 1 and 0",
        right: "10 in binary is 2, because the left digit is worth 2 and the right is worth 1",
      },
    },
    {
      id: "m2",
      belief: "Hexadecimal is the language the computer uses inside, so a program stores hex digits.",
      whyItFails:
        "The hardware stores bit states. Hex is a base-16 notation that packs four bits into one digit. It turns a byte into two characters instead of eight. The processor does not need hex; a person reads it.",
      correction:
        "Treat hex as a display and editing notation. Convert it back to nibbles to see the bits: 9C is 1001 1100. It is not a separate kind of storage.",
      contrast: {
        wrong: "The byte is stored as the characters 9C",
        right: "The byte is stored as eight bits; 9C is a compact way to write those bits",
      },
    },
    {
      id: "m3",
      belief: "An eight-bit byte can store 256, because 2 to the power 8 is 256.",
      whyItFails:
        "256 is the number of patterns, not the largest value. The patterns run from 0000 0000 (0) to 1111 1111 (255). Adding one to 255 needs a ninth bit. So 256 does not fit in one byte.",
      correction:
        "Count patterns and endpoints apart. n bits give 2 to the power n patterns. For unsigned numbers the largest is 2 to the power n minus 1. Eight bits give 256 patterns from 0 to 255.",
      contrast: {
        wrong: "eight bits can hold any value up to 256",
        right: "eight bits hold 256 patterns, representing 0 to 255",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Convert the binary pattern 1011 0110 into denary. Show the place values you use.",
      hint:
        "Start at the left with 128 and halve the place each time. Add only the places where the bit is 1.",
      answer:
        "1011 0110 = 128 + 32 + 16 + 4 + 2 = 182.",
      feedback: {
        correct:
          "You labelled the places with powers of two. You added only the chosen places, instead of reading the digits as denary.",
        incorrect:
          "The leftmost bit is worth 128, not 100. Check each 1 against its place before you add.",
      },
    },
    {
      id: "p2",
      prompt: "Convert 202 into an eight-bit binary pattern.",
      hint:
        "Subtract the largest power of two that fits. Then repeat with the remainder. Keep the leading zeros.",
      answer:
        "202 = 128 + 64 + 8 + 2, so the pattern is 1100 1010.",
      feedback: {
        correct:
          "You used the largest fitting places and kept all eight positions, including the trailing zero.",
        incorrect:
          "Start with 128 and subtract it, which leaves 74. Then 64 fits, and the last 10 comes from 8 and 2.",
      },
    },
    {
      id: "p3",
      prompt:
        "Add 1011 and 0110 in a four-bit register. Give the four-bit result and explain whether overflow occurred.",
      hint:
        "Add from the right. When a column gives 1 + 1, write 0 and carry 1. Does the last carry have a column in four bits?",
      answer:
        "1011 (11) + 0110 (6) = 10001 (17), which needs five bits. A four-bit register keeps 0001 and produces a carry out, so the stored result 0001 is not the true sum: overflow occurred.",
      feedback: {
        correct:
          "You kept the five-bit sum and the four-bit stored result apart. You named the dropped carry as overflow.",
        incorrect:
          "The sum is not 1001. Work from the right. 1 + 0 = 1. Then 1 + 1 gives 0 and carries 1. Then 0 + 1 + 1 gives 0 and carries 1. The last column carries out.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "code",
      prompt:
        "Write a Python function to_hex_byte(value). It returns exactly two upper-case hexadecimal digits for a whole number from 0 to 255. Reject values outside that range. State the output for 156 and for 10.",
      modelAnswer:
        'def to_hex_byte(value):\n    if value < 0 or value > 255:\n        raise ValueError("outside one byte")\n    digits = "0123456789ABCDEF"\n    high = value // 16\n    low = value % 16\n    return digits[high] + digits[low]\n\nprint(to_hex_byte(156))  # 9C\nprint(to_hex_byte(10))   # 0A',
      marking: [
        "Rejects negative values and values above 255 instead of silently truncating them.",
        "Uses the high nibble and low nibble, for example by dividing by 16 and taking the remainder.",
        "Maps the values 10 to 15 to A to F and always returns two digits, including a leading zero for 0A.",
        "States 9C for 156 and 0A for 10, and the tests cover at least one boundary value.",
      ],
      code: {
        starterCode:
          "def to_hex_byte(value):\n    return format(value, \"X\")\n\nprint(to_hex_byte(156))\nprint(to_hex_byte(10))",
        tests: [{
          name: "the byte is always two upper-case hexadecimal digits",
          expectedStdout: "9C\n0A",
        }],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "What is the denary value of the binary pattern 1001 0111?",
      modelAnswer: "151",
      marking: [
        "Uses the place values 128, 16, 4, 2 and 1.",
        "Adds the selected values to obtain 151, rather than treating the pattern as 1001 + 0111.",
      ],
      check: { accepted: ["151", "one hundred and fifty-one"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "1111 1111 + 0000 0001 cannot be stored correctly in one eight-bit byte. Explain why.",
      modelAnswer:
        "1111 1111 is 255, and adding 1 gives 256. The sum in binary is 1 0000 0000, which has a 1 in the ninth column. An eight-bit byte has no ninth column, so the carry out is lost if the result is stored there; this is overflow. The remaining eight bits are 0000 0000, which is 0, not 256.",
      marking: [
        "Identifies 1111 1111 as 255 and the sum as 256.",
        "Shows the result needs a ninth bit, or a carry out beyond the eight columns.",
        "Explains that discarding the carry gives the wrong value and names the event overflow.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Write 202 as two hexadecimal digits.",
      modelAnswer: "CA",
      marking: [
        "Splits 202 into the nibbles 1100 and 1010.",
        "Maps 1100 to C and 1010 to A, giving CA.",
      ],
      check: { accepted: ["CA", "ca", "0xCA", "0xca"] },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "A function returns hex(value)[2:].upper(). It gives F for 15 even though a byte must be written with exactly two hexadecimal digits. Identify the fault, explain why the leading zero is lost, and repair the formatting so 15 becomes 0F and 156 stays 9C.",
      modelAnswer:
        "hex(15) is '0xf', and slicing off '0x' leaves 'f'. The slice removes the prefix but does not pad the remaining digits, so a one-nibble value loses the leading zero that two-digit byte notation needs. Format with a width of two and zero padding: format(value, '02X'), or f'{value:02X}'. That gives 0F for 15 and 9C for 156 and keeps upper case.",
      marking: [
        "Identifies that hex() does not pad and the slice removes only the 0x prefix.",
        "Explains that a one-nibble value therefore has only one digit.",
        "Uses format(value, '02X') or an equivalent two-digit zero-padded format.",
      ],
    },
    {
      id: "a6",
      kind: "short-answer",
      prompt:
        "Add the two eight-bit patterns 0101 1100 and 0011 0110. Show the carry from the right nibble. Give the final byte. Check the result in denary.",
      modelAnswer:
        "The right nibble is 1100 (12) + 0110 (6) = 18, which is 1 0010; write 0010 and carry 1 into the left nibble. The left nibble is 0101 (5) + 0011 (3) + 1 = 9, which is 1001. The result is 1001 0010. In denary, 92 + 54 = 146, and 128 + 16 + 2 = 146. No ninth bit was produced, so the result fits in one byte.",
      marking: [
        "Shows the carry of 1 from the right nibble to the left nibble.",
        "Gives 1001 0010 as the eight-bit result.",
        "Checks with 92 + 54 = 146 and 128 + 16 + 2 = 146.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A light sensor is specified to send one eight-bit byte for each reading. On a very bright day it sends the value 300. Explain why the protocol cannot carry that reading. Say what a careless receiver might store instead. Say what the system should do about it.",
      whyItTransfers:
        "The lesson converts values in both directions and treats overflow as a boundary. Here the same boundary appears in a real protocol: the learner must decide whether 300 fits, work out the low eight bits, and choose a safe response rather than assuming the sensor is always right.",
      answer:
        "300 is greater than 1111 1111 (255), so it needs at least nine bits: 1 0010 1100. A receiver that keeps only the low eight bits would store 0010 1100, which is 44, and would report a much darker reading than the sensor measured. A safe system should detect the out-of-range value and reject it, clamp it with an explicit saturation flag, or use a wider field such as 16 bits. It should not silently accept the wrapped byte.",
      marking: [
        "States that 300 needs nine bits or is above the maximum unsigned byte value 255.",
        "Shows 300 in binary and identifies the low eight bits as 0010 1100 (44).",
        "Explains that discarding the ninth bit changes the meaning of the reading.",
        "Chooses a safe response: reject, flag saturation, or use a wider field.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "What are the place values of the eight bits in a byte, from left to right?",
      answer: "128, 64, 32, 16, 8, 4, 2 and 1.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why is a byte written as two hexadecimal digits?",
      answer:
        "Each hexadecimal digit represents four bits, and a byte has eight bits, so two hexadecimal digits represent the whole byte.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "How many different patterns can eight bits hold, and what is the largest unsigned whole number they can represent?",
      answer:
        "Eight bits hold 2⁸ = 256 patterns, representing the unsigned whole numbers 0 to 255. The largest is therefore 255, not 256.",
      when: "month-later",
    },
  ],

  summary: [
    "A bit has two states; eight bits form a byte with 2⁸ = 256 possible patterns, used for the unsigned values 0 to 255.",
    "Binary is positional: the place values are powers of two, so 1001 1100 is 128 + 16 + 8 + 4 = 156.",
    "Binary addition carries a 1 into the next column; a carry beyond the fixed width is overflow, and discarding it changes the value.",
    "Hexadecimal groups four bits into one digit, so a byte is two hexadecimal digits; encoding is the separate rule that gives a pattern meaning as text, colour or sound.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every code block is short enough to be read line by line, and the trace states each place value and remainder in words before the final bit string.",
    },
    {
      need: "dyslexia",
      alternative:
        "Code uses one statement per line, and place values are written as a left-to-right list rather than relying on spatial alignment alone.",
    },
    {
      need: "colour-vision",
      alternative:
        "Bit values are written as 0 and 1 and labelled in text; no step depends on colour highlighting or on distinguishing red from green.",
    },
    {
      need: "motor",
      alternative:
        "The lesson requires typing, not dragging or timed clicking; every code block can be copied into any Python environment and run without special hardware.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Written for OpenMind.",
      reproduction: "none",
      note:
        "All explanations, examples, practice, assessments and code in this lesson are original to OpenMind.",
    },
    {
      sourceId: "gcse-computing-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE computer science subject content for data representation.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-08",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
