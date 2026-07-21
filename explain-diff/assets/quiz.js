/* explain-diff-html quiz component.
 *
 * Inline this file into the generated page inside a <script> tag, then define
 * the quiz data and call ExplainQuiz.render:
 *
 *   <div id="quiz-root"></div>
 *   <script>
 *   /* ... this file's contents ... *​/
 *   ExplainQuiz.render(document.getElementById('quiz-root'), {
 *     seed: 20260721,               // any integer; vary per page (e.g. date)
 *     questions: [
 *       {
 *         prompt: "What does the new retry policy do when the queue is full?",
 *         correct: "It drops the oldest pending entry and enqueues the new one.",
 *         distractors: [
 *           "It blocks the caller until space frees up.",
 *           "It rejects the new entry with an error.",
 *           "It doubles the queue capacity."
 *         ],
 *         explanation: "See Enqueue() in queue.cs: the change replaces the " +
 *           "throw with EvictOldest() followed by Add(). Blocking was the " +
 *           "OLD behavior, which is the misconception behind option A."
 *       },
 *       // ... 3 to 7 questions total
 *     ]
 *   });
 *   </script>
 *
 * Guarantees provided mechanically (do not re-implement in page code):
 *  - Correct-answer positions are balanced across the question set: a
 *    balanced position sequence is generated and seed-shuffled, so no
 *    position, letter, or pattern reveals answers.
 *  - Distractor order is independently seed-shuffled per question.
 *  - Correctness lives only in this closure until the user selects an
 *    option; nothing in the pre-selection DOM (classes, data-* attributes,
 *    titles, aria labels, source order) encodes the answer.
 *  - Feedback appears only after selection, via an aria-live region, and
 *    correctness is conveyed by text and iconography, not color alone.
 */
(function (global) {
  'use strict';

  // Deterministic PRNG (mulberry32) so a per-page seed yields a stable
  // but non-obvious arrangement.
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffled(arr, rand) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  // Assign the correct answer's position for each question by shuffling a
  // balanced sequence of positions, so the distribution across the set is
  // as even as the counts allow.
  function balancedPositions(questionCount, optionCounts, rand) {
    var maxOptions = Math.max.apply(null, optionCounts);
    var pool = [];
    while (pool.length < questionCount) {
      for (var p = 0; p < maxOptions && pool.length < questionCount; p++) {
        pool.push(p);
      }
    }
    pool = shuffled(pool, rand);
    // Clamp each assigned position to the question's own option count.
    return pool.map(function (pos, i) { return pos % optionCounts[i]; });
  }

  // Pure layout step, exported for headless testing: returns, per question,
  // the display-ordered option texts and the index of the correct one.
  function layout(questions, seed) {
    var rand = mulberry32(seed);
    var counts = questions.map(function (q) { return q.distractors.length + 1; });
    var positions = balancedPositions(questions.length, counts, rand);
    return questions.map(function (q, i) {
      var others = shuffled(q.distractors, rand);
      var options = others.slice();
      options.splice(positions[i], 0, q.correct);
      return { options: options, correctIndex: positions[i] };
    });
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render(root, config) {
    if (!root) throw new Error('ExplainQuiz.render: missing root element');
    var questions = config.questions || [];
    if (questions.length < 3 || questions.length > 7) {
      throw new Error('ExplainQuiz: expected 3-7 questions, got ' + questions.length);
    }
    var plan = layout(questions, config.seed == null ? 1 : config.seed);

    questions.forEach(function (q, qi) {
      var card = el('section', 'quiz-card');
      var heading = el('h3', 'quiz-prompt');
      heading.appendChild(el('span', 'quiz-number', 'Question ' + (qi + 1) + '. '));
      heading.appendChild(document.createTextNode(q.prompt));
      card.appendChild(heading);

      var list = el('div', 'quiz-options');
      list.setAttribute('role', 'group');
      list.setAttribute('aria-label', 'Answer choices for question ' + (qi + 1));

      var feedback = el('p', 'quiz-feedback');
      feedback.setAttribute('aria-live', 'polite');
      feedback.hidden = true;

      var answered = false;
      var entry = plan[qi];

      entry.options.forEach(function (text, oi) {
        var btn = el('button', 'quiz-option');
        btn.type = 'button';
        btn.textContent = text; // aria label = option text; never correctness
        btn.addEventListener('click', function () {
          if (answered) return;
          answered = true;
          var isCorrect = oi === entry.correctIndex;
          var buttons = list.querySelectorAll('.quiz-option');
          buttons.forEach(function (b, bi) {
            b.disabled = true;
            if (bi === entry.correctIndex) b.classList.add('is-correct');
            if (bi === oi && !isCorrect) b.classList.add('is-incorrect');
          });
          btn.classList.add('is-selected');
          feedback.hidden = false;
          feedback.classList.add(isCorrect ? 'is-correct' : 'is-incorrect');
          feedback.textContent = (isCorrect ? '\u2713 Correct. ' : '\u2717 Not quite. ')
            + q.explanation;
        });
        list.appendChild(btn);
      });

      card.appendChild(list);
      card.appendChild(feedback);
      root.appendChild(card);
    });
  }

  var api = { render: render, _layout: layout, _mulberry32: mulberry32 };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api; // headless testing under Node
  }
  global.ExplainQuiz = api;
})(typeof window !== 'undefined' ? window : this);
