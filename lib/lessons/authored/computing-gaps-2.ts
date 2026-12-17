import { defineGapLesson } from "./_gap-lesson";

// COMPUTING GAP BATCH 2 — security, storage and communication.
//
// The framework requires code, a trace and a test in each lesson. The code
// exercises here are small enough to run in the browser sandbox and observe one
// deterministic output; the reasoning is assessed separately in prose.

export const COMPUTING_CYBERSECURITY = defineGapLesson({
  conceptId: "cybersecurity",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, cyber security and digital systems",
    level: "Key Stage 4",
    note:
      "Scope cites the published computing subject content for threats, vulnerabilities and protective measures. All scenarios and programs are original.",
  },
  objectives: [
    {
      statement:
        "Distinguish a threat, a vulnerability and a defence, using a concrete system rather than a list of words.",
      evidence:
        "For a school account system, the learner names phishing as a threat, a reused password as a vulnerability, and two-factor authentication as a defence.",
    },
    {
      statement:
        "Explain why hashing is used for stored passwords while encryption is used for data that must be read again.",
      evidence:
        "The learner states that a hash is one-way and a correct password is checked by hashing the attempt, while encrypted data is reversible with the key.",
    },
    {
      statement:
        "Choose a proportionate defence for a stated attack and explain the residual risk it does not remove.",
      evidence:
        "The learner chooses input validation against injection and notes that it does not stop a phishing message from stealing a password.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["networks", "logic-maths"],
    check: [
      {
        id: "d1",
        question: "What does DNS do when a browser requests a website by name?",
        answer:
          "It resolves the human-readable domain name to an IP address the network can route packets to.",
        targets: ["networks"],
      },
      {
        id: "d2",
        question: "Why is an “and” condition false when only one of its parts is true?",
        answer:
          "Both inputs must be true for the conjunction to be true; one false input is enough to make the whole condition false.",
        targets: ["logic-maths"],
      },
    ],
  },
  introduction: {
    hook:
      "A pupil gets an email that looks like the school's password page. It asks them to sign in. The page passes the password to an attacker. Nobody broke into the school's server. Nobody cracked its encryption. The firewall did its job. The weak link was a person who trusted a link.",
    why:
      "Security is often taught as a word list. That list does not help when a message asks for a password. The useful model is a chain. An attacker wants something. They find a way in. The defender raises the cost or cuts the damage. Each control guards one link, and each control leaves a gap. Naming that gap is real security, not a poster.",
  },
  explanation: [
    {
      heading: "A threat needs a route into a system",
      paragraphs: [
        "A threat is anything that could cause harm. A phishing email is a threat. So is malware, or a person who finds a laptop left on a train. A vulnerability is the weakness that lets the threat succeed. A reused password is one. So is a program that trusts every typed character. A defence is a control that lowers the chance of harm or the damage. Keep the three words apart. Mixing them up produces advice that helps nobody.",
        "The route matters, because each control works at one place. A firewall filters traffic that crosses the network edge. It cannot see a pupil typing a password into a fake page. A fake page can live on the public internet. Two-factor authentication acts at the login step. It turns a stolen password into a useless one, most of the time. It cannot repair a server that hands out every record to anyone who asks. Draw the path from attacker to asset first. Then place each defence on that path.",
        "Least privilege is a cheap and powerful control. An account that may read one table cannot leak the other nine. Give staff the access level their job needs, and no more. A teacher does not need the payroll file. A part-time helper does not need every pupil's address. Logging is the other half of the idea. A late attack costs far more than one caught at the first strange login. Reading the log is part of the control. A log nobody opens gives no warning at all.",
      ],
    },
    {
      heading: "Hashing is a fingerprint; encryption is a locked box",
      paragraphs: [
        "A hash takes any input and returns a short value of fixed length. The same input gives the same value every time. A tiny change in the input gives a very different value. The function runs one way only, so you cannot work back to the input. A website stores the hash and throws the password away. At login it hashes the typed attempt and compares the two values. A stolen database then does not hand over the passwords. A quick hash is still easy to guess at scale. A slow hash with a random salt resists guessing much better.",
        "Encryption is a two-way transform. The right key locks the data, and the same kind of key opens it again. Use it for a file or message that somebody must read later. A key kept beside the ciphertext protects nothing. Sending scrambled bytes without protecting the key just moves the problem along. A hash cannot be reversed at all. That makes encryption a poor store for passwords. Whoever holds the key could read each stored password and log in as that user. Choose the tool from what the system must do next. Need the original back: encrypt. Need to compare a new attempt: hash.",
      ],
    },
    {
      heading: "Input is data until it is proved otherwise",
      paragraphs: [
        "Injection happens when a program treats typed input as instructions. A login form builds a query by pasting a name into it. A typed quote then changes the query's structure. The database can return every row instead of one. A longer blocklist of bad characters is not the repair. Attackers have many ways to encode a quote. Use a parameterised query instead. The value travels separately from the query text. Parameterisation removes the structural risk, and validation shapes the value. Output encoding is a second layer for text placed into a page.",
        "No single control removes every risk, so say what remains. Validation rejects malformed input. It does not stop a user typing a correct password into a fake site. Patching closes a hole that is already known. It does nothing about a flaw found tomorrow. A backup protects your data only if somebody has tried to restore it. A restore test takes an hour and can save a school. A good answer names the attack, the control and the risk left over.",
        "Finally, a control needs some way to report failure. Detection is a control of its own. A log that nobody reads is not detection. An alarm that nobody answers is not detection either. A backup that nobody has restored is not recovery. Security is a property of the whole system, not of any single tool. People, code and process each contribute a link. Attack the weakest link, and the whole chain gives way. Test that chain with real attacks and real users.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "password is the input text; password_problem is the function checking it. The function returns \"too short\" below 12 characters, asks for uppercase or a digit/symbol when missing, and returns \"ok\" otherwise.",
      notation:
        "def password_problem(password):\n    if len(password) < 12:\n        return \"too short\"\n    if password.lower() == password:\n        return \"add an uppercase letter\"\n    if password.isalpha():\n        return \"add a digit or symbol\"\n    return \"ok\"\n\nprint(password_problem(\"correcthorse\"))\nprint(password_problem(\"CorrectHorse7!\"))",
      caption:
        "Length is checked first because longer passwords are harder to guess. The function only states a password rule; it cannot stop someone tricking a user into giving the password away.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "The trace follows a phishing attack: a user types a password on a fake page, then an attacker tries to log in. It shows multi-factor authentication (MFA) blocks the login but cannot stop the fake page collecting the password.",
      notation:
        "step 1: attacker sends link -> user clicks\nstep 2: fake page collects password = true\nstep 3: attacker logs in -> MFA challenge -> access = denied\nstep 4: no MFA -> access = granted; server logs one new-country login",
      caption:
        "MFA blocks the stolen password at the login step, but it does not stop the fake page from collecting it. The trace shows the risk that remains.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "password_problem is the password-checking function; the tests check a too-short password, a valid password, and a long password missing uppercase. A test must also keep a valid long password working, because blocking every password is secure but useless.",
      notation:
        "assert password_problem(\"short\") == \"too short\"\nassert password_problem(\"CorrectHorse7!\") == \"ok\"\nassert password_problem(\"alllowercase1\") == \"add an uppercase letter\"\n# A rejected valid password is a denial of service against the user.",
      caption:
        "The long valid password matters as much as the attack case. A control that blocks everything is secure and useless, so both cases belong in the test.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A school stores pupils' passwords. Explain why it should store a salted password hash rather than an encrypted password.",
      steps: [
        {
          move: "The server only checks a login attempt. It never needs the original password.",
          why:
            "Verification is a yes or no comparison. Reversibility goes unused. Unused power becomes a liability when a key or database is stolen.",
        },
        {
          move: "Hash the attempt with the same salt, then compare the two hashes.",
          why:
            "The salt defeats precomputed tables. Two pupils with the same password then store different values. The comparison still works.",
        },
        {
          move: "Use a slow password hash, so guessing many candidates costs a lot.",
          why:
            "A fast general hash makes a stolen database cheap to attack. A password hash makes each guess costly, while a real login stays quick.",
        },
      ],
      answer:
        "Store a salted, slow hash. Verify by hashing the attempt, never by decrypting the original.",
    },
    {
      id: "w2",
      prompt:
        "A login form builds a user query by pasting the typed name into the SQL string. Explain the injection and one repair.",
      steps: [
        {
          move: "A typed quote can turn text into part of the SQL structure.",
          why:
            "Concatenation erases the boundary between the query and the data. The database cannot tell which quote the developer meant.",
        },
        {
          move: "Send the typed value as a parameter instead of pasting it.",
          why:
            "The database parses the query first, then treats the value as data. A quote in the value cannot change the structure.",
        },
        {
          move: "Check the expected shape and return a plain error. Do not rely on blocking bad characters.",
          why:
            "A blocklist is incomplete and can be bypassed by encoding. Parameterisation removes the structural risk; validation cuts bad input and error leakage.",
        },
      ],
      answer:
        "Use a parameterised query. Validation is a second layer, not a substitute for separating code from data.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Encryption and hashing are two words for the same protection.",
      whyItFails:
        "Encryption is reversible with a key, so data can be read later. A hash is one way, so it verifies a password without storing it. Encrypting passwords hands anyone with the key every password. Hashing a message destroys the message.",
      correction:
        "Ask what the system must do next. Recover the original: encrypt. Compare a new input with a stored fingerprint: hash. Pick from that purpose.",
      contrast: {
        wrong: "We encrypted the passwords, so even we cannot read them.",
        right: "We stored salted hashes, so we can verify a password without storing a reversible copy.",
      },
    },
    {
      id: "m2",
      belief: "A firewall is enough to keep a system secure.",
      whyItFails:
        "A firewall filters traffic at the boundary. It cannot stop a person typing a password into a fake site. It cannot stop a colleague installing malware. It cannot fix a broken permission check. Security covers the whole system, people and code.",
      correction:
        "Layer the controls and say what each one covers. A firewall, patches, least privilege, validation, MFA and backups guard different links. None replaces another.",
      contrast: {
        wrong: "We have a firewall, so phishing cannot affect us.",
        right: "The firewall filters traffic; MFA and user reporting reduce the chance a phished password becomes an account takeover.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A pupil uses the same password for school and a gaming site. The gaming site is breached. What is the vulnerability, and what defence would have limited the damage?",
      hint:
        "The attacker now holds a working password. What makes it work on the school account?",
      answer:
        "Password reuse is the vulnerability. A unique password per service, a password manager and MFA limit the damage. The stolen password alone would not open the school account.",
      feedback: {
        correct: "You separated the breach from the reuse that turned it into a school problem.",
        incorrect:
          "The breach is the threat event. Reuse is the weakness that spreads it. Unique passwords and MFA break the chain.",
      },
    },
    {
      id: "p2",
      prompt:
        "Why does a salted hash make a stolen password database harder to attack than an unsalted one?",
      hint: "What can an attacker precompute for common passwords? What does one unique salt do to that work?",
      answer:
        "A salt makes the same password hash differently for each user. An attacker cannot reuse one precomputed table. Each hash must be attacked on its own.",
      feedback: {
        correct: "You explained the salt as per-record uniqueness, not as a secret key.",
        incorrect:
          "A salt is stored beside the hash. Its job is to defeat precomputation and identical hashes, not to encrypt the password.",
      },
    },
    {
      id: "p3",
      prompt:
        "A school blocks every email from outside its domain. Name one security benefit and one serious cost.",
      hint: "Think of legitimate senders: parents, universities and exam boards.",
      answer:
        "It cuts some phishing. It also blocks legitimate outside mail. Users may move to personal accounts, where the school has less control. Without an allowlist the control is too blunt.",
      feedback: {
        correct: "You named a real benefit and a cost that changes how people work.",
        incorrect:
          "A block closes one route and blocks good senders too. People may then use a channel the school cannot see. Usability is part of the design.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "What is the one-way process called that stores a fingerprint of a password rather than the password itself?",
      modelAnswer: "hashing",
      marking: [
        "Names a one-way function, not encryption.",
        "Connects the stored value to verification rather than recovery.",
      ],
      check: { accepted: ["hashing", "hash", "a hash"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "What is the name of the attack that tricks a person into entering credentials on a fake page?",
      modelAnswer: "phishing",
      marking: [
        "Names the human-targeted deception rather than a software exploit.",
        "Recognises that the fake page can be separate from the real service.",
      ],
      check: { accepted: ["phishing", "a phishing attack"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A school's pupil records are exposed after a staff member uses the same password on a breached gaming site. The attacker logs in with that password and reaches the records. Label the threat and the vulnerability. Name one defence that would have interrupted the attack. Then name one residual risk that remains even after that defence.",
      modelAnswer:
        "The threat is the attacker or the credential-stuffing campaign. The vulnerability is password reuse combined with an account that has access to pupil records. A defence is a unique password plus multi-factor authentication: the stolen password alone would not grant access. Residual risk remains because MFA can be phished or a session can be stolen, and the account may still have more access than the task requires. Least privilege and monitoring reduce that remainder but do not remove it.",
      marking: [
        "Labels the threat, the vulnerability and a defence as distinct objects.",
        "Chooses a defence that interrupts the stated route, such as MFA or unique passwords.",
        "Names a residual risk that survives the defence, rather than claiming complete security.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A small charity can afford one major security change this year. Its laptop holds donor records, its staff reuse passwords, and its accounting software has a known unpatched vulnerability. Choose one change. Justify it by the risk it reduces. State one risk that remains after the change.",
      modelAnswer:
        "Patch the accounting software first if the known vulnerability is remotely exploitable and the software is exposed; a known hole is cheaper for an attacker to use than guessing a password. If the software is offline, a password manager plus MFA may reduce the more likely account-takeover route. In either case, residual risk remains: patching does not stop phishing or a stolen laptop, and MFA does not repair the unpatched software. The choice should name the attacker route and the remaining exposure, not simply list controls.",
      marking: [
        "Chooses one change and connects it to a specific attacker route.",
        "Justifies the choice by reduced risk, not by familiarity or cost alone.",
        "Names a residual risk that remains after the chosen change.",
      ],
    },
    {
      id: "a5",
      kind: "code",
      prompt:
        "Complete redact_password(record). It returns a copy of a dictionary with any password value replaced by \"[redacted]\". Do not mutate the caller's dictionary. Print the redacted record for {\"user\": \"ada\", \"password\": \"secret\"}.",
      modelAnswer:
        "Copy the dictionary first, then replace the password field in the copy and return it. Printing the result gives {'user': 'ada', 'password': '[redacted]'}. The original record still contains the password, which is the point of logging a redacted copy rather than the live object.",
      marking: [
        "Returns a copy rather than mutating the caller's dictionary.",
        "Replaces only the password value and keeps the other fields.",
        "Prints the expected redacted dictionary for the stated input.",
      ],
      code: {
        starterCode:
          "def redact_password(record):\n    # Return a safe copy; do not mutate the input.\n    return record\n\nprint(redact_password({\"user\": \"ada\", \"password\": \"secret\"}))\n",
        tests: [
          { name: "password is redacted in a copied record", expectedStdout: "{'user': 'ada', 'password': '[redacted]'}" },
        ],
      },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A small charity stores donor details on a laptop. It uses a strong login password but no backup, no encryption and no automatic updates. Rank two changes by risk reduced per pound spent, and name the residual risk that remains after both.",
      whyItTransfers:
        "The lesson's examples are school accounts and login forms. The charity changes the asset, the budget and the attacker's likely route, so the learner must reason about impact and cost rather than repeat a control list.",
      answer:
        "Enable automatic updates and encrypted backups first: patching closes known remote holes, and a backup restores data after ransomware or theft. Encryption protects a stolen laptop. Residual risk remains from phishing, weak staff judgement and a stolen backup key; training, MFA and an offline copy reduce but do not eliminate it.",
      marking: [
        "Chooses controls by the risk they reduce, not by familiarity.",
        "Explains both a preventive control and a recovery control.",
        "Names a residual risk that survives the chosen changes.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is the difference between a threat and a vulnerability?",
      answer:
        "A threat is something that can cause harm; a vulnerability is a weakness that the threat can exploit.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why is a password hash salted?",
      answer:
        "A unique salt makes identical passwords hash differently and defeats precomputed tables, so each stolen hash must be attacked separately.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What does parameterised SQL separate?",
      answer:
        "It separates the query's structure from the user-supplied values, so typed data cannot change the query.",
      when: "month-later",
    },
  ],
  summary: [
    "A threat needs a route to an asset; a vulnerability is the weakness on that route and a defence interrupts it.",
    "Hashing is one-way verification; encryption is reversible confidentiality with a key.",
    "Parameterised queries separate code from data and are stronger than a blocklist of characters.",
    "Every control leaves residual risk, so a security answer should name what it does not cover.",
  ],
});

export const COMPUTING_DATABASES = defineGapLesson({
  conceptId: "databases-sql",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, databases and structured query language",
    level: "Key Stage 4",
    note:
      "Scope cites the published computing subject content for data organisation and querying. The schema, queries and Python example are original.",
  },
  objectives: [
    {
      statement:
        "Read a relational schema and write a SELECT query that filters rows and chooses columns.",
      evidence:
        "Given a students table, the learner writes a query returning names for grades above 80 and explains which clause filters before the result is projected.",
    },
    {
      statement:
        "Explain the role of a primary key and a foreign key in keeping related tables consistent.",
      evidence:
        "The learner identifies the primary key of each table and explains that a foreign key must reference an existing row or be null, depending on the relationship.",
    },
    {
      statement:
        "Choose an index for a stated query and explain its read benefit and write cost.",
      evidence:
        "The learner proposes an index on a frequently filtered column and notes that inserts and updates must maintain it.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["dictionaries"],
    check: [
      {
        id: "d1",
        question: "What does a dictionary store, and how do you retrieve a value?",
        answer:
          "It stores key-value pairs; a value is retrieved by its key, usually with a lookup that returns a default when the key is absent.",
        targets: ["dictionaries"],
      },
      {
        id: "d2",
        question: "Why is a unique identifier useful when two records have the same name?",
        answer:
          "A unique identifier distinguishes the records even when their visible fields are identical, so an update or delete affects exactly one row.",
        targets: ["dictionaries"],
      },
    ],
  },
  introduction: {
    hook:
      "A school secretary needs every Year 10 pupil with an art grade above 80. The names and grades sit in one table. The tutor groups sit in another. A printout works for 200 pupils and fails for a national set. A query states the rows and columns once, and the database repeats it.",
    why:
      "A database is not a large spreadsheet. It splits different things into separate tables. Keys then link those tables together, and a query can combine them. SQL is the language of that request. Learn the shape of a query before the syntax. Which rows, which columns, which table, and in what order? That order explains why a filter can use an index.",
  },
  explanation: [
    {
      heading: "Tables, rows and keys",
      paragraphs: [
        "A relational database stores each kind of thing in its own table. A school database might hold a pupils table and a courses table. Each row of a table is called a record. Each column is called a field, and it has a data type. A grade field holds numbers, while a name field holds text. The database rejects any record that breaks those type rules. A primary key is one field, or a small set of fields. Its value is unique in every record. No primary key value may be empty.",
        "Some facts belong in one table only. Suppose a pupil moves house. If the address appeared on every enrolment record, every copy would need editing. A normalised design stores the address once, in the pupils table. An enrolment record then holds a pair of primary keys. One of those keys is a foreign key, which references a record in another table. The foreign key copies the primary key value it points at. So the database can refuse an enrolment whose pupil does not exist. That rule is called referential integrity.",
      ],
    },
    {
      heading: "A query has a logical order",
      paragraphs: [
        "A SQL query lists its clauses in a fixed written order. SELECT names the fields to return. FROM names the table that supplies the records. WHERE keeps only records that meet a condition. GROUP BY collects records that share a value. HAVING then filters whole groups. ORDER BY sorts the rows that remain. The database does not evaluate the clauses in that written order. It begins with FROM and WHERE, so filters act on stored rows first. That is why a WHERE condition cannot use an alias made in SELECT. A query states what you want, not how to fetch it. The database plans that work itself.",
        "A query can also combine two tables with a join. The join condition usually compares a foreign key with a primary key. An inner join returns only records that match on both sides. A left join keeps every record from the first table. Where no matching row exists, the other side shows null. So an inner join can silently drop a pupil who has no enrolments. The join type therefore changes which records appear in the answer. It does not just change how the answer looks. Joining two tables also avoids copying one table into the other.",
      ],
    },
    {
      heading: "Indexes trade write work for read speed",
      paragraphs: [
        "An index is a sorted structure built on one field. It can also span several fields in a fixed order. A book index works in the same way. You find the word, then jump to the page. A query that filters on an indexed field can jump straight to matching records. That avoids reading the whole table. The saving is largest when few records match the filter. Suppose a field has only two possible values. About half the table then matches, so a full scan may be cheaper. The database may ignore the index in that case.",
        "Indexes speed up reads and slow down writes. Every INSERT, UPDATE or DELETE must also update each index on that table. That work takes time and uses storage. A primary key is indexed automatically, because the database looks it up constantly. A field that few queries filter probably needs no extra index. The useful question is which queries matter enough to pay the write cost. This account assumes records sit in one unpartitioned table, which keeps it simple. Real databases spread data over disks, so the costs grow. Good design reviews the queries before adding an index.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "The query selects name and tutor_group from students, keeps rows with year_group 10 and art_grade above 80, and sorts by name ascending. It returns only those two named columns, so later table changes cannot add unexpected columns.",
      notation:
        "SELECT name, tutor_group\nFROM students\nWHERE year_group = 10 AND art_grade > 80\nORDER BY name ASC;",
      caption:
        "FROM chooses the students table; WHERE filters rows; SELECT keeps two columns; ORDER BY sorts them. The written order is not the order the database runs them, and naming the columns keeps later table changes out of the report.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "name and tutor are the student's name and tutor group text; course is the class text. The trace shows an inner join matching student number 7, giving Ada and Art; a left join keeps missing student 9 with name NULL.",
      notation:
        "students: (id=7, name=\"Ada\", tutor=\"10B\")\nenrolments: (student_id=7, course=\"Art\")\njoin on students.id = enrolments.student_id\nresult: (name=\"Ada\", course=\"Art\")\nmissing student 9 -> left join keeps the enrolment with name = NULL",
      caption:
        "An inner join would drop an enrolment with no matching student. A left join keeps it and shows the missing reference as NULL; the join type is part of the question.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "query is the function returning names that pass a grade test; tests check grade > 80, grade > 81 and grade = 80. Grade 80 is included by >= but excluded by >, so the boundary catches the error.",
      notation:
        "assert query(\"grade > 80\") == [\"Ada\", \"Ben\"]\nassert query(\"grade > 81\") == [\"Ben\"]\nassert query(\"grade = 80\") == [\"Cleo\"]\n# A grade exactly 80 is included by >= and excluded by >.",
      caption:
        "The boundary case separates a strict comparison from an inclusive one. A query can run without error and still answer the wrong question.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Write a query returning the names of Year 10 pupils with an art grade of at least 80, highest first.",
      steps: [
        {
          move: "Start with FROM students, because the rows come from one table.",
          why:
            "The database begins with the table. Naming it first keeps the row source apart from the columns the report shows.",
        },
        {
          move: "Filter with WHERE year_group = 10 AND art_grade >= 80.",
          why:
            "Both conditions must hold. The >= keeps a pupil exactly on the boundary. The earlier example used >, which drops that pupil.",
        },
        {
          move: "Project name and sort with ORDER BY art_grade DESC.",
          why:
            "The report wants names in grade order. Sorting after filtering avoids sorting rows that are then discarded.",
        },
      ],
      answer:
        "SELECT name FROM students WHERE year_group = 10 AND art_grade >= 80 ORDER BY art_grade DESC;",
    },
    {
      id: "w2",
      prompt:
        "Explain why an enrolment table stores student_id rather than the student's name and address.",
      steps: [
        {
          move: "The name and address describe the student, so they belong in students.",
          why:
            "Each fact needs one home. An address repeated in every enrolment makes copies that can disagree.",
        },
        {
          move: "The enrolment stores student_id as a foreign key to students.id.",
          why:
            "The key is small and stable. The database enforces that it names a real student, and a join rebuilds the name.",
        },
        {
          move: "An address change is then one update in students, not a search.",
          why:
            "Normalisation lowers the chance of an inconsistent record. The cost is a join, which is cheaper than repairing duplicated data.",
        },
      ],
      answer:
        "Store student_id as a foreign key; the student's details live once in the students table.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Selecting every column is always the safest query because it returns everything.",
      whyItFails:
        "Returning every column moves data the report does not need. It also ties the result to the table's current shape. A later column can appear in a report nobody reviewed. It blocks a covering index for a narrow query.",
      correction:
        "Name the columns the reader needs. The query's contract is then explicit. Less data moves. A schema change also cannot alter the output.",
      contrast: {
        wrong: "SELECT * FROM students;",
        right: "SELECT name, tutor_group FROM students;",
      },
    },
    {
      id: "m2",
      belief: "A primary key and a foreign key are the same thing in every table.",
      whyItFails:
        "A primary key identifies a row in its own table and cannot be null. A foreign key refers to a primary key in another table. It may be null when the link is optional. One column can play both roles when the link is one to one.",
      correction:
        "Ask which table owns the identity and which table refers to it. The owner holds the primary key. The other table holds the foreign key and its constraint.",
      contrast: {
        wrong: "enrolments.id is the foreign key because it is called id.",
        right: "enrolments.student_id is the foreign key; students.id is the primary key it references.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Which SQL clause filters individual rows before grouping?",
      hint: "It is not HAVING, which filters groups after a count.",
      answer: "WHERE filters rows before grouping. HAVING filters the groups afterwards.",
      feedback: {
        correct: "You separated row filtering from group filtering.",
        incorrect:
          "WHERE acts on rows before grouping. HAVING acts on the groups after a count. A row condition in HAVING can be slow or wrong.",
      },
    },
    {
      id: "p2",
      prompt:
        "A query joins students to enrolments with an inner join. A pupil with no enrolments disappears. Which join keeps that pupil?",
      hint: "Which table must survive even when the other side has no match?",
      answer:
        "A LEFT JOIN with students on the left keeps every pupil. The enrolment columns become null where no match exists.",
      feedback: {
        correct: "You kept the left table and accepted nulls on the missing side.",
        incorrect:
          "An inner join keeps matches only. A left join from students keeps the pupil and shows the absent enrolment as null.",
      },
    },
    {
      id: "p3",
      prompt:
        "Why can an index on a low-selectivity column fail to speed up a query?",
      hint: "How many rows still match when the column has two possible values?",
      answer:
        "If half the rows match, the database still reads much of the table. The index adds lookup work without narrowing the search. The optimiser may ignore it.",
      feedback: {
        correct: "You linked selectivity to the fraction of rows still to read.",
        incorrect:
          "An index earns its keep when it removes most rows. Two values leave too many matches, so a scan can be cheaper.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Which SQL clause filters rows before they are grouped or returned?",
      modelAnswer: "WHERE",
      marking: [
        "Names the row-level filter rather than HAVING.",
        "Places it before grouping in the logical order.",
      ],
      check: { accepted: ["WHERE", "where", "the WHERE clause"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "What kind of key uniquely identifies each row in its own table?",
      modelAnswer: "primary key",
      marking: [
        "Names the key that owns identity in the table.",
        "Distinguishes it from a foreign key that references another table.",
      ],
      check: { accepted: ["primary key", "a primary key"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "The students table has columns id, name, year_group, art_grade and tutor_group. Write one SQL query on it. Return the name and tutor group of every Year 9 pupil. Include only those whose art grade is below 60. Sort by name A–Z. The query must filter, project and sort, and must not select every column.",
      modelAnswer:
        "SELECT name, tutor_group FROM students WHERE year_group = 9 AND art_grade < 60 ORDER BY name ASC;",
      marking: [
        "Projects name and tutor_group rather than using SELECT *.",
        "Filters with WHERE year_group = 9 AND art_grade < 60, using the correct strict comparison.",
        "Orders by name ASC and uses valid SQL syntax.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "An enrolments table stores student_id and course_id. Explain why student_id is a foreign key. Say which table it references. Say what constraint the database can enforce about it.",
      modelAnswer:
        "student_id is a foreign key because it stores the primary key of a row in the students table. It references students.id. The database can enforce referential integrity: an enrolment cannot contain a student_id that does not exist in students, so the enrolment always points to a real pupil. If the relationship is optional it may be null; if it is required it must be present and valid.",
      marking: [
        "Identifies students.id as the referenced primary key.",
        "Explains referential integrity or the rejection of an enrolment with a missing student.",
        "Distinguishes the foreign key from the primary key instead of treating them as the same role.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "A table of 5,000,000 orders is often queried by customer_id and then sorted by created_at. Propose an index, explain why it helps this query, and name one cost it adds to inserts.",
      modelAnswer:
        "Create a composite index on (customer_id, created_at). The equality filter on customer_id narrows the rows, and the second column can supply the requested order for those rows, reducing a scan and sort. Every insert must also write an entry into the index, and updates to either column must maintain it, so write throughput and storage use increase. An index on created_at alone would not narrow by customer first; an index on customer_id alone would still need to sort the matching rows.",
      marking: [
        "Proposes an index that covers the filter and the sort, such as (customer_id, created_at).",
        "Explains the read benefit in terms of narrowing rows or avoiding a sort/scan.",
        "Names the insert or update cost and storage cost.",
      ],
    },
    {
      id: "a6",
      kind: "code",
      prompt:
        "Complete student_query(student_id). It returns a parameterised SQL query and its parameter tuple. Do not paste the id into the SQL string. Print the query and the parameters for id 7.",
      modelAnswer:
        "Return the SQL string with a placeholder and a tuple containing the id: (\"SELECT name FROM students WHERE id = ?\", (7,)). The database parses the query first and treats the tuple value as data, so the id cannot change the query structure.",
      marking: [
        "Uses a placeholder rather than string concatenation or an f-string for the id.",
        "Returns the parameter separately from the query text.",
        "Prints the query and the parameter tuple for id 7.",
      ],
      code: {
        starterCode:
          "def student_query(student_id):\n    # Return (sql, parameters), not a pasted SQL string.\n    return (\"\", ())\n\nquery, params = student_query(7)\nprint(query)\nprint(params)\n",
        tests: [
          { name: "query uses a placeholder and passes id 7 as data", expectedStdout: "SELECT name FROM students WHERE id = ?\n(7,)" },
        ],
      },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A national dataset has 40 million exam records. A report filters by subject and year, then groups by school. Explain which index you would add first. Say why column order matters in a composite index. Say what write cost the pipeline accepts.",
      whyItTransfers:
        "The lesson's queries are small enough to check by eye. The national report adds scale and a composite filter, so the learner must apply selectivity and index order rather than repeat a single-column example.",
      answer:
        "Index (subject, year) or (year, subject), putting the more selective equality filter first, then the other equality column; both are equality predicates, so the order mainly affects prefix reuse. The index lets the database find the matching records without scanning 40 million rows. Every insert and update maintains the index, so the nightly load becomes slower and uses more storage; that is the accepted cost.",
      marking: [
        "Proposes an index covering the filter columns, not an arbitrary column.",
        "Explains that a composite index is ordered and supports a left prefix.",
        "Names the write and storage cost of maintaining the index.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What does a WHERE clause do?",
      answer:
        "It filters individual rows before grouping or projection, keeping only rows whose condition is true.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is a foreign key?",
      answer:
        "A column that references a primary key in another table, enforcing that the relationship points to a real row.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why can an index make writes slower?",
      answer:
        "Every insert, update or delete must also update the index structure, which costs time and storage.",
      when: "month-later",
    },
  ],
  summary: [
    "A relational database stores entities in tables, identifies rows with primary keys and links tables with foreign keys.",
    "A query chooses rows with WHERE, columns with SELECT, related rows with JOIN and order with ORDER BY.",
    "An inner join drops unmatched rows; a left join preserves the left table and exposes missing matches as null.",
    "Indexes speed up selective reads but add write and storage cost, so they are chosen for real query patterns.",
  ],
});

export const COMPUTING_NETWORKS = defineGapLesson({
  conceptId: "networks",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, computer networks and the internet",
    level: "Key Stage 4",
    note:
      "Scope cites the published computing subject content for networks, protocols and packet switching. The trace and programs are original.",
  },
  objectives: [
    {
      statement:
        "Explain how a message is split into packets, addressed, routed and reassembled, naming the role of IP and TCP.",
      evidence:
        "The learner describes a packet carrying source and destination addresses, being routed hop by hop, and TCP using sequence numbers to restore order and request missing data.",
    },
    {
      statement:
        "Distinguish latency from bandwidth and choose which one explains a stated slow experience.",
      evidence:
        "The learner says a video call stutters because of latency and jitter, while a large download is slow because of limited bandwidth.",
    },
    {
      statement:
        "Trace a DNS lookup and an HTTP request from a browser to a server, naming the client-server boundary.",
      evidence:
        "The learner orders DNS resolution, TCP connection, HTTP request, server response and rendering, and identifies which steps run on the client.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["binary-data"],
    check: [
      {
        id: "d1",
        question: "Why is data sent over a network represented in binary?",
        answer:
          "Digital links carry discrete signals, so text, images and instructions are encoded as sequences of bits that the receiver can decode.",
        targets: ["binary-data"],
      },
      {
        id: "d2",
        question: "How many different bit patterns can one byte hold, and why does a fixed-width address need a defined number of bits?",
        answer:
          "One byte holds 2⁸ = 256 patterns, from 0000 0000 to 1111 1111. A fixed-width address field has a finite set of patterns, so its width determines how many addresses it can represent and where the field ends.",
        targets: ["binary-data"],
      },
    ],
  },
  introduction: {
    hook:
      "A message leaves a phone as one file. It reaches the server as many small packets. Some packets take a different route. One arrives late, and one is lost. The receiver still rebuilds the original message in the right order. The internet is not one wire to a site. It is many networks that pass addressed pieces along.",
    why:
      "Most explanations stop at “data travels in packets”. That is true and nearly useless alone. Packets work only because of the addressing, routing and rebuilding around them. This lesson keeps those jobs apart. IP moves a packet toward an address. TCP checks the stream is complete and in order. DNS turns a name into an address. HTTP gives the request its meaning. Keeping layers apart explains three symptoms. A name that will not resolve. A packet that is lost. A server that is slow.",
  },
  explanation: [
    {
      heading: "Packets are addressed pieces, not tiny messages",
      paragraphs: [
        "A message leaves a device as small units called packets. Each packet carries a header and a slice of data. The header holds the source and destination IP addresses. An IP address is a fixed-width binary number, often written in a shorter form. A router reads the destination address and picks the next link toward it. On one local network, called a LAN, a switch forwards packets by MAC address. A MAC address names one network interface on that link. A wide area network, or WAN, links sites across cities. Each link counts as its own network, and routers join them together.",
        "Each packet travels on its own. Routers may send two packets of one message down different paths. So packets can arrive out of order, late, or not at all. IP makes no promise to repair that. This model assumes every packet is numbered and its destination can be reached. A protocol is an agreed set of rules for a conversation. TCP and IP work as a pair of protocols. IP carries a packet toward a host. TCP numbers each piece, acknowledges what arrived, and asks again for what was lost. The receiver then rebuilds the message in the original order. A live call may use UDP instead. UDP skips those checks, because a late word is worse than a missing one.",
      ],
    },
    {
      heading: "DNS is a distributed name service",
      paragraphs: [
        "People remember names, while routers need addresses. DNS is the service that turns a domain name into an IP address. It is spread over many servers arranged in a hierarchy. A resolver answers from its cache when it can. Otherwise it asks a root server, a top-level-domain server, then the domain's own server. Each reply has a time-to-live, which tells caches when to ask again. That caching explains why a changed address takes time to spread. It also separates a failed lookup from a slow server. If DNS cannot answer, the browser never learns where to connect. The request stops before any connection opens.",
        "Once the browser has an address, it opens a connection to that server. For a secure site it also completes a TLS handshake and checks the certificate. Then it sends an HTTP request, such as GET for a page. The server replies with a status code and the page content. A 404 response means the server answered but has no page at that path. A certificate error means the connection itself was refused. Reading these steps in order narrows a fault quickly. Each step depends on the one before it. A stale DNS cache can also send a user to an old address.",
      ],
    },
    {
      heading: "Latency and bandwidth are different limits",
      paragraphs: [
        "Two different limits can slow a network. Bandwidth is how much data a link carries each second. Latency is the time for one small message to travel there and back. Distance, queuing and each router add to latency. A satellite link can have high bandwidth and still feel far away. Bandwidth helps a large transfer. A video call cares about latency and jitter, where jitter is a change in delay. A big download can be slow because the link is full. A call can stutter on the same link while it sits nearly empty. So the symptom should pick the measurement. This view assumes the route stays steady during the test. Real routes change, so engineers measure more than once.",
        "A damaged or crowded link also drops some packets. TCP notices the gap and asks for the missing piece again. That retry suits a file, because a short delay is harmless. A live conversation cannot wait for retries. Loss there gives choppy audio and frozen pictures. Network engineers treat each limit with its own fix. More bandwidth helps a full link. A closer server or relay cuts latency. Traffic priority can protect a call from a large download. No single upgrade cures every slow experience.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "i and size are number values; message and payload are text values; parts and packets are list values; packetize and reassemble are each a function; ordered is a sorted list value. packetize splits message; reassemble joins payload; ordered sorts packets.",
      notation:
        "def packetize(message, size=4):\n    return [(i, message[i:i + size]) for i in range(0, len(message), size)]\n\ndef reassemble(packets):\n    ordered = sorted(packets, key=lambda packet: packet[0])\n    return \"\".join(payload for _, payload in ordered)\n\nparts = packetize(\"NETWORKS\")\nprint(reassemble(list(reversed(parts))))",
      caption:
        "Sequence number i is the index of each slice. Sorting packets by i restores the original order when they arrive reversed; the network protocol TCP uses this idea to deliver an ordered stream.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "body is the page text in the response, 18 KB; certificate is the security proof value checked for validity. The trace shows the name lookup and secure connection succeed, then the web request returns status 200 OK with the body.",
      notation:
        "browser: GET https://school.example\nDNS result = 203.0.113.10 (cache miss)\nTCP connection = established on 443 (3-way handshake)\nTLS session keys = derived; certificate = valid\nHTTP status = 200 OK; body = 18 KB HTML\nbrowser: parse HTML, request CSS and images",
      caption:
        "DNS is the name lookup that turns a web address into a number address; TCP is the connection rule; TLS checks the certificate and makes keys; HTTP is the web request. A certificate error and a missing page therefore fail at different steps.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "parts is the list of numbered packets made by packetize from two-letter slices of ABCDEFGH; packetize splits text and reassemble joins packets. The tests check that reassemble rebuilds ABCDEFGH from normal, reversed and shuffled order.",
      notation:
        "parts = packetize(\"ABCDEFGH\", 2)\nassert reassemble(parts) == \"ABCDEFGH\"\nassert reassemble(list(reversed(parts))) == \"ABCDEFGH\"\nassert reassemble([parts[2], parts[0], parts[3], parts[1]]) == \"ABCDEFGH\"\n# A missing packet would leave a gap; TCP requests it again.",
      caption:
        "Sequence numbers are the indices of the slices. Reversing and shuffling the packets shows that reassembly reads the sequence number, not the arrival order; a missing packet is a separate reliability case.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A 12 KB file is split into 1 KB packets. Explain what the receiver needs besides the payloads to reconstruct the file.",
      steps: [
        {
          move: "Each packet needs a sequence number or a byte offset. The receiver then knows where its payload belongs.",
          why:
            "Arrival order is not guaranteed. Without a position, the receiver can hold every piece and still not join them.",
        },
        {
          move: "The receiver also needs a total length or an end marker. That is how it knows the file is complete.",
          why:
            "A missing last packet can look like a shorter file. The end condition tells “finished” apart from “still waiting”.",
        },
        {
          move: "TCP acknowledgements and retransmission recover a missing packet. IP alone leaves a gap.",
          why:
            "IP is best effort. The reliability promise belongs to the transport layer. That promise is why the application reads a continuous stream.",
        },
      ],
      answer:
        "Payloads plus sequence positions, a known total length and a reliability mechanism such as TCP acknowledgements.",
    },
    {
      id: "w2",
      prompt:
        "A user can load a small page quickly but a video call lags. Which metric explains the call, and why is bandwidth not the first suspect?",
      steps: [
        {
          move: "The small page proves the link works. It also shows enough bandwidth for a modest transfer.",
          why:
            "A quick page is evidence about capacity and reachability. It does not measure how long one round trip takes during a conversation.",
        },
        {
          move: "A call depends on round-trip latency and jitter. Each person waits for the other's audio.",
          why:
            "A conversation takes turns. A long or changing delay is audible. It is audible even when the link can carry the video rate.",
        },
        {
          move: "Measure round-trip time and jitter before adding bandwidth. A closer relay may help more.",
          why:
            "The symptom points to delay, not to capacity. More bandwidth will not shorten the distance or steady the delay.",
        },
      ],
      answer:
        "Latency and jitter explain the call; bandwidth is not the bottleneck when small transfers are fast.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "A packet always follows the same route from sender to receiver.",
      whyItFails:
        "Routers choose the next hop from their current routing information. Different packets can take different paths. A route can also change during a connection. That is why packets carry addresses and sequence numbers. They cannot rely on a fixed circuit.",
      correction:
        "Treat each packet as addressed on its own. The receiver rebuilds the message by sequence number. TCP handles loss and reordering across whatever paths were used.",
      contrast: {
        wrong: "The file travels down one wire from the server to me.",
        right: "The file is split into addressed packets that may take different routes and are reassembled at my device.",
      },
    },
    {
      id: "m2",
      belief: "More bandwidth always fixes a slow internet connection.",
      whyItFails:
        "Bandwidth is capacity, not delay. A call or a game can feel slow because each round trip takes too long. That happens even on a mostly idle link. More capacity does not shorten the distance or remove hops.",
      correction:
        "Measure latency, jitter and packet loss as well as throughput. Then choose the fix that matches the symptom. Capacity helps bulk transfer. Proximity or routing helps delay. Loss recovery helps a damaged link.",
      contrast: {
        wrong: "The video call lags, so upgrade to a faster plan.",
        right: "The call lags because round-trip time is high; a closer server or relay may help more than extra bandwidth.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "What does DNS return for a domain name?",
      hint: "It is not the page. It is the address a connection can use.",
      answer: "An IP address (and related records) that the client can use to reach the service.",
      feedback: {
        correct: "You kept name resolution apart from the page request.",
        incorrect:
          "DNS turns the name into an address. The page request happens after the client knows where to connect.",
      },
    },
    {
      id: "p2",
      prompt:
        "Why can a packet arrive after a later packet, and what restores the order?",
      hint: "Routers forward each packet on its own. The transport layer numbers each piece.",
      answer:
        "Different packets can take different routes or wait in different queues, so arrival order varies. TCP uses sequence numbers to restore the original order.",
      feedback: {
        correct: "You kept routing apart from the ordering promise.",
        incorrect:
          "IP does not promise order. TCP uses sequence numbers to sort the stream and to spot a missing piece.",
      },
    },
    {
      id: "p3",
      prompt:
        "A school has a 1 Gbit/s link but a video call still stutters. Name one measurement to take before buying more bandwidth.",
      hint: "The link has capacity. What else affects a live conversation?",
      answer:
        "Measure round-trip latency, jitter and packet loss. A call can stutter because delay varies or packets are lost even when throughput is plentiful.",
      feedback: {
        correct: "You measured the quality of the path. You did not assume capacity is the only limit.",
        incorrect:
          "Bandwidth is one property only. Delay, jitter and loss affect a live call. A fast link can still be poor.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Which service translates a human-readable domain name into an IP address?",
      modelAnswer: "DNS",
      marking: [
        "Names the domain name system rather than HTTP or TCP.",
        "Recognises that resolution happens before the connection.",
      ],
      check: { accepted: ["DNS", "the DNS", "domain name system"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "What is the small addressed unit called that carries a slice of data across an IP network?",
      modelAnswer: "packet",
      marking: [
        "Names the network-layer unit, not a file or a frame only.",
        "Recognises that the original data is split into several units.",
      ],
      check: { accepted: ["packet", "a packet", "data packet"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A pupil opens https://school.example/lessons in a browser. Put these steps in the correct order. The steps are: HTTP GET for /lessons, DNS resolution of school.example, TCP connection and TLS handshake, the server returns 200 with HTML, the browser renders the page. State which step fails if the name cannot be resolved.",
      modelAnswer:
        "Order: DNS resolution, then TCP connection and TLS handshake, then HTTP GET for /lessons, then the server returns 200 with HTML, then the browser renders. If DNS cannot resolve the name, the browser never learns the IP address and cannot open the connection, so the failure occurs before the HTTP request. A 404, by contrast, means the connection and request succeeded but the server has no resource at that path.",
      marking: [
        "Places DNS before the TCP/TLS connection and the HTTP request.",
        "Places the server response after the request and rendering after the response.",
        "States that a DNS failure happens before the connection/HTTP request and distinguishes it from a 404.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A school has a 1 Gbit/s connection, but a video call stutters while a large file download is fast. Name the measurement you would take first. Say which property is likely responsible. Say why adding bandwidth may not fix it.",
      modelAnswer:
        "Measure round-trip latency, jitter and packet loss rather than throughput alone. A fast large download shows that bandwidth is adequate; a call depends on short, stable round trips, so high or variable latency (jitter) or loss can make it stutter. Adding bandwidth does not reduce distance, queueing delay or jitter, so it may leave the call unchanged. A closer relay, traffic prioritisation or loss recovery addresses the actual symptom.",
      marking: [
        "Names latency, jitter or packet loss as the measurement.",
        "Explains that the fast download is evidence about bandwidth, while the call is delay- or loss-sensitive.",
        "States why extra bandwidth does not necessarily reduce delay or jitter.",
      ],
    },
    {
      id: "a5",
      kind: "code",
      prompt:
        "Complete sequence_gap(packets). It returns the first missing sequence number from a list of (sequence, payload) pairs. Print the gap for [(0, \"A\"), (1, \"B\"), (3, \"D\")].",
      modelAnswer:
        "Collect the sequence numbers in a set, then count upward from 0 until a number is absent. For the stated packets the set is {0, 1, 3}, so the first missing number is 2. TCP would use that gap to request the missing packet rather than silently joining the payloads.",
      marking: [
        "Collects sequence numbers rather than payload lengths.",
        "Returns 2 for the stated packets, the first missing position.",
        "Connects the gap to TCP retransmission rather than treating it as an ordering-only problem.",
      ],
      code: {
        starterCode:
          "def sequence_gap(packets):\n    # Return the first sequence number that is absent.\n    return 0\n\nprint(sequence_gap([(0, \"A\"), (1, \"B\"), (3, \"D\")]))\n",
        tests: [
          { name: "first missing packet is sequence 2", expectedStdout: "2" },
        ],
      },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A rural clinic loses connectivity during a storm. It needs to send a 20 MB patient record and make an urgent voice call. Explain how packet loss, latency and bandwidth affect each task. Show how the effects differ. Propose one network design change that helps the call. Do not assume more bandwidth.",
      whyItTransfers:
        "The lesson separates the layers on a healthy network. The clinic adds loss and a life-critical priority, so the learner must choose a fix for the actual symptom and state the trade-off rather than repeat a definition.",
      answer:
        "The 20 MB record is bandwidth-sensitive and can tolerate some delay; TCP retransmits lost packets, so it eventually completes if the link stays up. The call is latency- and loss-sensitive: retransmission arrives too late for conversation, so packet loss causes gaps and jitter makes turn-taking unstable. A closer relay or a lower-latency route helps the call; prioritising voice traffic can protect it from the bulk transfer, at the cost of slowing the record.",
      marking: [
        "Distinguishes the bulk transfer's bandwidth sensitivity from the call's latency and loss sensitivity.",
        "Explains why TCP retransmission is unsuitable for real-time audio.",
        "Proposes a routing or prioritisation change and names its trade-off.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is the job of IP addressing?",
      answer:
        "It gives a packet a destination so routers can forward it toward the right network; delivery is best effort.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why does TCP use sequence numbers?",
      answer:
        "To restore the original order and detect missing or duplicated data when packets arrive out of order.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What is the difference between latency and bandwidth?",
      answer:
        "Latency is delay for a message to travel; bandwidth is how much data a link can carry per unit time.",
      when: "month-later",
    },
  ],
  summary: [
    "IP addresses and routes packets on a best-effort basis; packets can take different paths and arrive out of order.",
    "TCP adds sequence numbers, acknowledgements and retransmission so an application sees a reliable ordered stream.",
    "DNS resolves names to addresses before a client can connect; HTTP carries the request after the connection exists.",
    "Latency, jitter and bandwidth explain different slow experiences, so the symptom should choose the measurement.",
  ],
});
