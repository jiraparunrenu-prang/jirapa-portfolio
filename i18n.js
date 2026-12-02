/**
 * Bilingual Translation Engine (Thai / English)
 * Jirapa Ruenranu Portfolio
 */

const translations = {
  th: {
    // Navigation
    "nav.brand": "JIRAPA // ICT",
    "nav.about": "ข้อมูลส่วนตัว",
    "nav.education": "การศึกษา",
    "nav.skills": "ทักษะ",
    "nav.experience": "ประสบการณ์",
    "nav.projects": "ผลงาน",
    "nav.certifications": "การฝึกอบรม",
    "nav.contact": "ติดต่อ",

    // Hero / Personal Details
    "hero.status": "พร้อมรับงานฝึกงาน & ตำแหน่ง Junior Web Developer",
    "hero.greeting": "สวัสดีค่ะ ฉันชื่อ",
    "hero.name": "จิราภา รื่นเรณู",
    "hero.nickname": "ชื่อเล่น: อุ้ม",
    "hero.tagline": "นักศึกษาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) & นักพัฒนาเว็บ Full-Stack",
    "hero.bio": "นักศึกษา ICT มหาวิทยาลัยศรีปทุม เกรดเฉลี่ยสะสม 3.83 มีความมุ่งมั่นพัฒนาเว็บแอปพลิเคชันที่ทันสมัย ปลอดภัย และมีประสิทธิภาพสูง มีทักษะด้าน Full-Stack (Tailwind CSS, JavaScript/TypeScript, Node.js, Cloudflare D1/SQLite) พร้อมทักษะการทำงานเป็นทีม การแก้ปัญหาเฉพาะหน้า และการสื่อสารอย่างมืออาชีพที่ได้รับจากการทำงานจริง",
    "hero.btn.change_photo": "📷 เปลี่ยนรูปโปรไฟล์",
    "hero.btn.reset_photo": "↺ คืนค่ารูปเดิม",
    "hero.btn.contact": "ติดต่อฉัน",
    "hero.btn.projects": "ดูผลงานทั้งหมด",
    "hero.btn.download_cv": "ดาวน์โหลดเรซูเม่ (CV)",
    "hero.stat.gpax": "3.83",
    "hero.stat.gpax_label": "GPAX ปริญญาตรี (เกียรตินิยม)",
    "hero.stat.status_label": "มหาวิทยาลัยศรีปทุม",

    // Contact Quick Badges
    "contact.phone": "เบอร์โทรศัพท์",
    "contact.line": "LINE ID",
    "contact.email": "อีเมล Gmail",

    // Education
    "edu.title": "ประวัติการศึกษา",
    "edu.subtitle": "เส้นทางการเรียนรู้ด้านเทคโนโลยีสารสนเทศและการสื่อสารอย่างเข้มข้น",
    "edu.bachelor.degree": "ระดับปริญญาตรี (วท.บ. เทคโนโลยีสารสนเทศและการสื่อสาร)",
    "edu.bachelor.institution": "มหาวิทยาลัยศรีปทุม (Sripatum University - SPU)",
    "edu.bachelor.year": "2564 - ปัจจุบัน (2021 - ปัจจุบัน)",
    "edu.bachelor.gpax": "GPAX: 3.83 (เกียรตินิยมอันดับ 1)",
    "edu.bachelor.detail": "ศึกษาด้าน Web Technologies, Cloud Computing (Cloudflare/AWS), Database Systems, Network Architecture, Software Engineering และ Cyber Security โครงการนวัตกรรมระบบจัดการร้านค้า",
    "edu.vocational.degree": "ประกาศนียบัตรวิชาชีพ (ปวช.)",
    "edu.vocational.institution": "วิทยาลัยเทคโนโลยีสหะพาณิชย์บริหารธุรกิจ",
    "edu.vocational.year": "2561 - 2564",
    "edu.vocational.detail": "ปูพื้นฐานด้านระบบสารสนเทศ บัญชีคอมพิวเตอร์ และการบริหารจัดการธุรกิจ พัฒนาทักษะด้านฮาร์ดแวร์ ซอฟต์แวร์ และระบบเครือข่ายเบื้องต้น",
    "edu.secondary.degree": "มัธยมศึกษาตอนต้น",
    "edu.secondary.institution": "โรงเรียนสายน้ำผึ้ง ในพระอุปถัมภ์ฯ",
    "edu.secondary.year": "2558 - 2561",
    "edu.secondary.detail": "สำเร็จการศึกษาระดับมัธยมศึกษาตอนต้นด้วยผลการเรียนดีเด่น เน้นวิชาวิทยาศาสตร์และคณิตศาสตร์",

    // Skills
    "skills.title": "ทักษะความสามารถ",
    "skills.subtitle": "ความเชี่ยวชาญด้านเครื่องมือและเทคโนโลยีการพัฒนาเว็บระดับมืออาชีพ",
    "skills.cat.programming": "Programming Languages",
    "skills.cat.frontend": "Frontend Development",
    "skills.cat.backend": "Backend & Database",
    "skills.cat.tools": "Tools & Platforms",

    // Work Experience
    "exp.title": "ประสบการณ์การทำงาน",
    "exp.subtitle": "ประวัติงานบริการและงาน Part-time ที่หล่อหลอมทักษะการทำงานจริงและความรับผิดชอบสูง",
    "exp.role.parttime": "พนักงาน Part-time",
    "exp.santafe.company": "ร้านอาหาร Santa Fe' Steak",
    "exp.santafe.period": "พนักงานบริการและจัดการหน้าร้าน (Cashier & Service)",
    "exp.santafe.desc": "ดูแลระบบรับออเดอร์และการจัดการหน้าร้านผ่านระบบ POS, บริหารคิวลูกค้าในชั่วโมงเร่งด่วน, ประสานงานอย่างมีประสิทธิภาพระหว่างทีมบริการและฝ่ายครัว สร้างความพึงพอใจสูงสุดแก่ลูกค้า",
    "exp.seven.company": "ร้านสะดวกซื้อ 7-Eleven",
    "exp.seven.period": "พนักงานบริการลูกค้าและจัดการสินค้า (Customer Service & Inventory)",
    "exp.seven.desc": "ควบคุมและตรวจนับสต็อกสินค้าด้วยระบบ Handheld Scanner, บริหารการจัดวางสินค้าตามมาตรฐาน FIFO, บริการแคชเชียร์และระบบการชำระเงินดิจิทัล จัดการปัญหาเฉพาะหน้าด้วยความรวดเร็วและรอบคอบ",
    "exp.chester.company": "ร้านอาหาร Chester's Grill",
    "exp.chester.period": "พนักงานบริการและปฏิบัติการ (Operations & Food Service)",
    "exp.chester.desc": "ปฏิบัติงานในสภาวะความกดดันสูงได้อย่างแม่นยำ, ดูแลมาตรฐานความสะอาดและความปลอดภัยของอาหาร, ร่วมมือกับทีมงานเพื่อบรรลุเป้าหมายยอดขายและการบริการที่ยอดเยี่ยมในทุกกะการทำงาน",
    "exp.softskills.title": "ทักษะสำคัญที่ได้รับจากงาน Part-time:",
    "exp.softskills.1": "การควบคุมระบบ POS & Digital Cashier",
    "exp.softskills.2": "การแก้ปัญหาเฉพาะหน้าและการเจรจาสื่อสาร",
    "exp.softskills.3": "ความรับผิดชอบและความตรงต่อเวลาสูง",
    "exp.softskills.4": "การทำงานร่วมกันเป็นทีมในสถานการณ์กดดัน",

    // Projects
    "proj.title": "ผลงานของฉัน",
    "proj.subtitle": "ระบบเว็บแอปพลิเคชันและโครงการนวัตกรรมเทคโนโลยีสารสนเทศ",
    "proj.filter.all": "ทั้งหมด",
    "proj.filter.fullstack": "Full-Stack",
    "proj.filter.frontend": "Frontend",
    "proj.filter.backend": "Backend",
    "proj.btn.add": "➕ เพิ่มผลงานใหม่",
    "proj.btn.edit": "✏️ แก้ไข",
    "proj.btn.delete": "🗑️ ลบ",
    "proj.btn.change_img": "📷 ใส่/เปลี่ยนรูปภาพผลงาน",
    "proj.btn.view_code": "ซอร์สโค้ด (GitHub)",
    "proj.btn.live_demo": "ทดลองใช้งาน (Live Demo)",

    // Certifications
    "cert.title": "การฝึกอบรม & ใบรับรอง",
    "cert.subtitle": "ประกาศนียบัตรรับรองทักษะด้านเทคโนโลยี คลาวด์ และการพัฒนาซอฟต์แวร์",
    "cert.btn.add": "➕ เพิ่มใบรับรองใหม่",
    "cert.btn.edit": "✏️ แก้ไข",
    "cert.btn.delete": "🗑️ ลบ",
    "cert.btn.view_pdf": "📄 เปิดดู PDF",
    "cert.btn.attach_pdf": "📎 แนบไฟล์ PDF",
    "cert.no_pdf": "ยังไม่มีไฟล์ PDF แนบ",

    // Modals
    "modal.project.add_title": "เพิ่มผลงานใหม่",
    "modal.project.edit_title": "แก้ไขข้อมูลผลงาน",
    "modal.cert.add_title": "เพิ่มใบรับรองใหม่",
    "modal.cert.edit_title": "แก้ไขข้อมูลใบรับรอง",
    "modal.pdf.title": "เอกสารใบรับรอง (PDF Viewer)",
    "modal.btn.save": "บันทึกข้อมูล",
    "modal.btn.cancel": "ยกเลิก",
    "modal.btn.close": "ปิด",

    // Form Fields
    "form.proj.title_th": "ชื่อผลงาน (ภาษาไทย)",
    "form.proj.title_en": "ชื่อผลงาน (English)",
    "form.proj.category": "หมวดหมู่ผลงาน",
    "form.proj.desc_th": "รายละเอียดผลงาน (ภาษาไทย)",
    "form.proj.desc_en": "รายละเอียดผลงาน (English)",
    "form.proj.tags": "เทคโนโลยีที่ใช้ (คั่นด้วยเครื่องหมายจุลภาค ,)",
    "form.proj.github": "ลิงก์ GitHub Repository",
    "form.proj.demo": "ลิงก์ Live Demo",
    "form.proj.image": "รูปภาพผลงาน (เลือกไฟล์)",

    "form.cert.title_th": "ชื่อใบรับรอง (ภาษาไทย)",
    "form.cert.title_en": "ชื่อใบรับรอง (English)",
    "form.cert.issuer_th": "สถาบันผู้ออกใบรับรอง (ภาษาไทย)",
    "form.cert.issuer_en": "สถาบันผู้ออกใบรับรอง (English)",
    "form.cert.date": "วันที่ได้รับ (YYYY-MM)",
    "form.cert.cred_id": "รหัสใบรับรอง (Credential ID)",
    "form.cert.file": "แนบไฟล์เอกสาร PDF",

    // Delete confirmation
    "confirm.delete.title": "ยืนยันการลบ",
    "confirm.delete.msg": "คุณแน่ใจหรือไม่ว่าต้องการลบรายการนี้? การดำเนินการนี้ไม่สามารถย้อนกลับได้",
    "confirm.delete.btn": "ยืนยันการลบ",

    // Toast messages
    "toast.profile_img_updated": "อัปเดตรูปภาพโปรไฟล์เรียบร้อยแล้ว!",
    "toast.profile_img_reset": "คืนค่ารูปโปรไฟล์เริ่มต้นแล้ว",
    "toast.project_saved": "บันทึกข้อมูลผลงานสำเร็จ!",
    "toast.project_deleted": "ลบผลงานเรียบร้อยแล้ว",
    "toast.cert_saved": "บันทึกข้อมูลใบรับรองสำเร็จ!",
    "toast.cert_deleted": "ลบใบรับรองเรียบร้อยแล้ว",
    "toast.pdf_attached": "แนบไฟล์เอกสาร PDF สำเร็จแล้ว!",
    "toast.pdf_invalid": "กรุณาเลือกไฟล์รูปแบบ PDF เท่านั้น",
    "toast.copied": "คัดลอกข้อมูลลงคลิปบอร์ดแล้ว!",

    // Footer
    "footer.rights": "สงวนลิขสิทธิ์ พอร์ตโฟลิโอนักศึกษา ICT มหาวิทยาลัยศรีปทุม",
    "footer.badge": "Cloudflare Ready // D1 + R2 Storage"
  },
  en: {
    // Navigation
    "nav.brand": "JIRAPA // ICT",
    "nav.about": "About",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.certifications": "Certifications",
    "nav.contact": "Contact",

    // Hero / Personal Details
    "hero.status": "Available for Internships & Junior Web Developer Roles",
    "hero.greeting": "Hello, I am",
    "hero.name": "Jirapa Ruenranu",
    "hero.nickname": "Nickname: Oum",
    "hero.tagline": "ICT Student & Aspiring Full-Stack Web Developer",
    "hero.bio": "ICT student at Sripatum University with a 3.83 GPAX. Dedicated to building modern, secure, and high-performance web applications. Proficient in Full-Stack technologies (Tailwind CSS, JavaScript/TypeScript, Node.js, Cloudflare D1/SQLite) with proven adaptability, customer communication, and teamwork skills developed from hands-on work experiences.",
    "hero.btn.change_photo": "📷 Change Profile Photo",
    "hero.btn.reset_photo": "↺ Reset Photo",
    "hero.btn.contact": "Get in Touch",
    "hero.btn.projects": "Explore Projects",
    "hero.btn.download_cv": "Download Resume (CV)",
    "hero.stat.gpax": "3.83",
    "hero.stat.gpax_label": "Bachelor GPAX (First-Class Honors)",
    "hero.stat.status_label": "Sripatum University",

    // Contact Quick Badges
    "contact.phone": "Phone Number",
    "contact.line": "LINE ID",
    "contact.email": "Gmail Address",

    // Education
    "edu.title": "Education History",
    "edu.subtitle": "Academic milestones in Information & Communication Technology",
    "edu.bachelor.degree": "Bachelor of Science (Information & Communication Technology - ICT)",
    "edu.bachelor.institution": "Sripatum University (SPU)",
    "edu.bachelor.year": "2021 - Present",
    "edu.bachelor.gpax": "GPAX: 3.83 (First-Class Honors)",
    "edu.bachelor.detail": "Specialized in Modern Web Technologies, Cloud Computing (Cloudflare/AWS), Database Systems, Network Architecture, Software Engineering, and Cyber Security. Capstone project on digital store management systems.",
    "edu.vocational.degree": "Vocational Certificate (Business Computer)",
    "edu.vocational.institution": "Sahapanich Technological College of Business Administration",
    "edu.vocational.year": "2018 - 2021",
    "edu.vocational.detail": "Fundamentals of Information Systems, Computerized Accounting, and Business Operations. Practical training in hardware, software, and local network diagnostics.",
    "edu.secondary.degree": "Lower Secondary Education",
    "edu.secondary.institution": "Sainampeung School Under the Patronage of HRH Princess Galyani Vadhana",
    "edu.secondary.year": "2015 - 2018",
    "edu.secondary.detail": "Completed lower secondary school with academic distinction in Science and Mathematics.",

    // Skills
    "skills.title": "Skills & Proficiencies",
    "skills.subtitle": "Core technical competencies and tools for modern web and software engineering",
    "skills.cat.programming": "Programming Languages",
    "skills.cat.frontend": "Frontend Development",
    "skills.cat.backend": "Backend & Database",
    "skills.cat.tools": "Tools & Platforms",

    // Work Experience
    "exp.title": "Work Experience",
    "exp.subtitle": "Professional customer service and operational part-time roles building real-world grit and responsibility",
    "exp.role.parttime": "Part-Time Associate",
    "exp.santafe.company": "Santa Fe' Steak Restaurant",
    "exp.santafe.period": "Cashier & Front-of-House Service Management",
    "exp.santafe.desc": "Operated POS billing systems, coordinated front-of-house table turns during peak dinner rushes, and maintained high customer satisfaction through agile team communication.",
    "exp.seven.company": "7-Eleven Convenience Store",
    "exp.seven.period": "Customer Service & Inventory Control",
    "exp.seven.desc": "Managed inventory restocking and audit cycles using handheld scanner terminals, maintained strict FIFO protocols, performed cashier register reconciliation, and resolved customer inquiries promptly.",
    "exp.chester.company": "Chester's Grill Restaurant",
    "exp.chester.period": "Service Operations & Fast-Casual Staff",
    "exp.chester.desc": "Maintained high speed-of-service under high-volume pressure, upheld strict food safety and hygiene guidelines, and collaborated proactively across kitchen and counter stations.",
    "exp.softskills.title": "Key Transferable Skills Gained:",
    "exp.softskills.1": "POS & Digital Cashier System Mastery",
    "exp.softskills.2": "Active Problem Solving & Customer Communications",
    "exp.softskills.3": "High Accountability & Punctuality",
    "exp.softskills.4": "Resilient Team Collaboration Under Pressure",

    // Projects
    "proj.title": "My Projects",
    "proj.subtitle": "Full-stack web applications, frontend portals, and cloud solutions",
    "proj.filter.all": "All",
    "proj.filter.fullstack": "Full-Stack",
    "proj.filter.frontend": "Frontend",
    "proj.filter.backend": "Backend",
    "proj.btn.add": "➕ Add New Project",
    "proj.btn.edit": "✏️ Edit",
    "proj.btn.delete": "🗑️ Delete",
    "proj.btn.change_img": "📷 Change Cover Image",
    "proj.btn.view_code": "Source Code (GitHub)",
    "proj.btn.live_demo": "Live Demo",

    // Certifications
    "cert.title": "Training & Certifications",
    "cert.subtitle": "Accredited certifications in Cloud Computing, Networking, and Software Engineering",
    "cert.btn.add": "➕ Add New Certificate",
    "cert.btn.edit": "✏️ Edit",
    "cert.btn.delete": "🗑️ Delete",
    "cert.btn.view_pdf": "📄 View PDF",
    "cert.btn.attach_pdf": "📎 Attach PDF",
    "cert.no_pdf": "No PDF attached",

    // Modals
    "modal.project.add_title": "Add New Project",
    "modal.project.edit_title": "Edit Project Details",
    "modal.cert.add_title": "Add New Certificate",
    "modal.cert.edit_title": "Edit Certificate",
    "modal.pdf.title": "Certificate Document (PDF Viewer)",
    "modal.btn.save": "Save Changes",
    "modal.btn.cancel": "Cancel",
    "modal.btn.close": "Close",

    // Form Fields
    "form.proj.title_th": "Project Title (Thai)",
    "form.proj.title_en": "Project Title (English)",
    "form.proj.category": "Category",
    "form.proj.desc_th": "Description (Thai)",
    "form.proj.desc_en": "Description (English)",
    "form.proj.tags": "Tech Stack (Comma-separated)",
    "form.proj.github": "GitHub Repository URL",
    "form.proj.demo": "Live Demo URL",
    "form.proj.image": "Project Cover Image (Select file)",

    "form.cert.title_th": "Certificate Name (Thai)",
    "form.cert.title_en": "Certificate Name (English)",
    "form.cert.issuer_th": "Issuer (Thai)",
    "form.cert.issuer_en": "Issuer (English)",
    "form.cert.date": "Date Issued (YYYY-MM)",
    "form.cert.cred_id": "Credential ID",
    "form.cert.file": "Attach PDF File",

    // Delete confirmation
    "confirm.delete.title": "Confirm Deletion",
    "confirm.delete.msg": "Are you sure you want to delete this item? This action cannot be undone.",
    "confirm.delete.btn": "Confirm Delete",

    // Toast messages
    "toast.profile_img_updated": "Profile photo updated successfully!",
    "toast.profile_img_reset": "Profile photo reset to default",
    "toast.project_saved": "Project saved successfully!",
    "toast.project_deleted": "Project deleted successfully",
    "toast.cert_saved": "Certificate saved successfully!",
    "toast.cert_deleted": "Certificate deleted successfully",
    "toast.pdf_attached": "PDF document attached successfully!",
    "toast.pdf_invalid": "Please select a valid PDF file only",
    "toast.copied": "Copied to clipboard!",

    // Footer
    "footer.rights": "All rights reserved. Jirapa Ruenranu - ICT Sripatum University",
    "footer.badge": "Cloudflare Ready // D1 + R2 Storage"
  }
};

