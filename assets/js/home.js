(function () {
  var names = [].slice.call(document.querySelectorAll('[data-person]'));
  var filters = [].slice.call(document.querySelectorAll('[data-filter]'));

  function show(name) {
    names.forEach(function (n) {
      n.setAttribute('aria-pressed', n === name);
      document.getElementById('person-' + n.dataset.person).hidden = n !== name;
    });
  }
  names.forEach(function (n) { n.addEventListener('click', function () { show(n); }); });

  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      filters.forEach(function (o) { o.setAttribute('aria-pressed', o === f); });
      names.forEach(function (n) { n.hidden = f.dataset.filter !== 'all' && n.dataset.topic !== f.dataset.filter; });
      var current = names.filter(function (n) { return n.getAttribute('aria-pressed') === 'true'; })[0];
      if (!current || current.hidden) {
        var first = names.filter(function (n) { return !n.hidden; })[0];
        if (first) show(first);
      }
    });
  });

  var old = document.querySelectorAll('.old-post');
  var another = document.getElementById('another');
  var at = 0;
  another.hidden = old.length < 2;
  another.addEventListener('click', function () {
    old[at].hidden = true;
    at = (at + 1) % old.length;
    old[at].hidden = false;
  });
})();
