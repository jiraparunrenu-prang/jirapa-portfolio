/**
 * Cyber Neon Toast Notification System
 */

class ToastManager {
  constructor() {
    this.container = null;
    this.initContainer();
  }

  initContainer() {
    let container = document.getElementById('cyber-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'cyber-toast-container';
      container.className = 'fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4';
      document.body.appendChild(container);
    }
    this.container = container;
  }

  show(message, type = 'success', duration = 3500) {
    if (!this.container) this.initContainer();

    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto flex items-center gap-3 p-4 rounded-xl border backdrop-blur-md shadow-2xl transition-all duration-300 transform translate-y-4 opacity-0';

    let icon = 'fa-check-circle';
    let borderColor = 'border-cyan-500/50';
    let bgGradient = 'bg-slate-900/90';
    let textColor = 'text-cyan-400';
    let shadowGlow = 'shadow-[0_0_20px_rgba(34,211,238,0.3)]';

    if (type === 'error') {
      icon = 'fa-triangle-exclamation';
      borderColor = 'border-rose-500/50';
      textColor = 'text-rose-400';
      shadowGlow = 'shadow-[0_0_20px_rgba(244,63,94,0.3)]';
    } else if (type === 'info') {
      icon = 'fa-circle-info';
      borderColor = 'border-teal-500/50';
      textColor = 'text-teal-400';
      shadowGlow = 'shadow-[0_0_20px_rgba(20,184,166,0.3)]';
    } else if (type === 'warning') {
      icon = 'fa-bell';
      borderColor = 'border-amber-500/50';
      textColor = 'text-amber-400';
      shadowGlow = 'shadow-[0_0_20px_rgba(245,158,11,0.3)]';
    }

    toast.className += ` ${borderColor} ${bgGradient} ${shadowGlow}`;

    toast.innerHTML = `
      <div class="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center ${textColor} border border-white/10">
        <i class="fa-solid ${icon}"></i>
      </div>
      <div class="flex-1 text-sm font-medium text-slate-100 pr-2 leading-relaxed">
        ${message}
      </div>
      <button class="flex-shrink-0 text-slate-400 hover:text-white transition-colors p-1" onclick="this.parentElement.remove()">
        <i class="fa-solid fa-xmark text-xs"></i>
      </button>
    `;

    this.container.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });

    // Auto dismiss
    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-x-6');
      setTimeout(() => {
        if (toast.parentElement) toast.remove();
      }, 300);
    }, duration);
  }
}

window.Toast = new ToastManager();