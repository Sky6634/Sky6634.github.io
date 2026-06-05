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

  // Typewriter effect for the bio; the blinking cursor lives in CSS (.bio::after).
  var bio = document.querySelector('.bio');
  if (bio && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var text = bio.textContent, i = 0;
    bio.textContent = ''; // start empty: cursor blinks alone, then each char appears behind it
    setTimeout(function type() {
      bio.textContent += text.charAt(i++);
      if (i < text.length) setTimeout(type, 200);
    }, 200);
  }
})();
