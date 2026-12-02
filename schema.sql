-- ========================================================
-- CLOUDFLARE D1 DATABASE SCHEMA
-- Project: Jirapa Ruenranu Portfolio (jirapa.pWeb)
-- ========================================================

DROP TABLE IF EXISTS profiles;
CREATE TABLE profiles (
    id TEXT PRIMARY KEY,
    name_th TEXT NOT NULL,
    name_en TEXT NOT NULL,
    nickname_th TEXT,
    nickname_en TEXT,
    title_th TEXT NOT NULL,
    title_en TEXT NOT NULL,
    university_th TEXT NOT NULL,
    university_en TEXT NOT NULL,
    faculty_th TEXT NOT NULL,
    faculty_en TEXT NOT NULL,
    gpax TEXT NOT NULL,
    phone TEXT,
    line TEXT,
    email TEXT,
    bio_th TEXT,
    bio_en TEXT,
    avatar_url TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DROP TABLE IF EXISTS education;
CREATE TABLE education (
    id TEXT PRIMARY KEY,
    order_num INTEGER DEFAULT 0,
    degree_th TEXT NOT NULL,
    degree_en TEXT NOT NULL,
    institution_th TEXT NOT NULL,
    institution_en TEXT NOT NULL,
    period TEXT NOT NULL,
    gpax TEXT,
    details_th TEXT,
    details_en TEXT
);

DROP TABLE IF EXISTS skills;
CREATE TABLE skills (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL, -- Programming, Frontend, Backend, Tools
    name TEXT NOT NULL,
    proficiency INTEGER DEFAULT 80
);

DROP TABLE IF EXISTS experiences;
CREATE TABLE experiences (
    id TEXT PRIMARY KEY,
    order_num INTEGER DEFAULT 0,
    company_th TEXT NOT NULL,
    company_en TEXT NOT NULL,
    role_th TEXT NOT NULL,
    role_en TEXT NOT NULL,
    period TEXT,
    type TEXT DEFAULT 'Part-time',
    desc_th TEXT,
    desc_en TEXT
);

DROP TABLE IF EXISTS projects;
CREATE TABLE projects (
    id TEXT PRIMARY KEY,
    title_th TEXT NOT NULL,
    title_en TEXT NOT NULL,
    category TEXT NOT NULL, -- Full-Stack, Frontend, Backend
    desc_th TEXT,
    desc_en TEXT,
    tags TEXT, -- JSON array or comma-separated
    github_url TEXT,
    demo_url TEXT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DROP TABLE IF EXISTS certificates;
CREATE TABLE certificates (
    id TEXT PRIMARY KEY,
    title_th TEXT NOT NULL,
    title_en TEXT NOT NULL,
    issuer_th TEXT NOT NULL,
    issuer_en TEXT NOT NULL,
    issue_date TEXT,
    credential_id TEXT,
    pdf_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ========================================================
-- SEED DATA (ข้อมูลจริงของ จิราภา รื่นเรณู)
-- ========================================================

INSERT INTO profiles (id, name_th, name_en, nickname_th, nickname_en, title_th, title_en, university_th, university_en, faculty_th, faculty_en, gpax, phone, line, email, bio_th, bio_en)
VALUES (
    'prof-1',
    'จิราภา รื่นเรณู',
    'Jirapa Ruenranu',
    'อุ้ม',
    'Oum',
    'นักศึกษาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) & นักพัฒนาเว็บ Full-Stack',
    'ICT Student & Aspiring Full-Stack Web Developer',
    'มหาวิทยาลัยศรีปทุม',
    'Sripatum University',
    'คณะเทคโนโลยีสารสนเทศ สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)',
    'Faculty of Information Technology (ICT Major)',
    '3.83',
    '081-128-7468',
    'jrp2804',
    'jiraparunrenu@gmail.com',
    'นักศึกษา ICT มหาวิทยาลัยศรีปทุม เกรดเฉลี่ยสะสม 3.83 มีความมุ่งมั่นพัฒนาเว็บแอปพลิเคชันที่ทันสมัย ปลอดภัย และมีประสิทธิภาพสูง มีทักษะด้าน Full-Stack (Tailwind CSS, JavaScript/TypeScript, Node.js, Cloudflare D1/SQLite) พร้อมทักษะการทำงานเป็นทีม การแก้ปัญหาเฉพาะหน้า และการสื่อสารอย่างมืออาชีพที่ได้รับจากการทำงานจริง',
    'ICT student at Sripatum University with a 3.83 GPAX. Dedicated to building modern, secure, and high-performance web applications. Proficient in Full-Stack technologies with proven adaptability and customer communication skills.'
);

INSERT INTO education (id, order_num, degree_th, degree_en, institution_th, institution_en, period, gpax, details_th, details_en)
VALUES 
(
    'edu-1', 1,
    'ระดับปริญญาตรี (วท.บ. เทคโนโลยีสารสนเทศและการสื่อสาร)',
    'Bachelor of Science (Information & Communication Technology)',
    'มหาวิทยาลัยศรีปทุม (Sripatum University)',
    'Sripatum University',
    '2564 - ปัจจุบัน (2021 - Present)',
    '3.83',
    'ศึกษาด้าน Web Technologies, Cloud Computing (Cloudflare/AWS), Database Systems, Network Architecture, Software Engineering และ Cyber Security โครงการนวัตกรรมระบบจัดการร้านค้า',
    'Specialized in Modern Web Technologies, Cloud Computing, Database Systems, Network Architecture, Software Engineering, and Cyber Security.'
),
(
    'edu-2', 2,
    'ประกาศนียบัตรวิชาชีพ (ปวช.)',
    'Vocational Certificate (Business Computer)',
    'วิทยาลัยเทคโนโลยีสหะพาณิชย์บริหารธุรกิจ',
    'Sahapanich Technological College of Business Administration',
    '2561 - 2564',
    '3.75',
    'ปูพื้นฐานด้านระบบสารสนเทศ บัญชีคอมพิวเตอร์ และการบริหารจัดการธุรกิจ พัฒนาทักษะด้านฮาร์ดแวร์ ซอฟต์แวร์ และระบบเครือข่ายเบื้องต้น',
    'Fundamentals of Information Systems, Computerized Accounting, and Business Operations.'
),
(
    'edu-3', 3,
    'มัธยมศึกษาตอนต้น',
    'Lower Secondary Education',
    'โรงเรียนสายน้ำผึ้ง ในพระอุปถัมภ์ฯ',
    'Sainampeung School Under the Patronage of HRH Princess Galyani Vadhana',
    '2558 - 2561',
    '3.70',
    'สำเร็จการศึกษาระดับมัธยมศึกษาตอนต้นด้วยผลการเรียนดีเด่น เน้นวิชาวิทยาศาสตร์และคณิตศาสตร์',
    'Completed lower secondary school with academic distinction in Science and Mathematics.'
);

INSERT INTO experiences (id, order_num, company_th, company_en, role_th, role_en, period, type, desc_th, desc_en)
VALUES
(
    'exp-1', 1,
    'ร้านอาหาร Santa Fe Steak',
    'Santa Fe Steak Restaurant',
    'พนักงานบริการและจัดการหน้าร้าน (Cashier & Service)',
    'Cashier & Front-of-House Service Management',
    'Part-Time',
    'Part-Time',
    'ดูแลระบบรับออเดอร์และการจัดการหน้าร้านผ่านระบบ POS, บริหารคิวลูกค้าในชั่วโมงเร่งด่วน, ประสานงานอย่างมีประสิทธิภาพระหว่างทีมบริการและฝ่ายครัว',
    'Operated POS billing systems, coordinated front-of-house table turns during peak hours, and maintained high customer satisfaction.'
),
(
    'exp-2', 2,
    'ร้านสะดวกซื้อ 7-Eleven',
    '7-Eleven Convenience Store',
    'พนักงานบริการลูกค้าและจัดการสินค้า',
    'Customer Service & Inventory Control',
    'Part-Time',
    'Part-Time',
    'ควบคุมและตรวจนับสต็อกสินค้าด้วยระบบ Handheld Scanner, บริหารการจัดวางสินค้าตามมาตรฐาน FIFO, บริการแคชเชียร์และระบบการชำระเงินดิจิทัล',
    'Managed inventory restocking using handheld terminals, maintained FIFO standards, and executed digital point-of-sale reconciliations.'
),
(
    'exp-3', 3,
    'ร้านอาหาร Chesters Grill',
    'Chesters Grill Restaurant',
    'พนักงานบริการและปฏิบัติการ',
    'Operations & Food Service',
    'Part-Time',
    'Part-Time',
    'ปฏิบัติงานในสภาวะความกดดันสูงได้อย่างแม่นยำ, ดูแลมาตรฐานความสะอาดและความปลอดภัยของอาหาร, ร่วมมือกับทีมงานเพื่อบรรลุเป้าหมายยอดขาย',
    'Maintained speed of service under volume pressure, upheld food safety hygiene, and cooperated actively with station members.'
);

INSERT INTO projects (id, title_th, title_en, category, desc_th, desc_en, tags, github_url, demo_url, image_url)
VALUES
(
    'proj-1',
    'SPU Smart Canteen & POS System',
    'SPU Smart Canteen & POS System',
    'Full-Stack',
    'ระบบสั่งอาหารออนไลน์และจัดการร้านอาหารสำหรับโรงอาหารมหาวิทยาลัยศรีปทุม รองรับระบบตะกร้าสินค้า สแกน QR PromptPay และแดชบอร์ดคำนวณยอดขายแบบ Real-time',
    'Online food ordering and cafeteria management system for SPU. Features dynamic cart, instant QR PromptPay payment, and real-time sales reporting dashboard.',
    '["Tailwind CSS", "Node.js", "Express", "Cloudflare D1", "QR Payment"]',
    'https://github.com/jirapa-r/spu-smart-canteen',
    'https://spu-smart-canteen.pages.dev',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
),
(
    'proj-2',
    'ICT Learning Hub & Interactive Portal',
    'ICT Learning Hub & Interactive Portal',
    'Frontend',
    'เว็บพอร์ทัลรวบรวมสื่อการเรียนการสอน ตารางเรียน และสรุปเนื้อหาวิชาสำหรับนักศึกษาเทคโนโลยีสารสนเทศ ออกแบบด้วยสไตล์ Cyber Dark และ Glassmorphism รองรับสองภาษา',
    'Interactive educational resource hub and schedule portal for ICT students. Designed with Cyber Dark aesthetic, glassmorphism, and bilingual toggle.',
    '["HTML5", "Tailwind CSS", "Vanilla JS", "Glassmorphism", "i18n"]',
    'https://github.com/jirapa-r/ict-learning-portal',
    'https://ict-learning.pages.dev',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80'
),
(
    'proj-3',
    'Cloudflare D1 Inventory RESTful API',
    'Cloudflare D1 Inventory RESTful API',
    'Backend',
    'RESTful API Serverless ประสิทธิภาพสูงสำหรับการจัดการสต็อกสินค้าและยอดขาย ใช้งาน Cloudflare Workers ทำงานร่วมกับ SQLite-based Cloudflare D1 Database และระบบ JWT Auth',
    'High-performance Serverless RESTful API service for inventory and sales tracking. Powered by Cloudflare Workers, Cloudflare D1 SQLite database, and JWT authentication.',
    '["Cloudflare Workers", "D1 Database", "SQLite", "REST API", "JWT"]',
    'https://github.com/jirapa-r/cf-d1-inventory-api',
    'https://cf-d1-api.workers.dev',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
);