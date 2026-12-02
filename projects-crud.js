/**
 * Projects CRUD & Filtering Manager
 */

class ProjectsManager {
  constructor() {
    this.projects = [];
    this.currentFilter = 'all';
    this.editingId = null;
    this.tempImageData = null;
    this.init();
  }

  init() {
    this.loadProjects();
    this.setupListeners();
    this.render();
  }

  loadProjects() {
    this.projects = window.StorageService.getProjects();
  }

  setupListeners() {
    window.addEventListener('langChanged', () => {
      this.render();
      this.updateFilterButtons();
    });

    const filterContainer = document.getElementById('project-filters');
    if (filterContainer) {
      filterContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter]');
        if (!btn) return;
        this.currentFilter = btn.getAttribute('data-filter');
        this.updateFilterButtons();
        this.render();
      });
    }

    const btnAdd = document.getElementById('btn-add-project');
    if (btnAdd) {
      btnAdd.addEventListener('click', () => this.openModal());
    }

    const form = document.getElementById('project-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.saveProjectFromForm();
      });
    }

    const inputImg = document.getElementById('proj-image-input');
    if (inputImg) {
      inputImg.addEventListener('change', (e) => this.handleImageSelect(e));
    }
  }

  updateFilterButtons() {
    const buttons = document.querySelectorAll('#project-filters [data-filter]');
    buttons.forEach(btn => {
      const filter = btn.getAttribute('data-filter');
      if (filter === this.currentFilter) {
        btn.className = 'px-4 py-2 rounded-xl text-sm font-semibold border border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all';
      } else {
        btn.className = 'px-4 py-2 rounded-xl text-sm font-medium border border-slate-700/60 bg-slate-800/40 text-slate-400 hover:text-slate-200 hover:border-slate-600 transition-all';
      }
    });
  }

  filteredProjects() {
    if (this.currentFilter === 'all') return this.projects;
    return this.projects.filter(p => p.category.toLowerCase() === this.currentFilter.toLowerCase());
  }

  async render() {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    const list = this.filteredProjects();
    const lang = window.I18n ? window.I18n.getLang() : 'th';

    if (list.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-16 text-center text-slate-500">
          <i class="fa-solid fa-folder-open text-4xl mb-3 text-cyan-500/30"></i>
          <p class="text-base">${lang === 'th' ? 'ไม่พบผลงานในหมวดหมู่นี้' : 'No projects found in this category'}</p>
        </div>
      `;
      return;
    }

    container.innerHTML = '';

    for (const proj of list) {
      const title = lang === 'th' ? (proj.titleTh || proj.titleEn) : (proj.titleEn || proj.titleTh);
      const desc = lang === 'th' ? (proj.descTh || proj.descEn) : (proj.descEn || proj.descTh);
      
      let imgSrc = proj.defaultImg || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80';
      if (proj.imageKey) {
        const media = await window.StorageService.getMedia(proj.imageKey);
        if (media && media.data) {
          imgSrc = media.data;
        }
      }

      const tagsHtml = (proj.tags || []).map(tag => `
        <span class="tech-badge">
          <i class="fa-solid fa-hashtag text-[10px] mr-1 opacity-70"></i>${tag}
        </span>
      `).join('');

      const card = document.createElement('div');
      card.className = 'cyber-card cyber-corner rounded-2xl overflow-hidden flex flex-col group';
      card.innerHTML = `
        <div class="relative h-48 w-full overflow-hidden bg-slate-950 border-b border-cyan-500/20">
          <img src="${imgSrc}" alt="${title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" id="img-${proj.id}">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
          
          <div class="absolute top-3 left-3">
            <span class="px-2.5 py-1 text-xs font-mono font-semibold uppercase tracking-wider rounded-md bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 backdrop-blur-md">
              <i class="fa-solid fa-terminal text-[10px] mr-1"></i>${proj.category}
            </span>
          </div>

          <label class="absolute top-3 right-3 cursor-pointer p-2 rounded-lg bg-slate-900/80 hover:bg-cyan-900/90 text-cyan-400 hover:text-cyan-200 border border-cyan-500/30 transition-all backdrop-blur-md" title="${lang === 'th' ? 'ใส่/เปลี่ยนรูปภาพ' : 'Change Image'}">
            <i class="fa-solid fa-camera text-xs"></i>
            <input type="file" accept="image/*" class="hidden" onchange="window.Projects.changeCardImage('${proj.id}', event)">
          </label>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors mb-2 font-cyber tracking-wide">
              ${title}
            </h3>
            <p class="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-3">
              ${desc}
            </p>
            <div class="flex flex-wrap gap-1.5 mb-5">
              ${tagsHtml}
            </div>
          </div>

          <div class="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-3">
              ${proj.demoUrl ? `
                <a href="${proj.demoUrl}" target="_blank" rel="noopener" class="text-cyan-400 hover:text-cyan-200 font-medium inline-flex items-center gap-1 transition-colors">
                  <i class="fa-solid fa-arrow-up-right-from-square text-[11px]"></i> Demo
                </a>
              ` : ''}
              ${proj.githubUrl ? `
                <a href="${proj.githubUrl}" target="_blank" rel="noopener" class="text-slate-400 hover:text-white font-medium inline-flex items-center gap-1 transition-colors">
                  <i class="fa-brands fa-github text-[12px]"></i> Code
                </a>
              ` : ''}
            </div>

            <div class="flex items-center gap-1.5">
              <button onclick="window.Projects.editProject('${proj.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 hover:border-cyan-500/50 transition-all" title="Edit">
                <i class="fa-solid fa-pen-to-square"></i>
              </button>
              <button onclick="window.Projects.deleteProject('${proj.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 border border-slate-700 hover:border-rose-500/50 transition-all" title="Delete">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>
      `;

      container.appendChild(card);
    }
  }

  async changeCardImage(projId, event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target.result;
      const imageKey = 'img_' + projId;
      await window.StorageService.saveMedia(imageKey, dataUrl, file.type, file.name);

      const proj = this.projects.find(p => p.id === projId);
      if (proj) {
        proj.imageKey = imageKey;
        proj.defaultImg = dataUrl;
        window.StorageService.saveProjects(this.projects);
      }

      const imgEl = document.getElementById('img-' + projId);
      if (imgEl) imgEl.src = dataUrl;

      window.Toast.show(window.I18n.t('toast.project_saved'), 'success');
    };
    reader.readAsDataURL(file);
  }

  openModal(projId = null) {
    this.editingId = projId;
    this.tempImageData = null;

    const modal = document.getElementById('project-modal');
    const modalTitle = document.getElementById('project-modal-title');
    const form = document.getElementById('project-form');
    const preview = document.getElementById('proj-img-preview');

    if (!modal) return;

    if (projId) {
      const proj = this.projects.find(p => p.id === projId);
      if (!proj) return;

      modalTitle.textContent = window.I18n.t('modal.project.edit_title');
      document.getElementById('proj-title-th').value = proj.titleTh || '';
      document.getElementById('proj-title-en').value = proj.titleEn || '';
      document.getElementById('proj-category').value = proj.category || 'Full-Stack';
      document.getElementById('proj-desc-th').value = proj.descTh || '';
      document.getElementById('proj-desc-en').value = proj.descEn || '';
      document.getElementById('proj-tags').value = (proj.tags || []).join(', ');
      document.getElementById('proj-github').value = proj.githubUrl || '';
      document.getElementById('proj-demo').value = proj.demoUrl || '';

      if (preview) {
        preview.src = proj.defaultImg || '';
        preview.classList.remove('hidden');
      }
    } else {
      modalTitle.textContent = window.I18n.t('modal.project.add_title');
      form.reset();
      if (preview) preview.classList.add('hidden');
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  closeModal() {
    const modal = document.getElementById('project-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
    this.editingId = null;
    this.tempImageData = null;
  }

  handleImageSelect(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      this.tempImageData = {
        dataUrl: event.target.result,
        type: file.type,
        name: file.name
      };
      const preview = document.getElementById('proj-img-preview');
      if (preview) {
        preview.src = event.target.result;
        preview.classList.remove('hidden');
      }
    };
    reader.readAsDataURL(file);
  }

  async saveProjectFromForm() {
    const titleTh = document.getElementById('proj-title-th').value.trim();
    const titleEn = document.getElementById('proj-title-en').value.trim();
    const category = document.getElementById('proj-category').value;
    const descTh = document.getElementById('proj-desc-th').value.trim();
    const descEn = document.getElementById('proj-desc-en').value.trim();
    const tagsRaw = document.getElementById('proj-tags').value;
    const githubUrl = document.getElementById('proj-github').value.trim();
    const demoUrl = document.getElementById('proj-demo').value.trim();

    const tags = tagsRaw.split(',').map(s => s.trim()).filter(Boolean);

    if (this.editingId) {
      const idx = this.projects.findIndex(p => p.id === this.editingId);
      if (idx !== -1) {
        this.projects[idx] = {
          ...this.projects[idx],
          titleTh,
          titleEn,
          category,
          descTh,
          descEn,
          tags,
          githubUrl,
          demoUrl
        };

        if (this.tempImageData) {
          const imgKey = 'img_' + this.editingId;
          await window.StorageService.saveMedia(imgKey, this.tempImageData.dataUrl, this.tempImageData.type, this.tempImageData.name);
          this.projects[idx].imageKey = imgKey;
          this.projects[idx].defaultImg = this.tempImageData.dataUrl;
        }
      }
    } else {
      const newId = 'proj-' + Date.now();
      let imgKey = null;
      let defaultImg = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80';

      if (this.tempImageData) {
        imgKey = 'img_' + newId;
        await window.StorageService.saveMedia(imgKey, this.tempImageData.dataUrl, this.tempImageData.type, this.tempImageData.name);
        defaultImg = this.tempImageData.dataUrl;
      }

      const newProj = {
        id: newId,
        titleTh,
        titleEn,
        category,
        descTh,
        descEn,
        tags,
        githubUrl,
        demoUrl,
        imageKey: imgKey,
        defaultImg: defaultImg
      };

      this.projects.unshift(newProj);
    }

    window.StorageService.saveProjects(this.projects);
    this.closeModal();
    this.render();
    window.Toast.show(window.I18n.t('toast.project_saved'), 'success');
  }

  editProject(id) {
    this.openModal(id);
  }

  async deleteProject(id) {
    const confirmed = confirm(window.I18n.t('confirm.delete.msg'));
    if (!confirmed) return;

    this.projects = this.projects.filter(p => p.id !== id);
    window.StorageService.saveProjects(this.projects);
    await window.StorageService.deleteMedia('img_' + id);

    this.render();
    window.Toast.show(window.I18n.t('toast.project_deleted'), 'info');
  }
}

window.Projects = new ProjectsManager();