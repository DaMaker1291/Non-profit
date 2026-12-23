import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 12: web stack and algebra/geometry items. */
export const ASSESSMENT_FEEDBACK_12: Record<string, FeedbackPair> = {
  "web-stack:a2": [
    "The server (back end) owns the database and enforces permissions; the browser is not trusted with authority.",
    "Data and trust live on the server: it stores the database and checks who may do what. The client can be edited by the user, so placing authority there means any visitor can bypass it.",
  ],
  "web-stack:a3": [
    "Order: client checks the email format, browser sends POST /api/signup, server validates and inserts the row, server returns 201 Created, browser updates the DOM. The boundary is crossed when the request leaves the browser for the server; the server re-validates because the client can be bypassed.",
    "Feedback check first, then the request, then server validation/insert, then the 201 response, then the DOM update. The boundary is the request leaving the browser; the server repeats validation because a request can be sent without the page. Putting server insert before the request, or treating the client check as authority, reverses the flow.",
  ],
  "web-stack:a4": [
    "The browser check can be bypassed by editing the page or sending the request directly, so invalid or malicious values reach the database. The server must still validate the email and request body, and authenticate the caller and enforce permissions.",
    "Client validation is only a usability shortcut; anyone can disable it or post directly. Removing the server check lets bad data in, so the server must validate the submitted value and check identity/permissions. Saying the browser check is enough confuses convenience with authority.",
  ],
  "polynomials:a1": [
    "P(2) = 2³ − 4(2²) + 2 + 6 = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
    "Substitute 2 into every term: 8 − 16 + 2 + 6 = 0. Sign slips in −4x² (giving +16) lead to 32; forgetting to substitute into all terms gives the wrong value.",
  ],
  "polynomials:a2": [
    "Set the factor to zero: x + 1 = 0, so the root is x = −1.",
    "A factor (x − r) gives root r; for x + 1 the root is −1. Giving 1 forgets to change the sign after solving x + 1 = 0.",
  ],
  "binomial:a1": [
    "In (x + 3)³ the x² term comes from 3 × x² × 3 = 9x² (coefficient C(3,1) × 3 = 9).",
    "Use the row 1, 3, 3, 1: the x² term is 3x²(3) = 9x². Taking the constant term 3³ = 27 or forgetting to multiply by the 3 from the bracket gives the wrong coefficient.",
  ],
  "binomial:a2": [
    "The constant term is 1³ = 1, since every x term vanishes at x⁰.",
    "The constant term comes from (1)³ = 1. Using the coefficient 8 from (2x)³ gives the x³ term, not the constant; the constant has no x in it.",
  ],
  "trig-rule:a1": [
    "Sine rule: a/sin A = b/sin B, so b = 7 × sin 90° / sin 30° = 7 × 1 ÷ 0.5 = 14 cm.",
    "Write a/sin A = b/sin B, so b = 7 × sin 90° ÷ sin 30° = 14. Using sin 30° = 2 by mistake, or inverting the ratio, gives 3.5; sin 90° is 1 and sin 30° is 0.5.",
  ],
  "trig-rule:a2": [
    "Cosine rule: c² = a² + b² − 2ab cos C = 49 + 81 − 2 × 7 × 9 × cos 60° = 130 − 63 = 67.",
    "Substitute into c² = a² + b² − 2ab cos C: 49 + 81 − 126 × 0.5 = 130 − 63 = 67. Forgetting the factor 2, or using cos 60° = 1, gives 4 or 130; the included angle fixes the cosine rule.",
  ],
  "circle-area-arc:a1": [
    "Sector area = (θ/360) × πr² = (60/360) × 36π = 6π cm².",
    "The sector is 60/360 = 1/6 of the full circle: 1/6 × 36π = 6π cm². Using the circumference formula 12π, or forgetting the fraction, gives the wrong area.",
  ],
  "circle-area-arc:a2": [
    "Arc length = (θ/360) × 2πr = (60/360) × 12π = 2π cm.",
    "Use the fraction 1/6 of the circumference 2πr = 12π: 12π/6 = 2π cm. Using πr² (the sector area) instead of the circumference confuses the two formulas.",
  ],
  "mixture-problems:a1": [
    "Original salt = 0.15 × 24 = 3.6 L. Solve 3.6 + x = 0.25(24 + x): 3.6 + x = 6 + 0.25x, so 0.75x = 2.4 and x = 3.2 litres.",
    "Find the starting salt (3.6 L), add x to both salt and total volume, and solve 3.6 + x = 0.25(24 + x) to get x = 3.2. Forgetting to add x to the total volume (giving x = 2.4) or taking 25% of 24 gives the wrong amount.",
  ],
};
