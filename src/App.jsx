import { useState } from "react";
import "./index.css";

const content = {
  en: {
    nav: ["Home", "About", "Work", "Contact"],
    lang: "AR",
    script: "Hi, I'm",
    name: ["Layan", "Alsubaie"],
    title: "Software Developer & UI/UX Designer",
    hero: "A Computer Information Systems graduate passionate about crafting intuitive and engaging digital experiences. I blend design thinking with front end development to build interfaces that are both functional and visually compelling.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Flutter", "Figma"],
    aboutTitle: "About Me",
    about: [
      "Hey there! I'm Layan, a Software Developer and UI/UX Designer passionate about bridging the gap between sophisticated design and robust clean code implementation.",
      "I have experience building web applications using React, Laravel, SQL Server, HTML, CSS, and JavaScript, and I am currently expanding my skills in Flutter mobile development.",
      "I enjoy solving complex user problems, creating high fidelity interfaces in Figma, and turning ideas into functional digital products.",
    ],
    stats: [
      ["1+", "Years of Experience"],
      ["5+", "Projects Completed"],
      ["3+", "Technologies Used"],
    ],
    projectsTitle: "Projects",
    more: "More projects\ncoming soon ✨",
    experienceTitle: "Training & Experience",
    linksTitle: "Professional Links",
    menuTitle: "Quick Menu",
    contactTitle: "Let's Connect",
    contactSub: "Open to opportunities, collaborations, and creative projects.",
  },
  ar: {
    nav: ["الرئيسية", "من أنا", "أعمالي", "تواصل"],
    lang: "EN",
    script: "ياهلا والله، أنا",
    name: ["ليان", "السبيعي"],
    title: "مطورة برمجيات ومصممة واجهات وتجربة مستخدم",
    hero: "خريجة نظم معلومات الحاسب، شغوفة ببناء تجارب رقمية سلسة وجذابة. أجمع بين التفكير التصميمي وتطوير الواجهات لبناء منتجات عملية وجميلة.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Flutter", "Figma"],
    aboutTitle: "من أنا",
    about: [
      "أنا ليان، مطورة برمجيات ومصممة واجهات وتجربة مستخدم، أؤمن بدمج التصميم المتقن مع الكود النظيف لبناء حلول رقمية فعالة.",
      "لدي خبرة في بناء تطبيقات الويب باستخدام React و Laravel و SQL Server و HTML و CSS و JavaScript، وأعمل حاليًا على تطوير مهاراتي في Flutter.",
      "أحب حل مشكلات المستخدمين، وتصميم واجهات عالية الجودة في Figma، وتحويل الأفكار إلى منتجات رقمية قابلة للاستخدام.",
    ],
    stats: [
      ["1+", "سنة خبرة"],
      ["5+", "مشاريع مكتملة"],
      ["3+", "تقنيات مستخدمة"],
    ],
    projectsTitle: "المشاريع",
    more: "مشاريع أكثر\nقريبًا ✨",
    experienceTitle: "التدريب والخبرات",
    linksTitle: "روابط مهنية",
    menuTitle: "روابط سريعة",
    contactTitle: "تواصلي معي",
    contactSub: "متاحة للفرص والتعاون والمشاريع الإبداعية.",
  },
};

