/**
 * Local & IndexedDB Storage System
 * Provides offline-first persistence for Profile, Projects, and Certifications with PDF attachments.
 */

const DB_NAME = 'JirapaPortfolioDB';
const DB_VERSION = 1;
const STORE_MEDIA = 'media_blobs';

function initDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_MEDIA)) {
        db.createObjectStore(STORE_MEDIA, { keyPath: 'id' });
      }
    };
    request.onsuccess = (e) => resolve(e.target.result);
    request.onerror = (e) => reject(e.target.error);
  });
}

async function saveMediaBlob(id, fileData, mimeType, fileName) {
  try {
    const db = await initDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readwrite');
      const store = tx.objectStore(STORE_MEDIA);
      store.put({ id, data: fileData, mimeType, fileName, updatedAt: Date.now() });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.error('IndexedDB saveMedia error:', err);
    try {
      localStorage.setItem('media_' + id, JSON.stringify({ data: fileData, mimeType, fileName }));
      return true;
    } catch(e) {
      console.warn('LocalStorage quota exceeded for media', e);
      return false;
    }
  }
}

async function getMediaBlob(id) {
  try {
    const db = await initDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readonly');
      const store = tx.objectStore(STORE_MEDIA);
      const req = store.get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.error('IndexedDB getMedia error:', err);
    const item = localStorage.getItem('media_' + id);
    return item ? JSON.parse(item) : null;
  }
}

async function deleteMediaBlob(id) {
  try {
    const db = await initDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_MEDIA, 'readwrite');
      const store = tx.objectStore(STORE_MEDIA);
      store.delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    localStorage.removeItem('media_' + id);
  }
}

const DEFAULT_PROFILE = {
  nameTh: 'จิราภา รื่นเรณู',
  nameEn: 'Jirapa Ruenranu',
  nicknameTh: 'อุ้ม',
  nicknameEn: 'Oum',
  titleTh: 'นักศึกษาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) & นักพัฒนาเว็บ Full-Stack',
  titleEn: 'ICT Student & Aspiring Full-Stack Web Developer',
  universityTh: 'มหาวิทยาลัยศรีปทุม (Sripatum University)',
  universityEn: 'Sripatum University (SPU)',
  facultyTh: 'คณะเทคโนโลยีสารสนเทศ สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)',
  facultyEn: 'Faculty of Information Technology (ICT Major)',
  gpax: '3.83',
  phone: '081-128-7468',
  line: 'jrp2804',
  email: 'jiraparunrenu@gmail.com',
  github: 'https://github.com/jirapa-r',
  bioTh: 'นักศึกษา ICT มหาวิทยาลัยศรีปทุม เกรดเฉลี่ยสะสม 3.83 มีความมุ่งมั่นพัฒนาเว็บแอปพลิเคชันที่ทันสมัย ปลอดภัย และมีประสิทธิภาพสูง มีทักษะด้าน Full-Stack (Tailwind CSS, JavaScript/TypeScript, Node.js, Cloudflare D1/SQLite) พร้อมทักษะการทำงานเป็นทีม การแก้ปัญหาเฉพาะหน้า และการสื่อสารอย่างมืออาชีพที่ได้รับจากการทำงานจริง',
  bioEn: 'ICT student at Sripatum University with a 3.83 GPAX. Dedicated to building modern, secure, and high-performance web applications. Proficient in Full-Stack technologies (Tailwind CSS, JavaScript/TypeScript, Node.js, Cloudflare D1/SQLite) with proven adaptability, customer communication, and teamwork skills developed from hands-on work experiences.'
};

