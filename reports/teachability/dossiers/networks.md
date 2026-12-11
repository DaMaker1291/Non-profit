# Networks & the internet (`networks`)

- Subject: **computing**
- Genome stage: **2**
- Genome prereqs: `binary-data`
- Curriculum: GCSE Computer Science, computer networks and the internet
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 445
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Explain how a message is split into packets, addressed, routed and reassembled, naming the role of IP and TCP.**
   - Evidence of success: The learner describes a packet carrying source and destination addresses, being routed hop by hop, and TCP using sequence numbers to restore order and request missing data.
2. **Distinguish latency from bandwidth and choose which one explains a stated slow experience.**
   - Evidence of success: The learner says a video call stutters because of latency and jitter, while a large download is slow because of limited bandwidth.
3. **Trace a DNS lookup and an HTTP request from a browser to a server, naming the client-server boundary.**
   - Evidence of success: The learner orders DNS resolution, TCP connection, HTTP request, server response and rendering, and identifies which steps run on the client.

## Declared prior knowledge and check

Concept ids: `binary-data`

- **d1:** Why is data sent over a network represented in binary?
  - Expected answer: Digital links carry discrete signals, so text, images and instructions are encoded as sequences of bits that the receiver can decode.
  - Targets: binary-data
- **d2:** How many different bit patterns can one byte hold, and why does a fixed-width address need a defined number of bits?
  - Expected answer: One byte holds 2⁸ = 256 patterns, from 0000 0000 to 1111 1111. A fixed-width address field has a finite set of patterns, so its width determines how many addresses it can represent and where the field ends.
  - Targets: binary-data

## Introduction

**Hook:** A message leaves a phone as one file and arrives at a server as many small packets. Some take a different route, one arrives late, and one is lost. The receiver still reconstructs the original message in the right order. The internet is not a wire from your device to a website; it is a collection of networks that agree on how to pass small addressed pieces toward a destination.

**Why it matters:** Most explanations of the internet stop at “data travels in packets”. That is true and nearly useless without the addressing, routing and reassembly that make packets work. This lesson separates the jobs: IP moves a packet toward an address, TCP checks that the stream is complete and ordered, DNS turns a name into an address, and HTTP gives meaning to the request. Keeping those layers separate explains why a DNS failure, a packet loss and a slow server produce different symptoms.

## Explanation

### Packets are addressed pieces, not tiny messages

A packet carries a header and a payload. The header includes source and destination IP addresses, a protocol number and enough information for routers to forward it. The payload is a slice of the original data. An IP address is itself a fixed-width binary number: its bits are grouped into a notation people can read, but routers compare the binary network and host parts. Splitting a file into packets lets different pieces travel independently and lets the network share links among many conversations. A packet does not need to know the whole route; each router chooses the next hop toward the destination.

Packets can arrive out of order, be duplicated or be lost. IP itself does not repair that; it is a best-effort delivery service. TCP adds sequence numbers, acknowledgements and retransmission so an application sees a reliable, ordered stream. UDP omits those guarantees and is used where timeliness matters more than completeness, such as a live call. The choice of transport is a design decision, not a detail hidden from the programmer.

### DNS is a distributed name service

People use names; routers use addresses. DNS resolves a domain name to an IP address through a hierarchy of servers and caches. A resolver may answer from its cache, or ask a root server, a top-level-domain server and the authoritative server for the domain. The answer has a time-to-live so caches eventually refresh. DNS is itself a distributed database, and its caching is why a change can take time to appear everywhere.

A DNS failure looks different from a server failure. If the name cannot resolve, the browser never reaches the address; if the address resolves but the server is down, the connection fails later. Understanding the order narrows the diagnosis. It also explains why a stale cache can send a user to an old address even after the service has moved.

### Latency and bandwidth are different constraints

