const sound = document.querySelector('audio');

function startSound() {
  sound.play().catch(error => {
    if (error.name !== 'NotAllowedError' || sound.error || document.querySelector('.sound-button')) return;
    const button = document.createElement('button');
    button.className = 'sound-button';
    button.textContent = 'Play sound';
    button.onclick = () => {
      sound.play();
      button.remove();
    };
    sound.after(button);
    sound.addEventListener('error', () => button.remove());
  });
}

if (sound) {
  if (sound.loop) {
    const key = 'music-' + sound.getAttribute('src');
    try {
      sound.currentTime = Number(sessionStorage.getItem(key)) || 0;
    } catch (error) {}
    addEventListener('pagehide', () => {
      try {
        sessionStorage.setItem(key, sound.currentTime);
      } catch (error) {}
    });
  }

  startSound();
  addEventListener('pageshow', event => {
    if (event.persisted) startSound();
  });
}