const DEFAULT_PROJECTS = [
  {
    id: 'proj-1',
    titleTh: 'SPU Smart Canteen & POS System',
    titleEn: 'SPU Smart Canteen & POS System',
    category: 'Full-Stack',
    descTh: 'ระบบสั่งอาหารออนไลน์และจัดการร้านอาหารสำหรับโรงอาหารมหาวิทยาลัยศรีปทุม รองรับระบบตะกร้าสินค้า สแกน QR PromptPay และแดชบอร์ดคำนวณยอดขายแบบ Real-time',
    descEn: 'Online food ordering and cafeteria management system for SPU. Features dynamic cart, instant QR PromptPay payment, and real-time sales reporting dashboard.',
    tags: ['Tailwind CSS', 'Node.js', 'Express', 'Cloudflare D1', 'QR Payment'],
    githubUrl: 'https://github.com/jirapa-r/spu-smart-canteen',
    demoUrl: 'https://spu-smart-canteen.pages.dev',
    imageKey: 'img_proj_1',
    defaultImg: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-2',
    titleTh: 'ICT Learning Hub & Interactive Portal',
    titleEn: 'ICT Learning Hub & Interactive Portal',
    category: 'Frontend',
    descTh: 'เว็บพอร์ทัลรวบรวมสื่อการเรียนการสอน ตารางเรียน และสรุปเนื้อหาวิชาสำหรับนักศึกษาเทคโนโลยีสารสนเทศ ออกแบบด้วยสไตล์ Cyber Dark และ Glassmorphism รองรับสองภาษา',
    descEn: 'Interactive educational resource hub and schedule portal for ICT students. Designed with Cyber Dark aesthetic, glassmorphism, responsive UI, and bilingual toggle.',
    tags: ['HTML5', 'Tailwind CSS', 'Vanilla JS', 'Glassmorphism', 'i18n'],
    githubUrl: 'https://github.com/jirapa-r/ict-learning-portal',
    demoUrl: 'https://ict-learning.pages.dev',
    imageKey: 'img_proj_2',
    defaultImg: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-3',
    titleTh: 'Cloudflare D1 Inventory RESTful API',
    titleEn: 'Cloudflare D1 Inventory RESTful API',
    category: 'Backend',
    descTh: 'RESTful API Serverless ประสิทธิภาพสูงสำหรับการจัดการสต็อกสินค้าและยอดขาย ใช้งาน Cloudflare Workers ทำงานร่วมกับ SQLite-based Cloudflare D1 Database และระบบ JWT Auth',
    descEn: 'High-performance Serverless RESTful API service for inventory and sales tracking. Powered by Cloudflare Workers, Cloudflare D1 SQLite database, and JWT authentication.',
    tags: ['Cloudflare Workers', 'D1 Database', 'SQLite', 'REST API', 'JWT'],
    githubUrl: 'https://github.com/jirapa-r/cf-d1-inventory-api',
    demoUrl: 'https://cf-d1-api.workers.dev',
    imageKey: 'img_proj_3',
    defaultImg: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-4',
    titleTh: 'IoT Lab Environment Monitoring Dashboard',
    titleEn: 'IoT Lab Environment Monitoring Dashboard',
    category: 'Full-Stack',
    descTh: 'ระบบตรวจวัดอุณหภูมิและความชื้นในห้องปฏิบัติการคอมพิวเตอร์ เชื่อมต่อเซ็นเซอร์ DHT22 และบอร์ด ESP32 แสดงผลข้อมูล Real-time ผ่าน WebSockets พร้อมระบบแจ้งเตือน Line Notify',
    descEn: 'Computer lab IoT telemetry dashboard monitoring temperature and humidity via DHT22 and ESP32. Displays real-time WebSockets graphs with Line Notify alert integration.',
    tags: ['IoT', 'ESP32', 'WebSockets', 'Chart.js', 'Line Notify'],
    githubUrl: 'https://github.com/jirapa-r/iot-lab-monitor',
    demoUrl: 'https://iot-lab.pages.dev',
    imageKey: 'img_proj_4',
    defaultImg: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80'
  }
];

const SAMPLE_BASE64_PDF = 'JVBERi0xLjQKJcTl8uXrp/Og0MTGCjEgMCBvYmoKPDwgL1R5cGUgL0NhdGFsb2cgL1BhZ2VzIDIgMCBSID4+CmVuZG9iagoyIDAgb2JqCjw8IC9UeXBlIC9QYWdlcyAvS2lkcyBbMyAwIFJdIC9Db3VudCAxID4+CmVuZG9iagozIDAgb2JqCjw8IC9UeXBlIC9QYWdlIC9QYXJlbnQgMiAwIFIgL01lZGlhQm94IFswIDAgNjEyIDc5Ml0gL0NvbnRlbnRzIDQgMCBSIC9SZXNvdXJjZXMgPDwgL0ZvbnQgPDwgL0YxIDUgMCBSID4+ID4+ID4+CmVuZG9iago0IDAgb2JqCjw8IC9MZW5ndGggMTg1ID4+CnN0cmVhbQpCVAovRjEgMjQgVGYKNTAgNzAwIFRECihDRVJUSUZJQ0FURSBPRiBDT01QTEVUSU9OKSBUagowIC0zMCBURgovRjEgMTYgVGYKKENFTyAmIERFUEEgQWNhZGVteSAtIEppcmFwYSBSdWVucmFudSkgVGoKMCAtMjUgVGYKL0YxIDEyIFRmCihUaGlzIGlzIHRvIGNlcnRpZnkgZXhjZWxsZW5jZSBpbiBJQ1QgJiBXZWIgRGV2ZWxvcG1lbnQuKSBUagpFVAplbmRzdHJlYW0KZW5kb2JqCjUgMCBvYmoKPDwgL1R5cGUgL0ZvbnQgL1N1YnR5cGUgL1R5cGUxIC9CYXNlRm9udCAvSGVsdmV0aWNhID4+CmVuZG9iagp4cmVmCjAgNgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTUgMDAwMDAgbiAKMDAwMDAwMDA2OCAwMDAwMCBuIAowMDAwMDAwMTI1IDAwMDAwIG4gCjAwMDAwMDAyNDcgMDAwMDAgbiAKMDAwMDAwMDQ4NiAwMDAwMCBuIAp0cmFpbGVyCjw8IC9TaXplIDYgL1Jvb3QgMSAwIFIgPj4Kc3RhcnR4cmVmCjU2NAolJUVPRg==';

