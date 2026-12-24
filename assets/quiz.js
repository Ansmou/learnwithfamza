/* Learn with Famza: "Test yourself" on topic pages.
   Checks answers on the page only. Nothing is saved, and nothing is sent anywhere. */
(function () {
  'use strict';
  function finish(qz, ok, msg) {
    qz.classList.add('done', ok ? 'right' : 'wrong');
    var why = qz.querySelector('.why');
    why.querySelector('.res').textContent = msg;
    why.hidden = false;
    /* the button that was pressed is resting now, so put the focus on the answer: a screen reader reads it, and the next Tab goes on from here */
    why.tabIndex = -1;
    why.focus({ preventScroll: true });
    var quiz = qz.closest('.quiz'), all = quiz.querySelectorAll('.qz'), done = quiz.querySelectorAll('.qz.done'), right = quiz.querySelectorAll('.qz.right');
    quiz.querySelector('.score').textContent = done.length === all.length
      ? 'You got ' + right.length + ' out of ' + all.length + '. ' + (right.length === all.length ? 'Brilliant!' : 'Read the explanations, then try the story chapter to make it stick.')
      : 'So far: ' + right.length + ' right out of ' + done.length + '.';
  }
  document.querySelectorAll('.quiz .qz').forEach(function (qz) {
    var t = qz.getAttribute('data-t');
    if (t === 'pick') {
      var a = +qz.getAttribute('data-a'), btns = qz.querySelectorAll('.opts button');
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (qz.classList.contains('done')) return;
          var i = +b.getAttribute('data-i'), ok = i === a;
          btns.forEach(function (x) { x.disabled = true; });
          btns[a].classList.add('ok');
          if (!ok) b.classList.add('no');
          finish(qz, ok, ok ? 'Right!' : 'Not quite. The answer is: ' + btns[a].textContent);
        });
      });
    } else if (t === 'num') {
      var input = qz.querySelector('input'), check = qz.querySelector('.check'), want = parseFloat(qz.getAttribute('data-a'));
      var go = function () {
        if (qz.classList.contains('done')) return;
        var v = parseFloat(String(input.value).replace(',', '.'));
        if (isNaN(v)) { input.focus(); return; }
        var ok = Math.abs(v - want) < 1e-6 * Math.max(1, Math.abs(want));
        input.disabled = check.disabled = true;
        finish(qz, ok, ok ? 'Right!' : 'Not quite. The answer is ' + want + (qz.querySelector('.unit').textContent ? ' ' + qz.querySelector('.unit').textContent : '') + '.');
      };
      check.addEventListener('click', go);
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    } else if (t === 'order') {
      var n = +qz.getAttribute('data-n'), seq = [], obtns = qz.querySelectorAll('.opts button');
      obtns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (qz.classList.contains('done') || b.disabled) return;
          seq.push(+b.getAttribute('data-k'));
          b.disabled = true;
          b.setAttribute('data-pos', seq.length);
          if (seq.length === n) {
            var ok = seq.every(function (k, i) { return k === i; });
            finish(qz, ok, ok ? 'Right! That is the order.' : 'Not quite. Here is the right order:');
          }
        });
      });
    }
  });
})();

/* the three levels are folded <details>: a level link (or a #link on arrival) opens its level first */
(function () {
  'use strict';
  function openTo(id) {
    var d = id && document.getElementById(id);
    if (!d) return;
    var lv = d.closest ? d.closest('details.level') : null;
    if (lv && !lv.open) lv.open = true;
    d.scrollIntoView({ block: 'start' });
    if (!d.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SUMMARY|DETAILS)$/.test(d.tagName)) d.tabIndex = -1;
    d.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (!document.getElementById(id)) return;
    ev.preventDefault();
    openTo(id);
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  });
  if (location.hash) openTo(decodeURIComponent(location.hash.slice(1)));
})();
