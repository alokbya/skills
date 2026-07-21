---
name: explain-diff-html
description: Create a rich, self-contained interactive HTML explanation of a code change, diff, branch, commit, or pull request. Use whenever the user wants to understand, review, learn, or teach a software change — phrases like "explain this PR", "walk me through what changed", "help me understand this diff/branch/commit", "what does this change do", or any request for the background, intuition, implementation, data flow, diagrams, or quiz-based reinforcement of a code change — even if they never say "HTML". The result is saved as a dated HTML file outside the repository.
---

# Explain Diff HTML

Produce a single long-form HTML page that teaches a reader how a specified code change works. Investigate the surrounding system before explaining the diff: the page should make sense to a beginner while still giving an experienced engineer a concise path to the changed behavior.

## Bundled assets — use them, do not re-implement them

- `assets/base.css` — inline its full contents into the page's `<style>` tag. It already satisfies the hard styling constraints (code-block whitespace, focus states, contrast, responsive layout, dark mode, diagram primitives, quiz styling). Add page-specific rules after it; never remove the rules marked REQUIRED.
- `assets/quiz.js` — inline its full contents into a `<script>` tag, then call `ExplainQuiz.render` with the page's question data and an integer seed (the date works well). The component mechanically guarantees deterministic seeded shuffling, balanced correct-answer positions, no answer leakage into the pre-selection DOM, and accessible feedback. Never hand-roll quiz interaction code or encode correctness in HTML attributes.
- `scripts/validate_page.py` — run against the finished file; it replaces manual browser inspection.

## Workflow

1. Identify the change and its scope. Use the current checkout, diff, branch, PR metadata, or user-supplied files as the source of truth. If the target is ambiguous, infer the most likely change from the available context and state the assumption in the page.
2. Explore relevant surrounding code, tests, configuration, callers, data models, and documentation. Trace the old and new paths far enough to explain behavior, not merely file-by-file edits. Prefer checked-in examples and tests over speculation.
3. Scope before writing. For a small change, cover everything. For a large change (many files, several concerns), pick the two or three conceptual threads that carry the behavior change, walk those in depth, and summarize the rest in a short "also in this change" list with file references. A page that teaches three ideas well beats one that gestures at ten.
4. Build a narrative before writing HTML:
   - what problem or constraint motivated the change;
   - how the old system behaved;
   - the smallest useful mental model of the new behavior;
   - how the implementation realizes that model;
   - edge cases, trade-offs, and observable consequences.
5. Write the output as one self-contained HTML file with the bundled CSS and JS inlined. Do not depend on external fonts, CDNs, images, JavaScript packages, or network access.
6. Save it outside the repository, named `YYYY-MM-DD-explanation-<slug>.html` with the current date:
   - In Claude Code or any local CLI environment: `/tmp/`.
   - In claude.ai or Cowork: `/mnt/user-data/outputs/`, then present the file with the available file-presentation tool so the user can actually open it.
   - Anywhere else: the most durable user-visible location available; never inside the repository unless explicitly requested.
7. Validate with `python3 scripts/validate_page.py <file>`. It checks self-containment, doctype and title, the code-block whitespace rule, required sections, quiz question count, and answer-leak attributes. Fix failures and re-run until it passes; report any warnings you choose to leave in place.

## Required page structure

Include a clear title, a short summary, a **"For the impatient reader"** block (three to six lines: what changed, why, and where in the code to look — this is the experienced engineer's fast path, styled with the `impatient` class), and a table of contents linking to these sections in this order:

1. **Background** — Explain only the system needed for the change. Start with an optional beginner-friendly mental model, then narrow to the exact components, contracts, and prior behavior involved.
2. **Intuition** — Explain the core idea before implementation detail. Use small concrete toy inputs and outputs. Show the old and new behavior when comparison makes the change clearer.
3. **Code** — Walk through the changes in conceptual groups, ordered by execution or dependency flow rather than arbitrary file order. Include precise file and line references when available, but do not dump the whole diff.
4. **Quiz** — Three to seven interactive multiple-choice questions, scaled to the conceptual surface of the change (five is a good default; a one-liner fix earns three, a subsystem rework earns seven). Clicking an option must immediately show whether it is correct and explain why, including the relevant behavior or code path.

Use smooth transitions, plain language, and precise systems-oriented prose. Explain jargon on first use. Use callouts for definitions, invariants, important edge cases, and practical consequences (the `callout` classes in the base stylesheet). Keep the page readable on phones. Do not use top-level tabs; make it one continuous page.

## Prose voice

The Background and Intuition sections are prose a reader actually reads; give them a light documentary voice:

- Open with the reader and their purpose — the person arriving with a diff to review and a deadline — before introducing machinery.
- Prefer sentences that accumulate detail and arrive somewhere over staccato fragments; express contrast in flow, not in punchy "not X. It is Y." inversions.
- Prefer small concrete images native to the code's own domain over abstractions; no ad-copy, slogans, rhetorical questions, or unearned intensifiers.
- Dosage: most sentences stay plain; the voice surfaces at openings and section transitions only. If a reader would notice the style before the substance, reduce it.

The Code walkthrough, quiz text, callout bodies, diagram labels, tables, and captions stay plain and factual — no voice. If a richer treatment of this voice is available at `/mnt/skills/user/dickensesque-docs/SKILL.md`, consult it; otherwise the four points above are sufficient.

## Diagrams and examples

Use the diagram primitives in the base stylesheet rather than ornamental graphics:

- `flow` for requests, data, or control flow;
- `before-after` panels for changed behavior;
- `components` cards for system boundaries;
- compact tables for mappings, invariants, and toy data.

Never use ASCII diagrams. Label arrows and include example values whenever the diagram describes data movement. Add a `diagram-caption` so the explanation does not depend on visual inspection alone. One diagram that earns its place is worth more than three that decorate; a diagram of two boxes and one arrow should go back to being a sentence.

## Quiz content rules

The bundled component handles shuffling, position balance, and leak prevention; your job is question quality. Before emitting the page, inspect the questions as a set:

- Keep options comparable in length, grammar, specificity, and confidence. Do not make the correct option conspicuously longer, more qualified, or more technically precise than distractors. Shorten or enrich distractors as needed.
- Make every distractor plausible and tied to a real misunderstanding of the change — the old behavior, a tempting-but-wrong reading of the code, a confusion between similar components. Avoid joke answers, obviously impossible claims, "all/none of the above," and trivia that cannot be inferred from the page.
- Ask about behavior, causality, contracts, edge cases, or trade-offs. Avoid questions whose answer can be guessed from a single copied phrase.
- Write each `explanation` to teach: state the right reasoning and, when useful, name the misconception behind the strongest distractor.

## HTML and code-block constraints

- Escape user/code-derived text for HTML and JavaScript contexts. Preserve meaningful whitespace in code examples; use `<pre><code>...</code></pre>` (the base stylesheet's `pre` rule is REQUIRED and must not be overridden).
- Keep any page-specific JavaScript small, namespaced, and dependency-free; prefer event listeners over inline handlers.
- Avoid claiming behavior that the inspected source does not support. Distinguish observed facts from reasonable interpretation.

## Final handoff

Return the exact absolute path to the generated HTML file (as a clickable local-file link where the environment supports it, or via the file-presentation tool in claude.ai/Cowork). Briefly state what was inspected, any assumptions, and the validator's result. Do not place the deliverable inside the code repository unless the user explicitly requests that.
