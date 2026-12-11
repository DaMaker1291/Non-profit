# Databases (`databases-sql`)

- Subject: **computing**
- Genome stage: **3**
- Genome prereqs: `dictionaries`
- Curriculum: GCSE Computer Science, databases and structured query language
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 421
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Read a relational schema and write a SELECT query that filters rows and chooses columns.**
   - Evidence of success: Given a students table, the learner writes a query returning names for grades above 80 and explains which clause filters before the result is projected.
2. **Explain the role of a primary key and a foreign key in keeping related tables consistent.**
   - Evidence of success: The learner identifies the primary key of each table and explains that a foreign key must reference an existing row or be null, depending on the relationship.
3. **Choose an index for a stated query and explain its read benefit and write cost.**
   - Evidence of success: The learner proposes an index on a frequently filtered column and notes that inserts and updates must maintain it.

## Declared prior knowledge and check

Concept ids: `dictionaries`

- **d1:** What does a dictionary store, and how do you retrieve a value?
  - Expected answer: It stores key-value pairs; a value is retrieved by its key, usually with a lookup that returns a default when the key is absent.
  - Targets: dictionaries
- **d2:** Why is a unique identifier useful when two records have the same name?
  - Expected answer: A unique identifier distinguishes the records even when their visible fields are identical, so an update or delete affects exactly one row.
  - Targets: dictionaries

## Introduction

**Hook:** A school secretary needs every Year 10 pupil whose art grade is above 80, with their tutor group. The names and grades are in one table, the tutor groups in another, and the year group is a number in a third column. Asking a person to read a printout is possible for 200 pupils and impossible for a national dataset. A query states the rows and columns once, and the database does the repetition.

**Why it matters:** A database is not a spreadsheet with more rows. Its power comes from separating entities into tables, linking them by keys and letting a query combine them without copying data. SQL is the language of that request. The lesson teaches the shape of a query before syntax: which rows, which columns, which related table, and in what order. That order also explains why a filter can use an index while a calculation on every row cannot.

## Explanation

### Tables, rows and keys

A relational table stores one kind of entity: students, courses, enrolments. Each row is one instance and each column is one attribute with a type. A primary key is a column (or combination) that uniquely identifies a row, so no two students share it and it cannot be null. A foreign key is a column that refers to a primary key in another table, such as an enrolment's student_id. The database can then enforce that an enrolment cannot point at a student who does not exist.

Separating entities avoids duplication. If every enrolment repeated the student's name, address and tutor group, changing an address would require finding every copy. In a normalised design the address lives once in students and the enrolment stores only the key. The join reconstructs the view when it is needed. This is a trade: fewer inconsistencies and less storage, at the cost of a join at query time.

### A query has a logical order

SELECT chooses columns, FROM names the table, WHERE filters rows, GROUP BY combines rows, HAVING filters groups, and ORDER BY sorts the result. Written SQL puts SELECT first, but the logical evaluation starts with FROM and WHERE: the rows are found and filtered before the chosen columns are produced. That is why a WHERE clause cannot usually refer to a column alias defined in SELECT.

A join combines rows from two tables using a matching condition, usually a foreign key equals a primary key. An inner join keeps only matches; a left join keeps every row from the left table and fills missing right-side values with null. The choice changes the answer, not just the formatting. A query that silently uses an inner join can drop pupils with no enrolments, which is a data-quality bug disguised as a report.

### Indexes trade write work for read speed

An index is a separate structure that keeps a column's values in an order that supports fast lookup, much like a book's index. A query filtering on an indexed column can jump to the matching rows instead of scanning the table. The benefit grows with table size and selectivity: an index on a column with two possible values may still leave half the table to read.

Every insert, update or delete must also maintain the index, so indexes are not free. A table with many indexes writes more slowly and uses more storage. The engineering question is which queries are frequent and important enough to justify that cost. A primary key is normally indexed because uniqueness and joins depend on fast lookup; a low-value report column may not be.

## Representations

### r1 — `computing.code`

The query names the columns it needs, filters on a numeric condition and sorts the result. It does not use SELECT star, so a later schema change cannot silently add columns to the report.

```text
SELECT name, tutor_group
FROM students
WHERE year_group = 10 AND art_grade > 80
ORDER BY name ASC;
```

Caption: FROM chooses the table, WHERE filters rows, SELECT projects two columns and ORDER BY sorts. The order of the written clauses is not the order the database evaluates them.

### r2 — `computing.trace`

The trace follows a join from an enrolment to a student. The foreign key is the bridge; a missing match is visible as a null rather than silently disappearing.

```text
students: (id=7, name="Ada", tutor="10B")
enrolments: (student_id=7, course="Art")
join on students.id = enrolments.student_id
result: (name="Ada", course="Art")
missing student 9 -> left join keeps the enrolment with name = NULL
```

Caption: An inner join would drop the unmatched enrolment. A left join keeps it and exposes the missing reference, which is why the join type is part of the question.

### r3 — `computing.test`

