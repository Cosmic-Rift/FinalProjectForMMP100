function startTimer(seconds, timeoutPage) {
  const bar = document.getElementById('timer');
  let countdown;

  function run() {
    clearInterval(countdown);
    let left = seconds * 10;
    bar.style.width = '100%';
    countdown = setInterval(() => {
      left--;
      bar.style.width = (left / (seconds * 10)) * 100 + '%';
      if (left <= 0) {
        clearInterval(countdown);
        location.href = timeoutPage;
      }
    }, 100);
  }

  run();

  document.querySelectorAll('.choice').forEach(link => {
    link.addEventListener('click', () => clearInterval(countdown));
  });

  window.addEventListener('pageshow', event => {
    if (event.persisted) run();
  });
}
