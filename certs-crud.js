/**
 * Certifications & PDF Attachment Manager
 */

class CertsManager {
  constructor() {
    this.certs = [];
    this.editingId = null;
    this.tempPdfData = null;
    this.init();
  }

  init() {
    this.loadCerts();
    this.setupListeners();
    this.render();
  }

  loadCerts() {
    this.certs = window.StorageService.getCerts();
  }

  setupListeners() {
    window.addEventListener('langChanged', () => {
      this.render();
    });

    const btnAdd = document.getElementById('btn-add-cert');
    if (btnAdd) {
      btnAdd.addEventListener('click', () => this.openModal());
    }

    const form = document.getElementById('cert-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.saveCertFromForm();
      });
    }

    const inputPdf = document.getElementById('cert-file-input');
    if (inputPdf) {
      inputPdf.addEventListener('change', (e) => this.handlePdfSelect(e));
    }
  }

  async render() {
    const container = document.getElementById('certs-grid');
    if (!container) return;

    const lang = window.I18n ? window.I18n.getLang() : 'th';
    container.innerHTML = '';

    for (const cert of this.certs) {
      const title = lang === 'th' ? (cert.titleTh || cert.titleEn) : (cert.titleEn || cert.titleTh);
      const issuer = lang === 'th' ? (cert.issuerTh || cert.issuerEn) : (cert.issuerEn || cert.issuerTh);
      
      const card = document.createElement('div');
      card.className = 'cyber-card cyber-corner rounded-2xl p-6 flex flex-col justify-between group';
      card.innerHTML = `
        <div>
          <div class="flex items-start justify-between gap-3 mb-4">
            <div class="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
              <i class="fa-solid fa-award text-2xl"></i>
            </div>
            <span class="px-2.5 py-1 text-xs font-mono font-semibold rounded-md bg-slate-800 text-slate-300 border border-slate-700">
              <i class="fa-regular fa-calendar-check text-[10px] mr-1 text-cyan-400"></i>${cert.date}
            </span>
          </div>

          <h3 class="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition-colors mb-2 font-cyber tracking-wide">
            ${title}
          </h3>

          <p class="text-sm text-cyan-400/90 font-medium mb-3 flex items-center gap-1.5">
            <i class="fa-solid fa-building-columns text-xs opacity-75"></i>${issuer}
          </p>

          <div class="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 mb-5 font-mono text-xs text-slate-400 flex items-center justify-between">
            <span>ID: ${cert.credentialId || 'VERIFIED'}</span>
            <span class="text-emerald-400 flex items-center gap-1"><i class="fa-solid fa-shield-check"></i> Verified</span>
          </div>
        </div>

        <div class="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
          <!-- PDF Actions -->
          <div class="flex items-center gap-2">
            <button onclick="window.Certs.viewPdf('${cert.id}')" class="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-semibold inline-flex items-center gap-1.5 transition-all shadow-[0_0_10px_rgba(6,182,212,0.2)]">
              <i class="fa-solid fa-file-pdf text-red-400"></i>
              <span>${lang === 'th' ? 'เปิดดู PDF' : 'View PDF'}</span>
            </button>
            <label class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 cursor-pointer inline-flex items-center gap-1 transition-all" title="${lang === 'th' ? 'แนบไฟล์ PDF' : 'Attach PDF'}">
              <i class="fa-solid fa-paperclip"></i>
              <input type="file" accept="application/pdf" class="hidden" onchange="window.Certs.attachPdfFile('${cert.id}', event)">
            </label>
          </div>

          <!-- Edit & Delete -->
          <div class="flex items-center gap-1.5">
            <button onclick="window.Certs.editCert('${cert.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 hover:border-cyan-500/50 transition-all" title="Edit">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button onclick="window.Certs.deleteCert('${cert.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 border border-slate-700 hover:border-rose-500/50 transition-all" title="Delete">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      `;

      container.appendChild(card);
    }
  }

  async attachPdfFile(certId, event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      window.Toast.show(window.I18n.t('toast.pdf_invalid'), 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target.result;
      const pdfKey = 'pdf_' + certId;
      await window.StorageService.saveMedia(pdfKey, dataUrl, file.type, file.name);

      const cert = this.certs.find(c => c.id === certId);
      if (cert) {
        cert.pdfKey = pdfKey;
        cert.hasPdf = true;
        cert.pdfFileName = file.name;
        cert.pdfData = dataUrl;
        window.StorageService.saveCerts(this.certs);
      }

      window.Toast.show(window.I18n.t('toast.pdf_attached'), 'success');
    };
    reader.readAsDataURL(file);
  }

  async viewPdf(certId) {
    const cert = this.certs.find(c => c.id === certId);
    if (!cert) return;

    let pdfData = cert.pdfData;
    if (cert.pdfKey) {
      const media = await window.StorageService.getMedia(cert.pdfKey);
      if (media && media.data) {
        pdfData = media.data;
      }
    }

    if (!pdfData) {
      window.Toast.show(window.I18n.t('cert.no_pdf'), 'warning');
      return;
    }

    const modal = document.getElementById('pdf-modal');
    const modalTitle = document.getElementById('pdf-modal-title');
    const iframe = document.getElementById('pdf-viewer-frame');
    const downloadBtn = document.getElementById('pdf-download-btn');

    const lang = window.I18n ? window.I18n.getLang() : 'th';
    const certTitle = lang === 'th' ? (cert.titleTh || cert.titleEn) : (cert.titleEn || cert.titleTh);

    if (modal && iframe) {
      modalTitle.textContent = certTitle;
      iframe.src = pdfData;

      if (downloadBtn) {
        downloadBtn.href = pdfData;
        downloadBtn.download = cert.pdfFileName || `${cert.titleEn || 'Certificate'}.pdf`;
      }

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  }

  closePdfModal() {
    const modal = document.getElementById('pdf-modal');
    const iframe = document.getElementById('pdf-viewer-frame');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      if (iframe) iframe.src = 'about:blank';
    }
  }

  openModal(certId = null) {
    this.editingId = certId;
    this.tempPdfData = null;

    const modal = document.getElementById('cert-modal');
    const modalTitle = document.getElementById('cert-modal-title');
    const form = document.getElementById('cert-form');

    if (!modal) return;

    if (certId) {
      const cert = this.certs.find(c => c.id === certId);
      if (!cert) return;

      modalTitle.textContent = window.I18n.t('modal.cert.edit_title');
      document.getElementById('cert-title-th').value = cert.titleTh || '';
      document.getElementById('cert-title-en').value = cert.titleEn || '';
      document.getElementById('cert-issuer-th').value = cert.issuerTh || '';
      document.getElementById('cert-issuer-en').value = cert.issuerEn || '';
      document.getElementById('cert-date').value = cert.date || '';
      document.getElementById('cert-cred-id').value = cert.credentialId || '';
    } else {
      modalTitle.textContent = window.I18n.t('modal.cert.add_title');
      form.reset();
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  closeModal() {
    const modal = document.getElementById('cert-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
    this.editingId = null;
    this.tempPdfData = null;
  }

  handlePdfSelect(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      window.Toast.show(window.I18n.t('toast.pdf_invalid'), 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      this.tempPdfData = {
        dataUrl: event.target.result,
        type: file.type,
        name: file.name
      };
    };
    reader.readAsDataURL(file);
  }

  async saveCertFromForm() {
    const titleTh = document.getElementById('cert-title-th').value.trim();
    const titleEn = document.getElementById('cert-title-en').value.trim();
    const issuerTh = document.getElementById('cert-issuer-th').value.trim();
    const issuerEn = document.getElementById('cert-issuer-en').value.trim();
    const date = document.getElementById('cert-date').value.trim();
    const credId = document.getElementById('cert-cred-id').value.trim();

    if (this.editingId) {
      const idx = this.certs.findIndex(c => c.id === this.editingId);
      if (idx !== -1) {
        this.certs[idx] = {
          ...this.certs[idx],
          titleTh,
          titleEn,
          issuerTh,
          issuerEn,
          date,
          credentialId: credId
        };

        if (this.tempPdfData) {
          const pdfKey = 'pdf_' + this.editingId;
          await window.StorageService.saveMedia(pdfKey, this.tempPdfData.dataUrl, this.tempPdfData.type, this.tempPdfData.name);
          this.certs[idx].pdfKey = pdfKey;
          this.certs[idx].hasPdf = true;
          this.certs[idx].pdfFileName = this.tempPdfData.name;
          this.certs[idx].pdfData = this.tempPdfData.dataUrl;
        }
      }
    } else {
      const newId = 'cert-' + Date.now();
      let pdfKey = null;
      let pdfFileName = null;
      let pdfData = null;

      if (this.tempPdfData) {
        pdfKey = 'pdf_' + newId;
        await window.StorageService.saveMedia(pdfKey, this.tempPdfData.dataUrl, this.tempPdfData.type, this.tempPdfData.name);
        pdfFileName = this.tempPdfData.name;
        pdfData = this.tempPdfData.dataUrl;
      }

      const newCert = {
        id: newId,
        titleTh,
        titleEn,
        issuerTh,
        issuerEn,
        date,
        credentialId: credId,
        pdfKey,
        hasPdf: !!pdfData,
        pdfFileName,
        pdfData
      };

      this.certs.unshift(newCert);
    }

    window.StorageService.saveCerts(this.certs);
    this.closeModal();
    this.render();
    window.Toast.show(window.I18n.t('toast.cert_saved'), 'success');
  }

  editCert(id) {
    this.openModal(id);
  }

  async deleteCert(id) {
    const confirmed = confirm(window.I18n.t('confirm.delete.msg'));
    if (!confirmed) return;

    this.certs = this.certs.filter(c => c.id !== id);
    window.StorageService.saveCerts(this.certs);
    await window.StorageService.deleteMedia('pdf_' + id);

    this.render();
    window.Toast.show(window.I18n.t('toast.cert_deleted'), 'info');
  }
}

window.Certs = new CertsManager();