Bandwidth is the amount of data a link can carry per second; latency is the time a small message takes to travel to the destination and back. A satellite link can have high bandwidth and high latency. A large file may download quickly once started, while a video call still feels delayed because each turn taking a long round trip. Jitter is variation in latency, and it is what makes a call stutter even when the average delay looks acceptable.

A network engineer measures the constraint that matters. Upgrading bandwidth will not fix a turn-taking delay caused by distance; moving a server closer or using a relay can reduce latency without adding capacity. Conversely, lowering latency will not make a huge backup transfer faster if the link is saturated. The symptom should decide the metric, not the other way round.

## Representations

### r1 — `computing.code`

The simulation splits a message into numbered packets and reassembles them by sequence number. It is a model, not a real TCP stack, but it shows why the number is necessary.

```text
def packetize(message, size=4):
    return [(i, message[i:i + size]) for i in range(0, len(message), size)]

def reassemble(packets):
    ordered = sorted(packets, key=lambda packet: packet[0])
    return "".join(payload for _, payload in ordered)

parts = packetize("NETWORKS")
print(reassemble(list(reversed(parts))))
```

Caption: The sequence number is the index of the slice. Sorting by it restores the original order even when the packets arrive reversed, which is the core of TCP's ordering job.

### r2 — `computing.trace`

The trace follows one request through resolution, connection and response. Each line names the layer doing the work, so a failure can be located rather than described as “the internet is down”.

```text
browser: GET https://school.example
DNS result = 203.0.113.10 (cache miss)
TCP connection = established on 443 (3-way handshake)
TLS session keys = derived; certificate = valid
HTTP status = 200 OK; body = 18 KB HTML
browser: parse HTML, request CSS and images
```

Caption: DNS happens before a connection can be made. The HTTP request happens after the connection and TLS are established, so a certificate error and a 404 are different failures.

### r3 — `computing.test`

The test checks loss and reordering, the two behaviours a toy reassembler must survive. A test that only sends packets in order would not exercise the sequence number at all.

```text
parts = packetize("ABCDEFGH", 2)
assert reassemble(parts) == "ABCDEFGH"
assert reassemble(list(reversed(parts))) == "ABCDEFGH"
assert reassemble([parts[2], parts[0], parts[3], parts[1]]) == "ABCDEFGH"
# A missing packet would leave a gap; TCP requests it again.
```

Caption: Reversing and shuffling the packets proves that reassembly uses the sequence number rather than arrival order. A missing packet is a separate reliability case.

## Worked examples

### w1: A 12 KB file is split into 1 KB packets. Explain what the receiver needs besides the payloads to reconstruct the file.

1. **Move:** Each packet needs a sequence number or byte offset so the receiver knows where its payload belongs.
   - **Why:** Arrival order is not guaranteed. Without a position, the receiver can collect every piece and still not know how to join them.
2. **Move:** The receiver needs a known total length or an end marker to know when the file is complete.
   - **Why:** A missing final packet can look like a shorter file. The end condition distinguishes “finished” from “still waiting”.
3. **Move:** TCP acknowledgements and retransmission recover a missing packet; IP alone would leave a gap.
   - **Why:** IP is best effort. The reliability guarantee belongs to the transport layer, which is why the application can read a continuous stream.

**Answer:** Payloads plus sequence positions, a known total length and a reliability mechanism such as TCP acknowledgements.

### w2: A user can load a small page quickly but a video call lags. Which metric explains the call, and why is bandwidth not the first suspect?

1. **Move:** The small page proves the connection works and has enough bandwidth for a modest transfer.
   - **Why:** A page loading quickly is evidence about capacity and reachability, but it does not measure how long a round trip takes under continuous interaction.
2. **Move:** A call depends on round-trip latency and jitter, because each participant waits for the other's audio.
   - **Why:** Conversation is turn-taking. A long or variable delay is audible even when the link can carry the video stream's bitrate.
3. **Move:** Measure round-trip time and jitter before adding bandwidth; a closer relay may help more.
   - **Why:** The symptom points to delay, not capacity. Buying more bandwidth would not shorten the distance or stabilise the delay.