const projects = [
  {
    title: "Bu'rra Application",
    desc: "Infant choking detection system using Flutter, Machine Learning, and webcam integration.",
    descAr: "نظام لاكتشاف اختناق الأطفال باستخدام Flutter والذكاء الاصطناعي وربط الكاميرا.",
    tag: "Flutter",
    tag2: "Figma",
    image: "/images/burra.png",
    date: "Jan 2025 - Apr 2025",
    link: "https://www.behance.net/gallery/238881379/Burra-Baby-Choking-Detection-App",
  },
  {
    title: "IMS System",
    desc: "Internal interview management system built using React, Laravel, and SQL Server.",
    descAr: "نظام داخلي لإدارة المقابلات تم بناؤه باستخدام React و Laravel و SQL Server.",
    tag: "React",
    tag2: "Laravel",
    image: "/images/ims.png",
    date: "Sep 2025 - Dec 2025",
    link: "https://github.com/layanalsubie/ims-frontend",
  },
  {
    title: "Glamoura",
    desc: "AI beauty and skincare app built with Flutter and designed in Figma.",
    descAr: "تطبيق تجميل وعناية بالبشرة مدعوم بالذكاء الاصطناعي، تم بناؤه باستخدام Flutter وتصميمه في Figma.",
    tag: "Flutter",
    tag2: "Figma",
    image: "/images/glamoura.png",
    date: "May 2026",
    link: "https://www.linkedin.com/posts/layanalsubaie_%D9%85%D8%B3%D9%83-%D8%A7%D9%84%D8%AE%D8%AA%D8%A7%D9%85-%D9%88%D9%84%D9%84%D9%87-%D8%A7%D9%84%D8%AD%D9%85%D8%AF-%D8%A8%D8%A7%D9%84%D8%A3%D9%85%D8%B3-%D8%A7%D9%86%D8%AA%D9%87%D8%AA-ugcPost-7463582925138296832-7I5o/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADu67UcBuV8n1eJwbJCUUtd7JgMQ3_2jyI8",
  },
  {
    title: "VocaDo",
    desc: "Voice based task management app built with Flutter and designed in Figma.",
    descAr: "تطبيق لإدارة المهام بالصوت، تم بناؤه باستخدام Flutter وتصميمه في Figma.",
    tag: "Flutter",
    tag2: "Figma",
    image: "/images/vocado.png",
    date: "Apr 2026",
    link: "https://github.com/layanalsubie/VocaDo-App",
  },
  {
    title: "UpHabit",
    desc: "Habit tracking mobile app focused on daily goals and progress.",
    descAr: "تطبيق لتتبع العادات اليومية يركز على الأهداف والتقدم.",
    tag: "Flutter",
    tag2: "Figma",
    image: "/images/uphabit.png",
    date: "Mar 2026",
    link: "https://github.com/layanalsubie/UpHabit",
  },
  {
    title: "Flora",
    desc: "Plant discovery and care guide app with a clean mobile UI.",
    descAr: "تطبيق لاكتشاف النباتات ومعرفة طريقة العناية بها بواجهة بسيطة وجذابة.",
    tag: "Flutter",
    tag2: "Figma",
    image: "/images/flora.png",
    date: "Feb 2026",
    link: "https://github.com/layanalsubie/FloraApp",
  },
  {
    title: "Tilly's",
    desc: "Bakery ordering app concept designed with a soft and friendly UI.",
    descAr: "تصميم تطبيق لطلب منتجات المخبوزات بواجهة ناعمة ومريحة.",
    tag: "Figma",
    tag2: "",
    image: "/images/tillys.png",
    date: "Oct 2025",
    link: "https://www.behance.net/gallery/239426109/Tillys-Bakery-App-Website",
  },
  {
    title: "Flowy",
    desc: "Productivity app concept focused on projects, reminders, and clean task management.",
    descAr: "تصميم تطبيق إنتاجية يركز على المشاريع والتذكيرات وتنظيم المهام.",
    tag: "Figma",
    tag2: "",
    image: "/images/flowy.png",
    date: "Nov 2025",
    link: "https://www.behance.net/gallery/238862991/Flowy-Task-Project-Management-App",
  },
];

const experiences = [
  {
    icon: "📱",
    title: "Flutter Bootcamp",
    titleAr: "معسكر Flutter",
    place: "Tuwaiq Academy",
    placeAr: "أكاديمية طويق",
    desc: "Currently developing mobile applications using Flutter and Dart.",
    descAr: "أعمل حاليًا على تطوير تطبيقات الجوال باستخدام Flutter و Dart.",
    date: "Jan 2026 - Present",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    titleAr: "تصميم واجهات وتجربة المستخدم",
    place: "Freelancer",
    placeAr: "عمل حر",
    desc: "Designed high fidelity wireframes in Figma to enhance user flow and internal recruitment efficiency.",
    descAr: "صممت واجهات عالية الجودة في Figma لتحسين تدفق المستخدم وكفاءة تجربة الاستخدام.",
    date: "Oct 2025 - Present",
  },
  {
    icon: "💻",
    title: "Software Developer GDP",
    titleAr: "مطورة برمجيات",
    place: "National Housing Company, NHC",
    placeAr: "الشركة الوطنية للإسكان",
    desc: "Built an interview management system using React, Laravel, and SQL Server.",
    descAr: "طورت نظام إدارة مقابلات باستخدام React و Laravel و SQL Server.",
    date: "Jul 2025 - Dec 2025",
  },
  {
    icon: "🌐",
    title: "IT Trainee",
    titleAr: "متدربة تقنية معلومات",
    place: "Best Comprehensive Solutions for Information Systems Technology",
    placeAr: "Best Comprehensive Solutions for Information Systems Technology",
    desc: "Developed and enhanced the company website and contributed to front end projects.",
    descAr: "طورت وحسنت موقع الشركة وساهمت في مشاريع الواجهات الأمامية.",
    date: "Jan 2025 - Jun 2025",
  },
];

