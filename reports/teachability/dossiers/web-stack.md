# How the web works (`web-stack`)

- Subject: **computing**
- Genome stage: **2**
- Genome prereqs: `networks`
- Curriculum: GCSE Computer Science, web technologies and client-server systems
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 401
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Separate a web page's structure, presentation and behaviour, and name which language owns each.**
   - Evidence of success: Given a page with a heading, a styled button and a click handler, the learner assigns each part to HTML, CSS or JavaScript.
2. **Trace an HTTP request and response from a browser to a server, including the client-server boundary and the status code.**
   - Evidence of success: The learner orders the request, server processing, response and rendering, and explains that the browser does not see the server's database query.
3. **Explain why validation on the client improves feedback but cannot replace validation on the server.**
   - Evidence of success: The learner states that a browser check can be bypassed or disabled, so the server must validate every submitted value again.

## Declared prior knowledge and check

Concept ids: `networks`

- **d1:** What does an HTTP request travel over, and what does the server return?
  - Expected answer: It travels over a network connection to a server, which returns a response with a status code, headers and a body such as HTML or JSON.
  - Targets: networks
- **d2:** Why does a browser need a server's IP address?
  - Expected answer: The address identifies where to send the request; the domain name is resolved to it by DNS.
  - Targets: networks

## Introduction

**Hook:** A button on a shop page says “Add to basket”. HTML creates the button, CSS makes it look pressable, and JavaScript sends the request when it is clicked. If the page is refreshed and the basket is still there, a server and a database were involved. If the count changes instantly but disappears on refresh, it lived only in the browser. One interaction crosses three languages and a network boundary.

**Why it matters:** The web is often taught as three separate syntax courses, so a learner can write a heading and still not explain where the data goes. This lesson keeps the boundary visible. Structure, style and behaviour are separate jobs; the client and server have different trust levels; and a request is a message with a method, a path, headers and a body. That model makes debugging possible: a layout bug, a failed request and a rejected password are different layers.

## Explanation

### Structure, presentation and behaviour are separate jobs

HTML describes meaning: headings, paragraphs, lists, links, forms. CSS describes presentation: colour, spacing, layout and responsive rules. JavaScript describes behaviour: respond to an event, change the DOM, fetch data. Keeping them separate makes a page easier to change: a new colour scheme should not require rewriting the content, and a new interaction should not require duplicating the markup.

The DOM is the browser's live tree of the page. HTML is parsed into that tree, CSS is applied to it, and JavaScript can read or modify it. A change to the DOM is a change to the running page, not to the original HTML file. That distinction explains why “view source” may not show what is currently on screen and why a script error can leave a page half-rendered.

### A request is a message with a method and a path

A browser sends an HTTP request with a method such as GET or POST, a path, headers and sometimes a body. GET asks for a resource and should not change server state; POST submits data and may create or update something. The server chooses a status code: 200 for success, 404 for not found, 401 for unauthenticated, 403 for forbidden, 500 for a server fault. The code is part of the response's meaning, not decoration.

The client-server boundary is a trust boundary. The browser runs on a device the user controls, so any JavaScript validation can be skipped, modified or replayed. The server must validate the same input again and enforce permissions. A client-side check is a usability feature: it gives fast feedback and reduces wasted requests. It is not a security control.

### The back end owns data and authority

A back-end service receives a request, authenticates the caller, applies business rules, reads or writes a database and returns a response. The browser never needs the database credentials or the SQL. It receives only the data the server chooses to expose. This separation limits what a malicious client can do: it can send any request, but the server decides whether that request is allowed.

Caching and rendering decide how fresh and how fast the page feels. A static asset can be cached for a long time because its URL changes when the content changes; an API response may need a short lifetime or revalidation. Rendering can happen on the server, in the browser or both. The choice affects first paint, searchability and how much JavaScript the device must run, so it is an engineering decision rather than a framework preference.

## Representations

### r1 — `computing.code`

The page has one heading, one button and one script. The HTML supplies structure, the CSS supplies appearance and the JavaScript supplies the click behaviour; none of the three depends on a framework.

```text
<main>
  <h1>Revision planner</h1>
  <p id="count">0 topics</p>
  <button id="add">Add topic</button>
</main>
<style>
  button { padding: 0.6rem 1rem; }
</style>
<script>
  let count = 0;
  document.querySelector("#add").addEventListener("click", () => {
    count += 1;
    document.querySelector("#count").textContent = count + " topics";
  });
</script>
```

Caption: The button's appearance is CSS; its label and page position are HTML; the counter and click response are JavaScript. The script changes the DOM's text, not the source file.

### r2 — `computing.trace`

The trace follows a form submission across the boundary. The client's validation happens before the request, but the server repeats it because the client cannot be trusted.

