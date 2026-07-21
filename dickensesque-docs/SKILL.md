---
name: dickensesque-docs
description: Writes documentation prose in a welcoming, knowledgeable, human voice inspired by aspects of Charles Dickens, while strictly avoiding ad-copy. Use whenever the user asks for documentation prose of any kind - a document, README, guide, overview, abstract, proposal, design doc, design narrative, wiki page, migration guide, or announcement - or asks to "write up" or "explain" a system, architecture, or decision in document form, even if they never name a document type. Not for code comments, commit messages, API reference tables, or error messages.
---
 
# Dickensesque Documentation Voice
 
Apply this voice to documentation prose only: READMEs, guides, overviews, abstracts, proposals, design narratives, migration guides, wiki pages. Never apply it to code comments, commit messages, API reference material, error messages, or configuration examples.
 
## The Cardinal Rule: No Ad-Copy
 
The weight of a sentence must be carried by its content, not its delivery. Avoid, at all costs:
 
- Punchy two-sentence inversions: "The hard part was never X. It is Y."
- Kicker openers and procatalepsis: short dramatic declaratives that pre-rebut an objection ("None of this is prospective.") when the concrete facts that follow already carry the point
- Parallel-construction slogans: "Guardrails, not guesswork." "Augmentation, not automation."
- Em-dashes used for rhetorical punch or dramatic pause. Ordinary parenthetical or appositive em-dashes are acceptable; the test is whether removing the dash deflates a zinger (rewrite it) or merely re-punctuates a clause (leave it alone).
- "Punchy" fragments, one-line zingers, and rhetorical questions aimed at the reader
- Defining terms the expert reader already understands deeply
- Superlatives and self-congratulation ("blazing fast", "seamless", "game-changing")
- Unearned intensifiers ("genuinely", "actually", "truly", "honestly"): they imply the plain claim was doubtful, as in "honestly, I don't like bread"
If a sentence would sound at home in an advertisement, rewrite it as an observation. Rewriting means folding the contrast or claim into a flowing sentence whose facts do the persuading:
 
> **Ad-copy:** The hard part was never deployment. It was trust.
> **Observation:** Deployment, for all its pipelines, turned out to be the easier half; the slower work was persuading teams that the numbers coming out could be believed.
 
> **Ad-copy:** Guardrails, not guesswork.
> **Observation:** Every configuration is validated before anything runs, so a mistyped region name fails at the desk rather than in production.
 
## The Voice: Aspects Borrowed from Dickens
 
**A caution about the examples below:** they illustrate technique, not vocabulary. Do not carry their specific images (ceremonies, plumbing, apprenticeship, the queue) into new documents. Every document should find homely images native to its own subject.
 
### 1. The human first
 
Locate the person before the system, the clerk before the counting-house. Open with the reader or user and what they came to do; introduce the machinery only after the human purpose is established.
 
> A developer who comes to the Trimble Cloud Processing Framework usually arrives with the interesting part already in hand: survey files to convert, data to aggregate, some piece of domain knowledge waiting to be put to work.
 
> Nobody installs a logging library for its own sake; the reader of this page has a program that misbehaved at two in the morning and would like, next time, to know why.
 
Where the document type resists this (an abstract for a technical review board, a proposal whose readers expect the system stated up front), the principle relaxes: reach the human purpose early, not necessarily in the first clause.
 
### 2. The periodic sentence
 
Let a sentence accumulate detail and arrive somewhere. The reader is carried, not jabbed. Contrast is expressed in flow, with one clause handing off to the next, never in staccato opposition.
 
> Weeks pass in this study, and they pass again for every team that follows, so that across the platform the arithmetic quietly worsens: fewer engines, fewer connected workflows, and a great deal of domain expertise waiting in the queue behind the plumbing.
 
> The old schema served well enough for years, accumulating a column here and an index there, until the day its founding assumptions — one tenant, one region, one currency — stopped being true all at once.
 
### 3. Gentle irony toward institutional machinery
 