export default function App() {
  const [lang, setLang] = useState("en");
  const isArabic = lang === "ar";
  const t = content[lang];

  return (
    <main className={`page ${isArabic ? "rtl" : ""}`} dir={isArabic ? "rtl" : "ltr"}>
      <nav className="navbar">
        <h2 className="logo"></h2>
        <div className="navLinks">
          <a href="#home">{t.nav[0]}</a>
          <a href="#about">{t.nav[1]}</a>
          <a href="#projects">{t.nav[2]}</a>
          <a href="#experience">{t.nav[3]}</a>
        </div>
        <button className="langBtn" onClick={() => setLang(isArabic ? "en" : "ar")}>
          {t.lang}
        </button>
      </nav>

      {/* ✅ Hero — geometric decoration بدل الشخصية */}
      <section id="home" className="hero">
        <div className="heroText">
          <p className="script">{t.script}</p>
          <h1>
            {t.name[0]}
            <br />
            {t.name[1]}
          </h1>
          <h3>{t.title}</h3>
          <p className="description">{t.hero}</p>
        </div>

        <div className="heroGeo">
          <svg viewBox="0 0 420 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="geoSvg">
            {/* Outer rotating ring */}
            <circle cx="210" cy="210" r="180" stroke="rgba(255,80,120,0.12)" strokeWidth="1" strokeDasharray="8 6" className="geoRing1" />
            {/* Middle ring */}
            <circle cx="210" cy="210" r="130" stroke="rgba(255,80,120,0.18)" strokeWidth="1" className="geoRing2" />
            {/* Inner ring */}
            <circle cx="210" cy="210" r="80" stroke="rgba(255,80,120,0.25)" strokeWidth="1.5" strokeDasharray="4 4" className="geoRing3" />

            {/* Center glow circle */}
            <circle cx="210" cy="210" r="40" fill="rgba(255,80,120,0.08)" />
            <circle cx="210" cy="210" r="20" fill="rgba(255,80,120,0.15)" />

            {/* Orbiting dot on middle ring */}
            <circle cx="210" cy="80" r="6" fill="#ff5078" className="geoDot1" />
            {/* Orbiting dot on outer ring */}
            <circle cx="390" cy="210" r="4" fill="rgba(255,80,120,0.7)" className="geoDot2" />

            {/* Skill floating cards */}
            {/* Top left */}
            <rect x="10" y="60" width="90" height="32" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <text x="55" y="81" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="monospace">Figma</text>

            {/* Top right */}
            <rect x="320" y="40" width="90" height="32" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,80,120,0.2)" strokeWidth="1" />
            <text x="365" y="61" textAnchor="middle" fill="rgba(255,80,120,0.9)" fontSize="12" fontFamily="monospace">Flutter</text>

            {/* Right */}
            <rect x="340" y="190" width="75" height="32" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <text x="377" y="211" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="monospace">React</text>

            {/* Bottom left */}
            <rect x="5" y="310" width="90" height="32" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,80,120,0.2)" strokeWidth="1" />
            <text x="50" y="331" textAnchor="middle" fill="rgba(255,80,120,0.9)" fontSize="12" fontFamily="monospace">Laravel</text>

            {/* Bottom right */}
            <rect x="315" y="330" width="90" height="32" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <text x="360" y="351" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="monospace">UI/UX</text>

            {/* Diagonal lines */}
            <line x1="210" y1="30" x2="210" y2="130" stroke="rgba(255,80,120,0.15)" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="30" y1="210" x2="130" y2="210" stroke="rgba(255,80,120,0.15)" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="290" y1="210" x2="390" y2="210" stroke="rgba(255,80,120,0.15)" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="210" y1="290" x2="210" y2="390" stroke="rgba(255,80,120,0.15)" strokeWidth="1" strokeDasharray="3 4" />

            {/* Corner diamonds */}
            <polygon points="210,168 218,178 210,188 202,178" fill="rgba(255,80,120,0.3)" />
          </svg>
        </div>
      </section>

      <section className="skills">
        {t.skills.map((skill, index) => (
          <>
            <span key={skill}>{skill}</span>
            {index !== t.skills.length - 1 && <b key={`${skill}-star`}>✦</b>}
          </>
        ))}
      </section>

      {/* ✅ About — بدون صورة، card أنيق بدلها */}
      <section id="about" className="about">
        <h2>{t.aboutTitle}</h2>

        <div className="aboutContent noImage">
          {/* Geometric SVG بدل الكارد */}
          <div className="aboutGeo">
            <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="aboutGeoSvg">
              <circle cx="160" cy="160" r="140" stroke="rgba(255,80,120,0.1)" strokeWidth="1" strokeDasharray="6 5" className="geoRing1" />
              <circle cx="160" cy="160" r="100" stroke="rgba(255,80,120,0.18)" strokeWidth="1" className="geoRing2" />
              <circle cx="160" cy="160" r="60" stroke="rgba(255,80,120,0.22)" strokeWidth="1" strokeDasharray="3 4" className="geoRing3" />
              <circle cx="160" cy="160" r="30" fill="rgba(255,80,120,0.07)" />
              <circle cx="160" cy="160" r="14" fill="rgba(255,80,120,0.14)" />
              <polygon points="160,148 169,160 160,172 151,160" fill="rgba(255,80,120,0.5)" />
              <circle cx="160" cy="60" r="5" fill="#ff5078" className="geoDot1" />
              <circle cx="300" cy="160" r="3.5" fill="rgba(255,80,120,0.65)" className="geoDot2" />
              <line x1="160" y1="20" x2="160" y2="100" stroke="rgba(255,80,120,0.15)" strokeWidth="1" strokeDasharray="3 4" />
              <line x1="160" y1="220" x2="160" y2="300" stroke="rgba(255,80,120,0.15)" strokeWidth="1" strokeDasharray="3 4" />
              <line x1="20" y1="160" x2="100" y2="160" stroke="rgba(255,80,120,0.15)" strokeWidth="1" strokeDasharray="3 4" />
              <line x1="220" y1="160" x2="300" y2="160" stroke="rgba(255,80,120,0.15)" strokeWidth="1" strokeDasharray="3 4" />
              <rect x="100" y="14" width="60" height="24" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,80,120,0.25)" strokeWidth="1" />
              <text x="130" y="31" textAnchor="middle" fill="rgba(255,80,120,0.9)" fontSize="10" fontFamily="monospace">Figma</text>
              <rect x="234" y="100" width="66" height="24" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <text x="267" y="117" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10" fontFamily="monospace">Flutter</text>
              <rect x="234" y="196" width="60" height="24" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,80,120,0.2)" strokeWidth="1" />
              <text x="264" y="213" textAnchor="middle" fill="rgba(255,80,120,0.85)" fontSize="10" fontFamily="monospace">React</text>
              <rect x="20" y="100" width="66" height="24" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <text x="53" y="117" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10" fontFamily="monospace">Laravel</text>
              <rect x="20" y="196" width="60" height="24" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,80,120,0.2)" strokeWidth="1" />
              <text x="50" y="213" textAnchor="middle" fill="rgba(255,80,120,0.85)" fontSize="10" fontFamily="monospace">UI/UX</text>
              <rect x="100" y="282" width="60" height="24" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <text x="130" y="299" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10" fontFamily="monospace">CSS</text>
            </svg>
          </div>

          <div className="aboutText">
            {t.about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <div className="stats">
          {t.stats.map(([number, label]) => (
            <div key={label}>
              <strong>{number}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="projects">
        <h2>{t.projectsTitle}</h2>
        <div className="projectGrid">
          {projects.map((project) => (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="projectCard"
              key={project.title}
            >
              <div className="projectImage">
                <img src={project.image} alt={project.title} />
              </div>
              <h3>{project.title} ↗</h3>
              <p>{isArabic ? project.descAr : project.desc}</p>
              <p style={{ fontSize: "12px" }}>{project.date}</p>
              <span>{project.tag}</span>
              {project.tag2 && <span>{project.tag2}</span>}
            </a>
          ))}
          <div className="comingSoon">
            {t.more.split("\n").map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="experience">
        <h2>{t.experienceTitle}</h2>
        <div className="experienceGrid">
          {experiences.map((item) => (
            <div key={item.title}>
              {item.icon}
              <h3>{isArabic ? item.titleAr : item.title}</h3>
              <p>{isArabic ? item.placeAr : item.place}</p>
              <p>{isArabic ? item.descAr : item.desc}</p>
              <p style={{ fontSize: "12px" }}>{item.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Footer — بدون صورة، gradient + contact section */}
      <footer className="footer">
        <div className="footerContact">
          <div className="footerGlow" />
          <h2 className="footerTitle">{t.contactTitle}</h2>
          <p className="footerSub">{t.contactSub}</p>
          <div className="footerLinks">
            <a href="https://www.linkedin.com/in/layanalsubaie" target="_blank" rel="noreferrer" className="footerLink">
              <span className="footerLinkIcon">in</span> LinkedIn
            </a>
            <a href="https://www.behance.net/LayanAlsubaiee" target="_blank" rel="noreferrer" className="footerLink">
              <span className="footerLinkIcon">Be</span> Behance
            </a>
            <a href="https://github.com/layanalsubie" target="_blank" rel="noreferrer" className="footerLink">
              <span className="footerLinkIcon">gh</span> GitHub
            </a>
          </div>
        </div>

        <div className="footerBottom">
          <div>
            <h3>{t.menuTitle}</h3>
            <p><a href="#home">{t.nav[0]}</a></p>
            <p><a href="#about">{t.nav[1]}</a></p>
            <p><a href="#projects">{t.nav[2]}</a></p>
            <p><a href="#experience">{t.nav[3]}</a></p>
          </div>
        </div>
      </footer>
    </main>
  );
}