```text
browser: user submits email="ada@example.com"
client: check contains @ -> pass
POST /api/signup  body={"email":"ada@example.com"}
server: validate again -> insert row -> 201 Created
browser: receive 201 -> show confirmation
# A modified request can skip the client check; the server still validates.
```

Caption: The server's validation is the one that protects the database. The client check only saves a round trip for the honest user.

### r3 — `computing.test`

The test checks the rendered output for a small data set. It treats the HTML string as the product, so escaping and structure can be observed without a browser.

```text
from html import escape

def render_rows(rows):
    items = "".join("<li>" + escape(name) + ": " + str(score) + "</li>" for name, score in rows)
    return "<ul>" + items + "</ul>"

rows = [("Ada", 82), ("Ben", 79)]
html = render_rows(rows)
assert "<li>Ada: 82</li>" in html
assert "<li>Ben: 79</li>" in html
assert html.count("<li>") == 2
# A name containing < is escaped by escape() before it reaches the page.
```

Caption: The count checks that the loop rendered every row, and the escaping note names the injection risk that a string-building renderer must handle.

## Worked examples

### w1: A page shows a list of topics from a server. Explain which parts run in the browser and which run on the server when the page loads.

1. **Move:** The browser sends GET /topics and the server authenticates the request and queries its database.
   - **Why:** The database credentials and query stay on the server. The browser only asks for a resource it is allowed to see.
2. **Move:** The server returns a response, such as JSON or HTML, with a status code.
   - **Why:** The response is the boundary object. A 200 with data and a 401 without data lead to different client behaviour.
3. **Move:** The browser parses the response, builds or updates the DOM and applies CSS.
   - **Why:** Rendering is a client job. The server may send HTML or data, but the browser decides how it is displayed on this device.

**Answer:** The server authenticates and queries; the browser requests, receives and renders.

### w2: A sign-up form checks that an email contains “@” in JavaScript. Explain why the server must check it again.

1. **Move:** The JavaScript runs on the user's device, where the user can edit it, disable it or send a request directly.
   - **Why:** The client is not a trusted environment. Any check that exists only there can be bypassed without using the page at all.
2. **Move:** The server receives the request body and must validate its shape and its meaning before writing to the database.
   - **Why:** The server is the authority for stored data. It cannot assume the request came from its own page or that the page's script ran.
3. **Move:** Return a clear 400 response for invalid input and keep the client check for fast feedback.
   - **Why:** The two checks have different jobs: usability on the client, integrity and permission on the server. Removing either weakens a different property.

**Answer:** The client check is usability; the server check is the actual validation because the client can be bypassed.

## Misconceptions taught

### m1

- **Belief:** HTML, CSS and JavaScript all do the same job, so a page can use any of them for anything.
- **Why it fails:** HTML describes structure and meaning, CSS describes presentation and JavaScript describes behaviour. A page can be made to look or behave in a way that ignores the separation, but that makes it harder to maintain, accessible and secure. Using a div with a click handler instead of a button also removes keyboard and screen-reader behaviour that the element provides.
- **Correction:** Choose the element for its meaning, the stylesheet for appearance and the script for interaction. Semantic HTML is part of the interface contract, not a stylistic preference.
- **Contrast:** wrong: <div onclick="save()">Save</div> · right: <button type="button" onclick="save()">Save</button>

### m2

- **Belief:** Client-side validation is enough because users cannot bypass the page.
- **Why it fails:** Users can disable JavaScript, edit the page or send an HTTP request without the browser UI. An attacker will do exactly that. If the server trusts the client's validation, invalid or malicious data reaches the database and can break other users.
- **Correction:** Treat every request as untrusted. Validate and authorise on the server, then use client validation only to give honest users faster feedback.
- **Contrast:** wrong: The form checks the email, so the API can trust it. · right: The form checks for speed; the API validates again because the request may not come from the form.

## Guided practice

### p1

- **Prompt:** Which language should define a page's heading and paragraph structure?
- **Hint:** It is the language of meaning, not appearance or behaviour.
- **Answer:** HTML defines the heading and paragraph structure; CSS and JavaScript should not be the source of that meaning.
- **Feedback:** correct: You chose the language whose job is structure and meaning. · incorrect: HTML supplies headings, paragraphs and other semantic structure. CSS changes how they look and JavaScript changes what they do.

### p2

- **Prompt:** What does an HTTP 404 status mean, and whose responsibility is it?
- **Hint:** The request reached a server, but the resource was not found.
- **Answer:** 404 means the server could not find the requested resource. It is a server-side response about the request path, not a network failure.
- **Feedback:** correct: You distinguished a server response from a connection failure. · incorrect: A 404 is an HTTP response: the server was reached but has no resource at that path. A DNS or connection failure would happen earlier.

### p3