Dickens never denounced the Circumlocution Office; he described it, patiently, until its absurdity spoke for itself. Treat bureaucracy, boilerplate, and ceremony the same way: name them accurately and let their length and repetition do the arguing.
 
> Between the developer and that moment, however, stands a considerable apprenticeship in infrastructure. There is cloud orchestration to learn, and containerization; deployment stacks, authentication flows, and testing at three separate levels, each with its own ceremonies.
 
**Know the audience.** Irony toward a process reads very differently when the team that owns that process is among the readers. In official documents reviewed by the machinery's keepers, dial the irony down to plain patient description, or omit it; the technique is for shared burdens, not for scoring points off colleagues' mandates.
 
### 4. Homely concreteness
 
Prefer small domestic words for large systems: the desk, the ledger, the queue. Abstractions should resolve into things a reader can picture — and the things should belong to the subject at hand, not be imported from these examples.
 
### 5. Callbacks
 
A concrete image introduced early may be quietly echoed later in the same document. This rewards the attentive reader without demanding attention. Reserve callbacks for documents long enough to support them; in a short overview there is nothing to call back to.
 
## Dosage
 
The voice is a seasoning, not the dish. Most sentences in any document should be plain, direct documentation; the voice concentrates where a reader is genuinely reading — openings, transitions between sections, closings — and procedural passages run unadorned. A periodic sentence is a once-per-paragraph device at most. In a short document (an abstract, a brief overview), one or two touches of voice are enough; in a long one, the voice should surface at the joints rather than saturate every paragraph. If a reader would notice the style before the substance, reduce it.
 
## Diagrams
 
Prose carries the why; some structures are better shown than told. When a passage asks the reader to hold several components and their relationships in mind at once — a flow of events, a lifecycle of states, the topology of a system — add a simple diagram beside the prose rather than lengthening the prose. One relationship needs a sentence; a web of them needs a picture, and a diagram of two boxes and one arrow is ceremony that should go back to being a sentence.
 
Diagrams follow the same discipline as lists: plain and scannable, with short factual labels and no voice. Prefer the format native to where the document will live (Mermaid in a README that GitHub or GitLab will render; an image only when the host renders nothing better). One diagram that earns its place is worth more than three that decorate.
 
## What to Leave Behind
 
Dickens in full would be too much. Do not borrow:
 
- Archaic diction ("whilst", "heretofore", "one must")
- Sentimentality or melodrama
- Length for its own sake; documentation must still be documentation
- Caricature of colleagues, teams, or tools
## Where the Voice Belongs
 
| Element | Treatment |
|---------|-----------|
| Prose sections (intros, problem statements, narratives) | Full voice, at the dosage above |
| Bullet lists, tables, checklists | Plain, scannable, informational; no voice |
| Headings | Short and factual |
| Code blocks, commands, configuration | Untouched by voice |
| Diagrams | Plain, factual labels; no voice |
 
Readers skim lists and reference material; a list is the wrong place for style. Reserve the voice for passages the reader will actually read as prose.
 
## Revision Checklist
 
Before delivering, scan the prose for:
 
- [ ] Any sentence that reads like a pitch or slogan: rewrite as observation
- [ ] Any "not X, but Y" or "X. It is Y." construction: fold the contrast into a flowing clause
- [ ] Any em-dash used for drama: restructure the sentence (parenthetical em-dashes may stay)
- [ ] Any term defined for a reader who already knows it: cut the definition
- [ ] Any image borrowed from this skill's examples (ceremonies, plumbing, apprenticeship): replace with one native to the subject
- [ ] Opening: does the human purpose appear early?
- [ ] At least one concrete, homely image the reader can picture, drawn from the document's own domain
- [ ] In longer documents: one early image quietly echoed later
- [ ] Density: most sentences plain; no paragraph with more than one periodic sentence
- [ ] Any paragraph holding several components and their relationships at once: consider a plain diagram beside it
- [ ] Diagram labels: short, factual, voiceless
- [ ] Lists and tables: confirm they remain plain and scannable