/* Learn with Famza: "Test yourself" on topic pages.
   Checks answers on the page only. Nothing is saved, and nothing is sent anywhere. */
(function () {
  'use strict';
  function finish(qz, ok, msg) {
    qz.classList.add('done', ok ? 'right' : 'wrong');
    var why = qz.querySelector('.why');
    why.querySelector('.res').textContent = msg;
    why.hidden = false;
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