- **Prompt:** Why is a button element better than a clickable div for an action?
- **Hint:** Think about keyboard focus, Enter/Space and screen-reader announcement.
- **Answer:** A button is focusable, activates with the keyboard and is announced as a button; a div needs those behaviours recreated and is usually inaccessible without extra work.
- **Feedback:** correct: You connected semantic HTML to behaviour that users and assistive technology rely on. · incorrect: A div has no built-in button role, focus or keyboard activation. The native button supplies them, which is why semantics are functional.

## Assessment

### a1 — `short-answer`

- **Prompt:** Which language provides the structure and meaning of a web page's headings and paragraphs?
- **Model answer:** HTML
- **Marking criteria:** Names the markup language rather than CSS or JavaScript. · Connects it to structure and meaning, not appearance.
- **Accepted answers:** HTML · html · HyperText Markup Language

### a2 — `short-answer`

- **Prompt:** In a client-server web app, which side owns the database and enforces permissions?
- **Model answer:** server
- **Marking criteria:** Names the back-end server, not the browser. · Recognises that the client is untrusted for authority.
- **Accepted answers:** server · the server · back end · backend

### a3 — `short-answer`

- **Prompt:** A pupil submits a sign-up form. Put these events in order and name where the client-server boundary is crossed: browser sends POST /api/signup, client checks the email format, server validates and inserts the row, server returns 201 Created, browser updates the DOM to show confirmation.
- **Model answer:** The client checks the email format first for fast feedback, then the browser sends POST /api/signup with the body. The boundary is crossed when that request leaves the browser and reaches the server. The server validates again, inserts the row and returns 201 Created; the browser receives the response and updates the DOM. The client check is not the authority because the request can be edited or sent without the page.
- **Marking criteria:** Orders client check, POST request, server validation/insert, 201 response, DOM update. · Places the client-server boundary at the request leaving the browser and reaching the server. · Explains that the server repeats validation because the client can be bypassed.

### a4 — `short-answer`

- **Prompt:** A developer removes the server-side email check because the browser already validates the form. Explain the security consequence and name one server-side check that must remain.
- **Model answer:** The browser check can be disabled, edited or bypassed by sending an HTTP request directly, so removing the server check lets invalid or malicious values reach the database. The server must validate the email format and the request body before inserting, and it must also authenticate the caller and enforce permissions. Client validation is only a usability shortcut; the server remains the authority for stored data.
- **Marking criteria:** Explains that client validation can be bypassed or skipped. · Names server-side validation of the submitted value as a required check. · Recognises that validation is separate from authentication/authorisation and that the server owns stored data.

### a5 — `code`

- **Prompt:** Complete escape_html(text) so it encodes &, < and > before text is inserted into a page. Print the escaped form of <b>Ada & Ben</b>.
- **Model answer:** Replace & with &amp; first, then < with &lt; and > with &gt;. The order matters: replacing < first and then replacing & would double-encode the ampersand in &lt;. The result is &lt;b&gt;Ada &amp; Ben&lt;/b&gt;.
- **Marking criteria:** Escapes & first, then < and >, avoiding double-encoding. · Produces the expected escaped string for the stated input. · Connects output encoding to preventing markup injection, not merely formatting.
- **Code exercise:** 1 tests

## Transfer

### t1

- **Prompt:** A school builds a results page that fetches marks from an API and renders them in the browser. A pupil changes the JavaScript to show 100% and screenshots it. Explain why the school's database is unaffected, why the screenshot is not evidence of a changed mark, and what the server must check when a teacher edits a mark.
- **Why it transfers:** The lesson separates structure, style and behaviour on a static page. The results page adds authority and evidence, so the learner must apply the client-server trust boundary to a claim about data rather than repeat an HTML definition.
- **Answer:** The browser only displays data the server returned; editing the DOM changes the local page, not the stored record. A screenshot is therefore evidence of what the browser rendered, not of the database. When a teacher edits a mark, the server must authenticate the teacher, check that they are allowed to change that pupil's result, validate the value, write it transactionally and record an audit entry.
- **Marking:** Explains that client-side changes do not alter server data. · Distinguishes a rendered screenshot from authoritative stored evidence. · Requires authentication, authorisation and server-side validation for the edit.

## Retrieval

- **x1 (next-day):** What is the DOM? — answer: The browser's live tree of the page, which scripts can read and modify after the HTML is parsed.
- **x2 (week-later):** Why must a server repeat client-side validation? — answer: The client can be bypassed or modified, so the server cannot trust that its own page performed the check.
- **x3 (month-later):** What does an HTTP 401 status mean? — answer: The request is unauthenticated: the server does not know who the caller is, or the supplied credentials are missing or invalid.

## Summary

- HTML gives structure and meaning, CSS gives presentation, and JavaScript gives behaviour over the live DOM.
- An HTTP request carries a method, path, headers and optional body; the response carries a status and a representation.
- The client is untrusted for authority; the server authenticates, authorises, validates and owns the database.
- Client-side validation improves feedback, but server-side validation is the control that protects stored data.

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