class I18nService {
  constructor() {
    this.currentLang = localStorage.getItem('jirapa_lang') || 'th';
  }

  getLang() {
    return this.currentLang;
  }

  t(key) {
    const dict = translations[this.currentLang] || translations['th'];
    return dict[key] || key;
  }

  setLang(lang) {
    if (lang !== 'th' && lang !== 'en') return;
    this.currentLang = lang;
    localStorage.setItem('jirapa_lang', lang);
    this.applyTranslations();

    // Notify listeners
    window.dispatchEvent(new CustomEvent('langChanged', { detail: lang }));
  }

  toggleLang() {
    const nextLang = this.currentLang === 'th' ? 'en' : 'th';
    this.setLang(nextLang);
  }

  applyTranslations() {
    document.documentElement.lang = this.currentLang;
    
    // Update elements with data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      const text = this.t(key);
      if (text) {
        el.textContent = text;
      }
    });

    // Update placeholders with data-i18n-placeholder
    const inputs = document.querySelectorAll('[data-i18n-placeholder]');
    inputs.forEach(input => {
      const key = input.getAttribute('data-i18n-placeholder');
      const text = this.t(key);
      if (text) {
        input.placeholder = text;
      }
    });

    // Update button states
    const btnTh = document.getElementById('btn-lang-th');
    const btnEn = document.getElementById('btn-lang-en');
    if (btnTh && btnEn) {
      if (this.currentLang === 'th') {
        btnTh.classList.add('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-400');
        btnTh.classList.remove('text-slate-400', 'border-transparent');
        btnEn.classList.remove('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-400');
        btnEn.classList.add('text-slate-400', 'border-transparent');
      } else {
        btnEn.classList.add('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-400');
        btnEn.classList.remove('text-slate-400', 'border-transparent');
        btnTh.classList.remove('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-400');
        btnTh.classList.add('text-slate-400', 'border-transparent');
      }
    }
  }
}

window.I18n = new I18nService();