const shareBtn = document.getElementById('share-btn');
const shareMenu = document.getElementById('share-menu');

shareBtn.addEventListener('click', () => {
  shareMenu.classList.toggle('active');
});

// Закриває меню, якщо клацнути поза ним
document.addEventListener('click', (e) => {
  if (!shareBtn.contains(e.target) && !shareMenu.contains(e.target)) {
    shareMenu.classList.remove('active');
  }
});
