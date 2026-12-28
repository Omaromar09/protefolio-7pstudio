export function showToast(message, iconType = 'check') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');

  let iconClass = 'fa-solid fa-check';
  let iconColor = '#C8BBA7';
  if (iconType === 'error' || iconType === 'warning') {
    iconClass = 'fa-solid fa-circle-exclamation';
    iconColor = '#C87B6C';
  } else if (iconType === 'info') {
    iconClass = 'fa-solid fa-circle-info';
  }

  toast.innerHTML = `<span class="toast-icon" style="color:${iconColor}"><i class="${iconClass}"></i></span><span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 360);
  }, 3400);
}
