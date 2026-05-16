(function () {
  var root = document.documentElement;

  document.getElementById('themeToggle').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  var clock = document.getElementById('clock');
  var pad = function (n) { return n < 10 ? '0' + n : '' + n; };

  function tick() {
    var d = new Date();
    var date = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    var time = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
    clock.textContent = date + '  ' + time;
    clock.setAttribute('datetime', d.toISOString());
  }

  tick();
  // align the first interval to the next whole second to keep ticks crisp
  setTimeout(function () {
    tick();
    setInterval(tick, 1000);
  }, 1000 - (Date.now() % 1000));
})();