**Answer:** Latency and jitter explain the call; bandwidth is not the bottleneck when small transfers are fast.

## Misconceptions taught

### m1

- **Belief:** A packet always follows the same route from sender to receiver.
- **Why it fails:** Routers choose a next hop based on their current routing information, and different packets can take different paths. A route can change while a connection is active. That is why packets carry addresses and sequence information rather than relying on a fixed circuit.
- **Correction:** Think of each packet as addressed independently. The receiver reassembles by sequence number, and TCP handles loss or reordering across whatever paths were used.
- **Contrast:** wrong: The file travels down one wire from the server to me. · right: The file is split into addressed packets that may take different routes and are reassembled at my device.

### m2

- **Belief:** More bandwidth always fixes a slow internet connection.
- **Why it fails:** Bandwidth is capacity, not delay. A call or game can be slow because each round trip takes too long, even when the link is mostly idle. Adding capacity does not reduce the speed of light or the number of hops.
- **Correction:** Measure latency, jitter and packet loss as well as throughput. Choose the fix that matches the symptom: capacity for bulk transfer, proximity or routing for delay, and loss recovery for a damaged link.
- **Contrast:** wrong: The video call lags, so upgrade to a faster plan. · right: The call lags because round-trip time is high; a closer server or relay may help more than extra bandwidth.

## Guided practice

### p1

- **Prompt:** What does DNS return for a domain name?
- **Hint:** It is not the web page itself; it is the address a connection can use.
- **Answer:** An IP address (and related records) that the client can use to reach the service.
- **Feedback:** correct: You separated name resolution from the page request. · incorrect: DNS resolves the name to an address. The HTTP request for the page happens after the client knows where to connect.

### p2

- **Prompt:** Why can a packet arrive after a later packet, and what restores the order?
- **Hint:** Routers forward independently; the transport layer has a number for each piece.
- **Answer:** Different packets can take different routes or wait in different queues, so arrival order varies. TCP uses sequence numbers to restore the original order.
- **Feedback:** correct: You separated routing from the transport-layer ordering guarantee. · incorrect: IP does not promise order. TCP's sequence numbers let the receiver sort the stream and detect a missing piece.

### p3

- **Prompt:** A school has a 1 Gbit/s link but a video call still stutters. Name one measurement to take before buying more bandwidth.
- **Hint:** The link has capacity; what else affects a live conversation?
- **Answer:** Measure round-trip latency, jitter and packet loss. A call can stutter because delay varies or packets are lost even when throughput is plentiful.
- **Feedback:** correct: You measured the quality of the path rather than assuming capacity is the only constraint. · incorrect: Bandwidth is only one property. Latency, jitter and loss directly affect a live call and can be poor on a fast link.

## Assessment

### a1 — `short-answer`

- **Prompt:** Which service translates a human-readable domain name into an IP address?
- **Model answer:** DNS
- **Marking criteria:** Names the domain name system rather than HTTP or TCP. · Recognises that resolution happens before the connection.
- **Accepted answers:** DNS · the DNS · domain name system

### a2 — `short-answer`

- **Prompt:** What is the small addressed unit called that carries a slice of data across an IP network?
- **Model answer:** packet
- **Marking criteria:** Names the network-layer unit, not a file or a frame only. · Recognises that the original data is split into several units.
- **Accepted answers:** packet · a packet · data packet

### a3 — `short-answer`

- **Prompt:** A pupil opens https://school.example/lessons in a browser. Put these steps in the correct order: HTTP GET for /lessons, DNS resolution of school.example, TCP connection and TLS handshake, the server returns 200 with HTML, the browser renders the page. State which step fails if the name cannot be resolved.
- **Model answer:** Order: DNS resolution, then TCP connection and TLS handshake, then HTTP GET for /lessons, then the server returns 200 with HTML, then the browser renders. If DNS cannot resolve the name, the browser never learns the IP address and cannot open the connection, so the failure occurs before the HTTP request. A 404, by contrast, means the connection and request succeeded but the server has no resource at that path.
- **Marking criteria:** Places DNS before the TCP/TLS connection and the HTTP request. · Places the server response after the request and rendering after the response. · States that a DNS failure happens before the connection/HTTP request and distinguishes it from a 404.