const DEFAULT_CERTS = [
  {
    id: 'cert-1',
    titleTh: 'Cloudflare Workers & D1 Database Certified Specialist',
    titleEn: 'Cloudflare Workers & D1 Database Certified Specialist',
    issuerTh: 'Cloudflare Developer Education',
    issuerEn: 'Cloudflare Developer Education',
    date: '2024-03',
    credentialId: 'CF-WKR-D1-89421',
    pdfKey: 'pdf_cert_1',
    hasPdf: true,
    pdfFileName: 'Cloudflare_Workers_D1_Certificate.pdf',
    pdfData: 'data:application/pdf;base64,' + SAMPLE_BASE64_PDF
  },
  {
    id: 'cert-2',
    titleTh: 'Cisco Networking Basics & Packet Tracer Essentials',
    titleEn: 'Cisco Networking Basics & Packet Tracer Essentials',
    issuerTh: 'Cisco Networking Academy',
    issuerEn: 'Cisco Networking Academy',
    date: '2023-11',
    credentialId: 'CSCO-NET-77412',
    pdfKey: 'pdf_cert_2',
    hasPdf: true,
    pdfFileName: 'Cisco_Networking_Certificate.pdf',
    pdfData: 'data:application/pdf;base64,' + SAMPLE_BASE64_PDF
  },
  {
    id: 'cert-3',
    titleTh: 'Full-Stack Modern Web Development Bootcamp',
    titleEn: 'Full-Stack Modern Web Development Bootcamp',
    issuerTh: 'Digital Economy Promotion Agency (DEPA)',
    issuerEn: 'Digital Economy Promotion Agency (DEPA)',
    date: '2023-08',
    credentialId: 'DEPA-FS-55102',
    pdfKey: 'pdf_cert_3',
    hasPdf: true,
    pdfFileName: 'FullStack_Bootcamp_Certificate.pdf',
    pdfData: 'data:application/pdf;base64,' + SAMPLE_BASE64_PDF
  },
  {
    id: 'cert-4',
    titleTh: 'Python for Data & Web Applications',
    titleEn: 'Python for Data & Web Applications',
    issuerTh: 'Sripatum University & SkillLane',
    issuerEn: 'Sripatum University & SkillLane',
    date: '2022-12',
    credentialId: 'SPU-PY-33981',
    pdfKey: 'pdf_cert_4',
    hasPdf: true,
    pdfFileName: 'Python_Web_Certificate.pdf',
    pdfData: 'data:application/pdf;base64,' + SAMPLE_BASE64_PDF
  }
];

const Storage = {
  getProfile() {
    const raw = localStorage.getItem('jirapa_profile');
    if (!raw) {
      localStorage.setItem('jirapa_profile', JSON.stringify(DEFAULT_PROFILE));
      return DEFAULT_PROFILE;
    }
    return JSON.parse(raw);
  },
  saveProfile(profile) {
    localStorage.setItem('jirapa_profile', JSON.stringify(profile));
  },

  getProjects() {
    const raw = localStorage.getItem('jirapa_projects');
    if (!raw) {
      localStorage.setItem('jirapa_projects', JSON.stringify(DEFAULT_PROJECTS));
      return DEFAULT_PROJECTS;
    }
    return JSON.parse(raw);
  },
  saveProjects(projects) {
    localStorage.setItem('jirapa_projects', JSON.stringify(projects));
  },

  getCerts() {
    const raw = localStorage.getItem('jirapa_certs');
    if (!raw) {
      localStorage.setItem('jirapa_certs', JSON.stringify(DEFAULT_CERTS));
      return DEFAULT_CERTS;
    }
    return JSON.parse(raw);
  },
  saveCerts(certs) {
    localStorage.setItem('jirapa_certs', JSON.stringify(certs));
  },

  async saveMedia(id, dataUrl, mimeType, fileName) {
    return await saveMediaBlob(id, dataUrl, mimeType, fileName);
  },
  async getMedia(id) {
    return await getMediaBlob(id);
  },
  async deleteMedia(id) {
    return await deleteMediaBlob(id);
  }
};

window.StorageService = Storage;