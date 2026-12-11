# Cybersecurity (`cybersecurity`)

- Subject: **computing**
- Genome stage: **2**
- Genome prereqs: `networks`, `logic-maths`
- Curriculum: GCSE Computer Science, cyber security and digital systems
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 472
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Distinguish a threat, a vulnerability and a defence, using a concrete system rather than a list of words.**
   - Evidence of success: For a school account system, the learner names phishing as a threat, a reused password as a vulnerability, and two-factor authentication as a defence.
2. **Explain why hashing is used for stored passwords while encryption is used for data that must be read again.**
   - Evidence of success: The learner states that a hash is one-way and a correct password is checked by hashing the attempt, while encrypted data is reversible with the key.
3. **Choose a proportionate defence for a stated attack and explain the residual risk it does not remove.**
   - Evidence of success: The learner chooses input validation against injection and notes that it does not stop a phishing message from stealing a password.

## Declared prior knowledge and check

Concept ids: `networks`, `logic-maths`

- **d1:** What does DNS do when a browser requests a website by name?
  - Expected answer: It resolves the human-readable domain name to an IP address the network can route packets to.
  - Targets: networks
- **d2:** Why is an “and” condition false when only one of its parts is true?
  - Expected answer: Both inputs must be true for the conjunction to be true; one false input is enough to make the whole condition false.
  - Targets: logic-maths

## Introduction

**Hook:** A pupil receives an email that looks exactly like the school's password-reset page. It asks them to sign in, and the page passes the password to an attacker. The school's server was never broken into, its encryption was never cracked, and its firewall did nothing wrong. The weakest link was a person making a fast judgement about a link.

**Why it matters:** Security is usually taught as a glossary: malware, phishing, firewall, encryption. That list does not help a learner decide what to do when a message asks for a password. The useful model is a chain: an attacker wants something, finds a way in, and the defender tries to raise the cost or reduce the damage. Every control protects a particular link, and every control leaves something out. Naming that remainder is the difference between security awareness and a poster.

## Explanation

### A threat needs a route into a system

A threat is something that can cause harm: a phishing campaign, a stolen laptop, a malicious insiders. A vulnerability is a weakness the threat can use: a reused password, an unpatched server, an input field that trusts whatever it receives. A defence reduces the chance or the impact of the threat reaching the vulnerability. These are different objects, and mixing them produces useless advice such as “the threat is weak passwords” when the password is the vulnerability and the attacker is the threat.

The route matters because defences are local. A firewall filters network traffic but cannot stop a user typing a password into a fake page. Two-factor authentication helps when a password is stolen but does not repair a server that exposes every record. Good security work starts by drawing the path from attacker to asset, then asks which step is cheapest to block and what remains if that block fails.

### Hashing is a fingerprint; encryption is a locked box

A cryptographic hash turns any input into a fixed-length value. It is designed to be one-way and collision-resistant: changing the password changes the hash unpredictably, and finding two inputs with the same hash should be impractical. A site stores the hash, not the password. At login it hashes the attempt and compares the results. A stolen database therefore does not hand the attacker the passwords directly, though a fast hash is still vulnerable to guessing, which is why a slow password hash with a salt is used.

Encryption is reversible with the right key. It is the right tool for a message or a file that must be read later by someone authorised. Sending encrypted data without protecting the key just moves the problem. Hashing cannot be used for a message that must be decrypted, and encryption should not be used as a password store because anyone with the key can recover every password. The purpose decides the primitive: verification uses a hash; confidentiality uses encryption.

### Input is data until it is proved otherwise

Injection happens when a program treats user input as code or as part of a query. A login form that builds a database query by pasting the typed username can be made to return every row. The defence is not a longer blocklist of punctuation; it is parameterised queries and validation that accepts only the shape the field needs. Output encoding is the matching defence when data is placed into a page, because the same character can be harmless as text and dangerous as markup.

No single control removes every risk. Validation stops malformed input but not a correct password entered on a fake site. Patching closes a known hole but not a new one. Backups reduce the impact of ransomware but do not stop the infection. A defensible answer therefore names the attack, the control, and the residual risk. That last sentence is what makes a security plan honest rather than a checklist.

## Representations

### r1 — `computing.code`

The function checks a password's shape before it is hashed. It returns a reason, not only a boolean, so the learner can see which requirement failed.

```text
def password_problem(password):
    if len(password) < 12:
        return "too short"
    if password.lower() == password:
        return "add an uppercase letter"
    if password.isalpha():
        return "add a digit or symbol"
    return "ok"

print(password_problem("correcthorse"))
print(password_problem("CorrectHorse7!"))
```

Caption: Length is checked first because it gives the largest gain against guessing. The function describes a policy, not a guarantee: a long password can still be phished.

### r2 — `computing.trace`

The trace follows a phishing attempt through the user, the fake page and the real service. It shows where each defence acts and which step has no control at all.

```text
step 1: attacker sends link -> user clicks
step 2: fake page collects password = true
step 3: attacker logs in -> MFA challenge -> access = denied
step 4: no MFA -> access = granted; server logs one new-country login
```

