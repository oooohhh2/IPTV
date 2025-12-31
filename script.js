const toast = document.querySelector('.toast');
const copyButtons = document.querySelectorAll('[data-copy]');

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  toast.setAttribute('aria-hidden', 'false');

  setTimeout(() => {
    toast.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      toast.hidden = true;
    }, 250);
  }, 1800);
}

async function copyLink(url) {
  try {
    await navigator.clipboard.writeText(url);
    showToast('Playlist link copied');
  } catch (error) {
    console.error('Clipboard error', error);
    showToast('Unable to copy. Please copy manually.');
  }
}

copyButtons.forEach((button) => {
  const link = button.dataset.link;
  button.addEventListener('click', () => copyLink(link));
});