### a4 — `short-answer`

- **Prompt:** A school has a 1 Gbit/s connection, but a video call stutters while a large file download is fast. Name the measurement you would take first, explain which property is likely responsible, and say why adding bandwidth may not fix it.
- **Model answer:** Measure round-trip latency, jitter and packet loss rather than throughput alone. A fast large download shows that bandwidth is adequate; a call depends on short, stable round trips, so high or variable latency (jitter) or loss can make it stutter. Adding bandwidth does not reduce distance, queueing delay or jitter, so it may leave the call unchanged. A closer relay, traffic prioritisation or loss recovery addresses the actual symptom.
- **Marking criteria:** Names latency, jitter or packet loss as the measurement. · Explains that the fast download is evidence about bandwidth, while the call is delay- or loss-sensitive. · States why extra bandwidth does not necessarily reduce delay or jitter.

### a5 — `code`

- **Prompt:** Complete sequence_gap(packets) so it returns the first missing sequence number from a list of (sequence, payload) pairs. Print the gap for [(0, "A"), (1, "B"), (3, "D")].
- **Model answer:** Collect the sequence numbers in a set, then count upward from 0 until a number is absent. For the stated packets the set is {0, 1, 3}, so the first missing number is 2. TCP would use that gap to request the missing packet rather than silently joining the payloads.
- **Marking criteria:** Collects sequence numbers rather than payload lengths. · Returns 2 for the stated packets, the first missing position. · Connects the gap to TCP retransmission rather than treating it as an ordering-only problem.
- **Code exercise:** 1 tests

## Transfer

### t1

- **Prompt:** A rural clinic loses connectivity during a storm. It needs to send a 20 MB patient record and make an urgent voice call. Explain how packet loss, latency and bandwidth affect each task differently, and propose one network design change that helps the call without assuming more bandwidth.
- **Why it transfers:** The lesson separates the layers on a healthy network. The clinic adds loss and a life-critical priority, so the learner must choose a fix for the actual symptom and state the trade-off rather than repeat a definition.
- **Answer:** The 20 MB record is bandwidth-sensitive and can tolerate some delay; TCP retransmits lost packets, so it eventually completes if the link stays up. The call is latency- and loss-sensitive: retransmission arrives too late for conversation, so packet loss causes gaps and jitter makes turn-taking unstable. A closer relay or a lower-latency route helps the call; prioritising voice traffic can protect it from the bulk transfer, at the cost of slowing the record.
- **Marking:** Distinguishes the bulk transfer's bandwidth sensitivity from the call's latency and loss sensitivity. · Explains why TCP retransmission is unsuitable for real-time audio. · Proposes a routing or prioritisation change and names its trade-off.

## Retrieval

- **x1 (next-day):** What is the job of IP addressing? — answer: It gives a packet a destination so routers can forward it toward the right network; delivery is best effort.
- **x2 (week-later):** Why does TCP use sequence numbers? — answer: To restore the original order and detect missing or duplicated data when packets arrive out of order.
- **x3 (month-later):** What is the difference between latency and bandwidth? — answer: Latency is delay for a message to travel; bandwidth is how much data a link can carry per unit time.

## Summary

- IP addresses and routes packets on a best-effort basis; packets can take different paths and arrive out of order.
- TCP adds sequence numbers, acknowledgements and retransmission so an application sees a reliable ordered stream.
- DNS resolves names to addresses before a client can connect; HTTP carries the request after the connection exists.
- Latency, jitter and bandwidth explain different slow experiences, so the symptom should choose the measurement.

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

