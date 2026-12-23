import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 11: networks, recursion, statistics and web items. */
export const ASSESSMENT_FEEDBACK_11: Record<string, FeedbackPair> = {
  "networks:a1": [
    "DNS (the domain name system) translates a human-readable domain name into an IP address before the connection is opened.",
    "DNS resolves names to IP addresses. HTTP fetches the page and TCP carries the connection, so naming either confuses the lookup with the request or transport. Resolution happens before any connection.",
  ],
  "networks:a2": [
    "A packet is the small addressed unit that carries a slice of data across an IP network.",
    "Data is split into packets, each carrying a destination address. A frame is the link-layer unit and a file is the whole data, so naming those describes the wrong level.",
  ],
  "networks:a3": [
    "Order: DNS resolution of school.example, then TCP connection and TLS handshake, then HTTP GET for /lessons, then the server's 200 response with HTML, then rendering. If DNS fails, the name never becomes an IP address and the failure occurs before any connection or HTTP request (unlike a 404, where the request reached the server).",
    "Fix the dependency order: you cannot connect before DNS gives the IP; you cannot request before connecting; you cannot render before the response. So the order is DNS → TCP/TLS → GET → 200 response → render. A DNS failure stops before the connection, while a 404 means the request worked but the path is missing. Putting GET before DNS or calling DNS failure a 404 reverses cause and symptom.",
  ],
  "networks:a4": [
    "First measure latency, jitter and packet loss. The fast download shows bandwidth is adequate; a call depends on short, stable round trips, so high or variable delay or loss causes stutter. Adding bandwidth does not reduce distance, queueing delay or jitter, so it may not help.",
    "The download tests throughput, not the call's sensitivity. Measure latency, jitter or loss, name delay or loss as the likely cause, and explain that more bandwidth does not shorten distance or reduce jitter. Suggesting more bandwidth, or only measuring speed, answers the wrong question.",
  ],
  "recursion:a1": [
    "Descent: factorial(4) → 3 → 2 → 1 → 0, with pending products 4×?, 3×?, 2×?, 1×?. factorial(0) returns 1. Unwind: 1×1 = 1, 2×1 = 2, 3×2 = 6, 4×6 = 24.",
    "Record each call on the way down with its pending multiplication, stop at factorial(0) = 1, then multiply on the way back: 1, 1, 2, 6, 24. Multiplying on the way down or stopping at 24 without the unwind confuses the order of recursion with a loop.",
  ],
  "recursion:a2": [
    "The base case stops the chain: it returns a value without making another recursive call, and every path must reach it.",
    "Every recursive function needs a base case that returns without calling itself again. Naming the recursive call, the stack or the return value misses what actually ends the chain; without a reachable base case the calls never stop.",
  ],
  "recursion:a4": [
    "Use iteration: 2,000,000 recursive calls would leave up to 2,000,000 frames on the stack and can overflow it, while a loop keeps constant stack space. A flat sequence gains no clarity from recursion.",
    "Choose iteration because the stack depth grows with the number of lines (2,000,000 frames) and can overflow, while a loop uses constant memory. Saying only that loops are faster misses the stack-depth reason; a flat list has no nested structure to justify recursion.",
  ],
  "statistics-data:a1": [
    "Sum = 5 + 9 + 11 + 15 = 40; mean = 40 ÷ 4 = 10.",
    "Add all the values (40) and divide by how many there are (4): 10. Dividing by 2 or giving the middle value describes the median or a partial sum, not the mean.",
  ],
  "statistics-data:a2": [
    "Range = largest − smallest = 12 − 3 = 9.",
    "Range measures spread: subtract the smallest value from the largest, 12 − 3 = 9. Giving the middle value or the mean answers a different statistic; adding or ignoring the smallest gives the wrong spread.",
  ],
  "statistics-data:a4": [
    "The truncated axis makes the bars look like 4,000 and 8,000 tall, so the second looks twice as high. The true difference is 4,000, which is 4,000 ÷ 24,000 × 100 ≈ 16.7%, not 100%. Comparing bar lengths instead of the labels makes a 16.7% difference look like a doubling; an axis from zero would show the true proportion.",
    "Compute from the printed values, not the drawn heights: (28,000 − 24,000) ÷ 24,000 × 100 ≈ 16.7%. The axis starting at 20,000 makes bar lengths 4,000 and 8,000, so the chart exaggerates the gap to look like 100%. Reading bar lengths as data, or dividing by 28,000, gives the wrong percentage.",
  ],
  "statistics-data:a5": [
    "40 is the outlier, far above the other values. Mean = 66 ÷ 5 = 13.2, pulled up above four of the five values. Median = 8, which the extreme value does not move. The median summarises a typical value better here; investigate the outlier rather than deleting it.",
    "Identify 40 as far from the rest. The mean 13.2 is pulled up by it, while the median 8 stays at the middle value, so choose the median for a typical value. Choosing the mean because it uses all the data ignores that the outlier distorts it; deleting the outlier silently is not justified.",
  ],
  "web-stack:a1": [
    "HTML provides the structure and meaning of headings and paragraphs. (CSS styles appearance; JavaScript adds behaviour.)",
    "HTML marks up structure and meaning. CSS controls appearance and JavaScript adds behaviour, so naming either answers a different role on the page.",
  ],
};