The test checks the query's result shape and a boundary value, not only that the SQL runs without an error.

```text
assert query("grade > 80") == ["Ada", "Ben"]
assert query("grade > 81") == ["Ben"]
assert query("grade = 80") == ["Cleo"]
# A grade exactly 80 is included by >= and excluded by >.
```

Caption: The boundary case distinguishes a strict comparison from an inclusive one. A query can be syntactically valid and still answer the wrong question.

## Worked examples

### w1: Write a query returning the names of Year 10 pupils with an art grade of at least 80, highest first.

1. **Move:** Start with FROM students because the rows come from one table.
   - **Why:** The logical evaluation begins with the table. Naming it first keeps the source of the rows separate from the columns the report will show.
2. **Move:** Filter with WHERE year_group = 10 AND art_grade >= 80.
   - **Why:** Both conditions must hold. The >= includes a pupil exactly on the boundary, which is different from the > in the lesson's earlier example.
3. **Move:** Project name and sort with ORDER BY art_grade DESC.
   - **Why:** The report asks for names in grade order. Sorting after filtering avoids sorting rows that will be discarded.

**Answer:** SELECT name FROM students WHERE year_group = 10 AND art_grade >= 80 ORDER BY art_grade DESC;

### w2: Explain why an enrolment table stores student_id rather than the student's name and address.

1. **Move:** The student's name and address describe the student, so they belong in the students table.
   - **Why:** Each fact should have one home. Repeating an address in every enrolment creates multiple copies that can disagree.
2. **Move:** The enrolment stores student_id as a foreign key referencing students.id.
   - **Why:** The key is stable and compact, and the database can enforce that it points to a real student. The join reconstructs the name when a report needs it.
3. **Move:** An address change is then one update in students, not a search through every enrolment.
   - **Why:** Normalisation reduces the chance of an inconsistent record. The cost is a join, which is usually cheaper than repairing duplicated data.

**Answer:** Store student_id as a foreign key; the student's details live once in the students table.

## Misconceptions taught

### m1

- **Belief:** Selecting every column is always the safest query because it returns everything.
- **Why it fails:** Returning every column transfers data the report does not need and makes the result depend on the table's current shape. A later schema change can add a sensitive column to a report nobody reviewed. It also prevents the database from using a covering index for a narrow query.
- **Correction:** Name the columns the consumer actually needs. That makes the query's contract explicit, reduces transfer and keeps a schema change from silently changing the output.
- **Contrast:** wrong: SELECT * FROM students; · right: SELECT name, tutor_group FROM students;

### m2

- **Belief:** A primary key and a foreign key are the same thing in every table.
- **Why it fails:** A primary key uniquely identifies a row in its own table and cannot be null. A foreign key is a reference to a primary key in another table and may be null when the relationship is optional. The same column can be both in a one-to-one design, but the roles are not interchangeable.
- **Correction:** Ask which table owns the identity and which table refers to it. The owner has the primary key; the referring table has the foreign key and a referential constraint.
- **Contrast:** wrong: enrolments.id is the foreign key because it is called id. · right: enrolments.student_id is the foreign key; students.id is the primary key it references.

## Guided practice

### p1

- **Prompt:** Which SQL clause filters individual rows before grouping?
- **Hint:** It is not HAVING, which filters groups after aggregation.
- **Answer:** WHERE filters rows before grouping; HAVING filters the groups afterwards.
- **Feedback:** correct: You separated row filtering from group filtering. · incorrect: WHERE acts on rows before grouping; HAVING acts on the aggregated groups. Using HAVING for a row condition can produce the right answer slowly or not at all.

### p2

- **Prompt:** A query joins students to enrolments with an inner join. A pupil with no enrolments disappears. Which join keeps that pupil?
- **Hint:** Which table must be preserved even when the other side has no match?
- **Answer:** A LEFT JOIN with students on the left keeps every pupil and fills the enrolment columns with null where no match exists.
- **Feedback:** correct: You preserved the left table and accepted nulls on the missing side. · incorrect: An inner join keeps only matches. A left join starting from students keeps the pupil and shows the absent enrolment as null.

### p3

- **Prompt:** Why can an index on a low-selectivity column fail to speed up a query?
- **Hint:** Think about how many rows still match when the column has only two possible values.
- **Answer:** If half the rows match, the database may still read a large fraction of the table; the index adds lookup work without narrowing the search enough. The optimiser may ignore it.
- **Feedback:** correct: You connected selectivity to the fraction of rows the query must still read. · incorrect: An index is useful when it eliminates most rows. A column with two values leaves too many matches, so a scan may be cheaper than following many index entries.

## Assessment

### a1 — `short-answer`

- **Prompt:** Which SQL clause filters rows before they are grouped or returned?
- **Model answer:** WHERE
- **Marking criteria:** Names the row-level filter rather than HAVING. · Places it before grouping in the logical order.
- **Accepted answers:** WHERE · where · the WHERE clause

### a2 — `short-answer`