Caption: MFA blocks the stolen password at the login step, but it does not stop the fake page from collecting it. The trace makes the residual risk visible.

### r3 — `computing.test`

A test for a security control should include the attack it is meant to stop and a legitimate case it must not break.

```text
assert password_problem("short") == "too short"
assert password_problem("CorrectHorse7!") == "ok"
assert password_problem("alllowercase1") == "add an uppercase letter"
# A rejected valid password is a denial of service against the user.
```

Caption: The legitimate long password is as important as the attack case. A control that blocks everything is secure and unusable.

## Worked examples

### w1: A school stores pupils' passwords. Explain why it should store a salted password hash rather than an encrypted password.

1. **Move:** The server only needs to verify a login attempt, not recover the original password.
   - **Why:** Verification is a yes/no comparison. Reversibility is unnecessary, and unnecessary capability becomes a liability if the key or database is stolen.
2. **Move:** Hash the attempt with the same salt and compare the hashes; store the salt beside the hash.
   - **Why:** The salt makes precomputed tables useless and ensures two pupils with the same password do not share a stored value. The comparison still works without keeping the original.
3. **Move:** Use a deliberately slow password hash so guessing many candidates is expensive.
   - **Why:** A general-purpose fast hash makes a stolen database cheap to attack. A password hash is designed to make each guess costly while a legitimate login remains tolerable.

**Answer:** Store a salted, slow hash; verify by hashing the attempt, never by decrypting the original.

### w2: A login form builds a user query by pasting the typed name into the SQL string. Explain the injection and one repair.

1. **Move:** If the learner types a quote and a condition, the typed text becomes part of the SQL structure rather than a value.
   - **Why:** String concatenation erases the boundary between the query the developer wrote and the data the user supplied. The database cannot tell which quote was intended.
2. **Move:** Replace concatenation with a parameterised query that sends the typed value separately.
   - **Why:** The database parses the query first and treats the parameter as data, so a quote in the value cannot change the query's structure.
3. **Move:** Validate the expected shape and return a generic error, but do not rely on blocking a list of “bad” characters.
   - **Why:** Blocklists are incomplete and can be bypassed by encoding. Parameterisation removes the structural risk; validation reduces malformed input and error leakage.

**Answer:** Use a parameterised query; validation is a second layer, not a substitute for separating code from data.

## Misconceptions taught

### m1

- **Belief:** Encryption and hashing are two words for the same protection.
- **Why it fails:** Encryption is reversible with a key, so it is suitable for data that must be read later. A hash is designed to be one-way, so it is suitable for verifying a password without storing it. Using encryption for passwords gives anyone with the key every password; using a hash for a message destroys the message.
- **Correction:** Ask what the system must do next: recover the original (encryption) or compare a new input with a stored fingerprint (hashing). Choose the primitive from that purpose.
- **Contrast:** wrong: We encrypted the passwords, so even we cannot read them. · right: We stored salted hashes, so we can verify a password without storing a reversible copy.

### m2

- **Belief:** A firewall is enough to keep a system secure.
- **Why it fails:** A firewall controls network traffic at its boundary, but it does not stop a user entering a password on a fake site, a colleague installing malware, or an application with a broken permission check. Security is a property of the whole system, including people and code.
- **Correction:** Layer controls and name what each one covers. A firewall, patching, least privilege, input validation, MFA and backups protect different links; none replaces the others.
- **Contrast:** wrong: We have a firewall, so phishing cannot affect us. · right: The firewall filters traffic; MFA and user reporting reduce the chance a phished password becomes an account takeover.

## Guided practice

### p1

- **Prompt:** A pupil uses the same password for school and a gaming site. The gaming site is breached. What is the vulnerability, and what defence would have limited the damage?
- **Hint:** The attacker now has a working password. What makes it work on the school account?
- **Answer:** Password reuse is the vulnerability. A unique password per service, a password manager and MFA would limit the damage because the stolen password would not open the school account alone.
- **Feedback:** correct: You separated the breach from the reuse that turned it into a school compromise. · incorrect: The breach is the threat event; reuse is the weakness that lets it spread. Unique passwords and MFA are the controls that break the chain.

### p2

- **Prompt:** Why does a salted hash make a stolen password database harder to attack than an unsalted one?
- **Hint:** What can an attacker precompute for common passwords, and what does a unique salt do to that work?
- **Answer:** A salt makes the same password hash differently for each user, so an attacker cannot reuse one precomputed table across the database and must attack each hash separately.
- **Feedback:** correct: You explained the salt as uniqueness per record, not as a secret key. · incorrect: A salt is stored with the hash; its job is to make precomputation and identical hashes useless, not to encrypt the password by itself.

### p3

- **Prompt:** A school blocks every email from outside its domain. Name one security benefit and one serious cost.
- **Hint:** Think about legitimate senders such as parents, universities or exam boards.
- **Answer:** It reduces some phishing, but it blocks legitimate external mail and can push users to personal accounts where the school has less control. The control is disproportionate without an allowlist or quarantine.
- **Feedback:** correct: You named a real benefit and a cost that changes how people work around the control. · incorrect: A block can reduce one route, but it also blocks legitimate senders and may create a shadow channel. Security controls have usability costs that must be designed for.

