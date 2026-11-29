// Notes in posts (_includes/note.html).
// Pointing at the marked word opens its note with CSS alone. This adds the rest:
// a click, a tap, or Enter/Space on the word opens or closes the note;
// Escape, a click or tap elsewhere, or moving keyboard focus away closes it.
(function () {
  var notes = Array.prototype.slice.call(document.querySelectorAll('.note'));

  function set(note, open) {
    note.classList.toggle('open', open);
    note.querySelector('.note-on').setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  notes.forEach(function (note) {
    var word = note.querySelector('.note-on');
    note.classList.add('live');

    word.addEventListener('click', function () {
      set(note, !note.classList.contains('open'));
    });
    word.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        set(note, !note.classList.contains('open'));
      }
    });
    note.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && note.classList.contains('open')) {
        set(note, false);
        word.focus();
      }
    });
    note.addEventListener('focusout', function (event) {
      if (!note.contains(event.relatedTarget)) set(note, false);
    });
  });

  document.addEventListener('pointerdown', function (event) {
    notes.forEach(function (note) {
      if (!note.contains(event.target)) set(note, false);
    });
  });
})();