- **Prompt:** What kind of key uniquely identifies each row in its own table?
- **Model answer:** primary key
- **Marking criteria:** Names the key that owns identity in the table. · Distinguishes it from a foreign key that references another table.
- **Accepted answers:** primary key · a primary key

### a3 — `short-answer`

- **Prompt:** Write one SQL query on a students table with columns id, name, year_group, art_grade and tutor_group. Return the name and tutor group of every Year 9 pupil whose art grade is below 60, sorted by name A–Z. The query must filter, project and sort, and must not use SELECT *.
- **Model answer:** SELECT name, tutor_group FROM students WHERE year_group = 9 AND art_grade < 60 ORDER BY name ASC;
- **Marking criteria:** Projects name and tutor_group rather than using SELECT *. · Filters with WHERE year_group = 9 AND art_grade < 60, using the correct strict comparison. · Orders by name ASC and uses valid SQL syntax.

### a4 — `short-answer`

- **Prompt:** An enrolments table stores student_id and course_id. Explain why student_id is a foreign key, which table it references, and what constraint the database can enforce about it.
- **Model answer:** student_id is a foreign key because it stores the primary key of a row in the students table. It references students.id. The database can enforce referential integrity: an enrolment cannot contain a student_id that does not exist in students, so the enrolment always points to a real pupil. If the relationship is optional it may be null; if it is required it must be present and valid.
- **Marking criteria:** Identifies students.id as the referenced primary key. · Explains referential integrity or the rejection of an enrolment with a missing student. · Distinguishes the foreign key from the primary key instead of treating them as the same role.

### a5 — `short-answer`

- **Prompt:** A table of 5,000,000 orders is often queried by customer_id and then sorted by created_at. Propose an index, explain why it helps this query, and name one cost it adds to inserts.
- **Model answer:** Create a composite index on (customer_id, created_at). The equality filter on customer_id narrows the rows, and the second column can supply the requested order for those rows, reducing a scan and sort. Every insert must also write an entry into the index, and updates to either column must maintain it, so write throughput and storage use increase. An index on created_at alone would not narrow by customer first; an index on customer_id alone would still need to sort the matching rows.
- **Marking criteria:** Proposes an index that covers the filter and the sort, such as (customer_id, created_at). · Explains the read benefit in terms of narrowing rows or avoiding a sort/scan. · Names the insert or update cost and storage cost.

### a6 — `code`

- **Prompt:** Complete student_query(student_id) so it returns a parameterised SQL query and its parameter tuple, rather than pasting the id into the SQL string. Print the query and the parameters for id 7.
- **Model answer:** Return the SQL string with a placeholder and a tuple containing the id: ("SELECT name FROM students WHERE id = ?", (7,)). The database parses the query first and treats the tuple value as data, so the id cannot change the query structure.
- **Marking criteria:** Uses a placeholder rather than string concatenation or an f-string for the id. · Returns the parameter separately from the query text. · Prints the query and the parameter tuple for id 7.
- **Code exercise:** 1 tests

## Transfer

### t1

- **Prompt:** A national dataset has 40 million exam records. A report filters by subject and year, then groups by school. Explain which index you would add first, why the order of columns in a composite index matters, and what write cost the school data pipeline accepts.
- **Why it transfers:** The lesson's queries are small enough to check by eye. The national report adds scale and a composite filter, so the learner must apply selectivity and index order rather than repeat a single-column example.
- **Answer:** Index (subject, year) or (year, subject), putting the more selective equality filter first, then the other equality column; both are equality predicates, so the order mainly affects prefix reuse. The index lets the database find the matching records without scanning 40 million rows. Every insert and update maintains the index, so the nightly load becomes slower and uses more storage; that is the accepted cost.
- **Marking:** Proposes an index covering the filter columns, not an arbitrary column. · Explains that a composite index is ordered and supports a left prefix. · Names the write and storage cost of maintaining the index.

## Retrieval

- **x1 (next-day):** What does a WHERE clause do? — answer: It filters individual rows before grouping or projection, keeping only rows whose condition is true.
- **x2 (week-later):** What is a foreign key? — answer: A column that references a primary key in another table, enforcing that the relationship points to a real row.
- **x3 (month-later):** Why can an index make writes slower? — answer: Every insert, update or delete must also update the index structure, which costs time and storage.

## Summary

- A relational database stores entities in tables, identifies rows with primary keys and links tables with foreign keys.
- A query chooses rows with WHERE, columns with SELECT, related rows with JOIN and order with ORDER BY.
- An inner join drops unmatched rows; a left join preserves the left table and exposes missing matches as null.
- Indexes speed up selective reads but add write and storage cost, so they are chosen for real query patterns.

## Accessibility alternatives

- **screen-reader:** Every expression, table and trace is also stated in words, so a reader who cannot see the layout still hears what each part represents.
- **motor:** Answers are typed into ordinary fields or selected with standard buttons; no dragging, drawing or timed pointer movement is required.
- **dyslexia:** Working is split into short labelled lines, and a new term is defined where it first appears rather than in a separate glossary.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- curriculum-citation: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