## Assessment

### a1 — `short-answer`

- **Prompt:** What is the one-way process called that stores a fingerprint of a password rather than the password itself?
- **Model answer:** hashing
- **Marking criteria:** Names a one-way function, not encryption. · Connects the stored value to verification rather than recovery.
- **Accepted answers:** hashing · hash · a hash

### a2 — `short-answer`

- **Prompt:** What is the name of the attack that tricks a person into entering credentials on a fake page?
- **Model answer:** phishing
- **Marking criteria:** Names the human-targeted deception rather than a software exploit. · Recognises that the fake page can be separate from the real service.
- **Accepted answers:** phishing · a phishing attack

### a3 — `short-answer`

- **Prompt:** A school's pupil records are exposed after a staff member uses the same password on a breached gaming site. The attacker logs in with that password and reaches the records. Label the threat, the vulnerability and one defence that would have interrupted the attack. Then name one residual risk that remains even after that defence.
- **Model answer:** The threat is the attacker or the credential-stuffing campaign. The vulnerability is password reuse combined with an account that has access to pupil records. A defence is a unique password plus multi-factor authentication: the stolen password alone would not grant access. Residual risk remains because MFA can be phished or a session can be stolen, and the account may still have more access than the task requires. Least privilege and monitoring reduce that remainder but do not remove it.
- **Marking criteria:** Labels the threat, the vulnerability and a defence as distinct objects. · Chooses a defence that interrupts the stated route, such as MFA or unique passwords. · Names a residual risk that survives the defence, rather than claiming complete security.

### a4 — `short-answer`

- **Prompt:** A small charity can afford one major security change this year. Its laptop holds donor records, its staff reuse passwords, and its accounting software has a known unpatched vulnerability. Choose one change, justify it by the risk it reduces, and state one risk that remains after the change.
- **Model answer:** Patch the accounting software first if the known vulnerability is remotely exploitable and the software is exposed; a known hole is cheaper for an attacker to use than guessing a password. If the software is offline, a password manager plus MFA may reduce the more likely account-takeover route. In either case, residual risk remains: patching does not stop phishing or a stolen laptop, and MFA does not repair the unpatched software. The choice should name the attacker route and the remaining exposure, not simply list controls.
- **Marking criteria:** Chooses one change and connects it to a specific attacker route. · Justifies the choice by reduced risk, not by familiarity or cost alone. · Names a residual risk that remains after the chosen change.

### a5 — `code`

- **Prompt:** Complete redact_password(record) so it returns a copy of a dictionary with any password value replaced by "[redacted]". Do not mutate the caller's dictionary. Print the redacted record for {"user": "ada", "password": "secret"}.
- **Model answer:** Copy the dictionary first, then replace the password field in the copy and return it. Printing the result gives {'user': 'ada', 'password': '[redacted]'}. The original record still contains the password, which is the point of logging a redacted copy rather than the live object.
- **Marking criteria:** Returns a copy rather than mutating the caller's dictionary. · Replaces only the password value and keeps the other fields. · Prints the expected redacted dictionary for the stated input.
- **Code exercise:** 1 tests

## Transfer

### t1

- **Prompt:** A small charity stores donor details on a laptop. It uses a strong login password but no backup, no encryption and no automatic updates. Rank two changes by risk reduced per pound spent, and name the residual risk that remains after both.
- **Why it transfers:** The lesson's examples are school accounts and login forms. The charity changes the asset, the budget and the attacker's likely route, so the learner must reason about impact and cost rather than repeat a control list.
- **Answer:** Enable automatic updates and encrypted backups first: patching closes known remote holes, and a backup restores data after ransomware or theft. Encryption protects a stolen laptop. Residual risk remains from phishing, weak staff judgement and a stolen backup key; training, MFA and an offline copy reduce but do not eliminate it.
- **Marking:** Chooses controls by the risk they reduce, not by familiarity. · Explains both a preventive control and a recovery control. · Names a residual risk that survives the chosen changes.

## Retrieval

- **x1 (next-day):** What is the difference between a threat and a vulnerability? — answer: A threat is something that can cause harm; a vulnerability is a weakness that the threat can exploit.
- **x2 (week-later):** Why is a password hash salted? — answer: A unique salt makes identical passwords hash differently and defeats precomputed tables, so each stolen hash must be attacked separately.
- **x3 (month-later):** What does parameterised SQL separate? — answer: It separates the query's structure from the user-supplied values, so typed data cannot change the query.

## Summary

- A threat needs a route to an asset; a vulnerability is the weakness on that route and a defence interrupts it.
- Hashing is one-way verification; encryption is reversible confidentiality with a key.
- Parameterised queries separate code from data and are stronger than a blocklist of characters.
- Every control leaves residual risk, so a security answer should name what it does not cover.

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

