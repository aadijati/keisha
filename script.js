function openGift() {
  const gift = document.querySelector('.gift');
  const message = document.querySelector('.message');

  // animasi kotak menghilang
  gift.style.opacity = '0';
  gift.style.pointerEvents = 'none';

  setTimeout(() => {
    gift.style.display = 'none';
    message.classList.add('show');

    // mulai animasi hati di HP
    if (window.innerWidth <= 600) {
      startHearts();
    }
  }, 600);
}

// fungsi bikin hati jatuh
function startHearts() {
  const container = document.getElementById('hearts-container');

  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = '💗';

    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (3 + Math.random() * 2) + 's';

    container.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }, 300);
}
