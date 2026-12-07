/**
 * One document model for the CV in both languages. The /cv/ and /fa/cv/ pages,
 * the PDFs and the DOCX files are all rendered from this, so the English and
 * Persian versions can never drift apart structurally.
 */
import { certifications, languages } from "./credentials";
import { education } from "./education";
import { experience } from "./experience";
import { profile } from "./profile";
import { projects } from "./projects";
import { skills } from "./skills";

export interface CvRole {
  title: string;
  company: string;
  period: string;
  location: string;
  context: string;
  bullets: string[];
}
export interface CvLink {
  label: string;
  href: string;
}
export interface CvItem {
  name: string;
  meta: string;
  links: CvLink[];
}
export interface CvData {
  lang: "en" | "fa";
  dir: "ltr" | "rtl";
  labels: {
    summary: string;
    skills: string;
    experience: string;
    projects: string;
    openSource: string;
    education: string;
    certifications: string;
    languages: string;
    thesis: string;
  };
  name: string;
  headline: string;
  meta: string[];
  summary: string;
  skills: { label: string; items: string[] }[];
  roles: CvRole[];
  projects: CvItem[];
  openSource: { name: string; description: string; links: CvLink[] }[];
  education: { degree: string; school: string; period: string; thesis?: string }[];
  certifications: string[];
  languages: string[];
  contact: { email: string; website: string; github: string; linkedin: string };
}

const contact = {
  email: profile.email,
  website: profile.website,
  github: profile.github,
  linkedin: profile.linkedin,
};

const live = projects.filter((p) => p.branch !== "oss" && p.links?.length);
const oss = projects.filter((p) => p.branch === "oss");

export const cvEn: CvData = {
  lang: "en",
  dir: "ltr",
  labels: {
    summary: "Summary",
    skills: "Technical skills",
    experience: "Experience",
    projects: "Selected projects",
    openSource: "Open source",
    education: "Education",
    certifications: "Certifications",
    languages: "Languages",
    thesis: "Thesis",
  },
  name: profile.name,
  headline: profile.headline,
  meta: [profile.location, profile.rightToWork, profile.workingPattern],
  summary: profile.summary.join(" "),
  skills,
  roles: experience.map((r) => ({
    title: r.title,
    company: r.company,
    period: r.period,
    location: r.location,
    context: r.context,
    bullets: r.bullets,
  })),
  projects: live.map((p) => ({ name: p.name, meta: `${p.owner} · ${p.stack.join(", ")}`, links: p.links ?? [] })),
  openSource: oss.map((p) => ({ name: p.name, description: p.description, links: p.links ?? [] })),
  education: education.map((e) => ({
    degree: `${e.degree}, ${e.field}`,
    school: `${e.institution}, ${e.location}`,
    period: e.period,
    thesis: e.thesis,
  })),
  certifications: certifications.map((c) => `${c.name} (${c.issuer})`),
  languages: languages.map((l) => `${l.name}: ${l.level}`),
  contact,
};

export const cvFa: CvData = {
  lang: "fa",
  dir: "rtl",
  labels: {
    summary: "خلاصه",
    skills: "مهارت‌های فنی",
    experience: "سوابق کاری",
    projects: "پروژه‌های منتخب",
    openSource: "متن‌باز",
    education: "تحصیلات",
    certifications: "گواهینامه‌ها",
    languages: "زبان‌ها",
    thesis: "پایان‌نامه",
  },
  name: profile.fa.fullName,
  headline: "مهندس ارشد فول‌استک",
  meta: ["بریتانیا (ویگستون، لسترشر)", "دارای مجوز کار در بریتانیا", "دورکار، هم‌پوشانی با آمریکا، اروپا و کانادا"],
  summary: profile.fa.summary.join(" "),
  skills: [
    { label: "زبان‌ها", items: skills[0].items },
    { label: "فرانت‌اند و موبایل", items: skills[1].items },
    { label: "بک‌اند و API", items: skills[2].items },
    { label: "مهندسی هوش مصنوعی", items: skills[3].items },
    { label: "داده و ابر", items: skills[4].items },
    { label: "کیفیت و روش کار", items: skills[5].items },
  ],
  roles: [
    {
      title: "توسعه‌دهنده فول‌استک",
      company: "NovaByte Solutions Inc.",
      period: "مارس ۲۰۲۵ – اکنون",
      location: "نوااسکوشیا، کانادا · دورکار",
      context: "شرکت مشاوره نرم‌افزار؛ ساخت پلتفرم‌های سلامت، املاک و فین‌تک برای مشتریان آمریکای شمالی.",
      bullets: [
        "ساخت لایه‌ی هوش مصنوعی Humanet، یک پلتفرم پرونده‌ی الکترونیک سلامت در حال بهره‌برداری، روی AWS Bedrock و NestJS: دستیار گفت‌وگویی، تشخیص نیت و استخراج داده‌های بالینی با ارجاع به منبع.",
        "پیاده‌سازی منشی پزشکی هوشمند که فایل‌های صوتی تکه‌تکه‌شده را با AWS Transcribe به متن تبدیل می‌کند و پیش‌نویس یادداشت SOAP را همراه با اقدام‌های پیشنهادیِ مستند به شواهد می‌سازد.",
        "طراحی موتور خودکارسازی پایدار روی BullMQ/Redis با محرک‌های رویدادی، شاخه‌های شرطی و مراحل قابل‌ازسرگیری برای نوبت‌ها، فرم‌ها، نسخه‌ها و ارجاع‌ها.",
        "افزودن شمارش توکن به‌ازای هر مدل و سقف بودجه‌ی ماهانه، تا هزینه‌ی هر قابلیت هوش مصنوعی پیش از انتشار اندازه‌گیری و محدود شود.",
        "ساخت کامل EVNS برای Engel & Völkers نوااسکوشیا: اپ React Native در App Store و Google Play، وب‌سایت Next.js و بک‌اند Node.js/Express.",
        "پیاده‌سازی قابلیت‌های فول‌استک برای Arcarius Capital (فین‌تک) در اسپرینت‌های اسکرام با Next.js، React Native، NestJS و GraphQL.",
        "مسئولیت CI/CD با GitHub Actions و زیرساخت AWS، MongoDB و Firebase، با ساخت و استقرار خودکار روی هر کامیت.",
      ],
    },
    {
      title: "توسعه‌دهنده فول‌استک",
      company: "Sabana (سبانا)",
      period: "مه ۲۰۱۸ – مارس ۲۰۲۵",
      location: "تهران، ایران · ترکیبی",
      context: "پلتفرم تاکسی اینترنتی و لجستیک: اپ راننده، محصول مسافر، پنل مدیریت شرکا و سرویس‌های بک‌اند.",
      bullets: [
        "بهبود ۷۰٪ی عملکرد اپ‌های راننده و مسافر با پروفایلینگ، بهینه‌سازی رندر و مجازی‌سازی لیست در React Native.",
        "رشد از توسعه‌ی قابلیت‌های فرانت‌اند به مالکیت فنی کل پلتفرم طی هفت سال: اپ راننده، محصول مسافر و پنل شرکا با React، Next.js و React Native.",
        "طراحی و انتشار دو میکروسرویس NestJS در محیط عملیاتی: سرویس پیامک و یکپارچه‌سازی تبادل داده‌ی گمرک اتحادیه‌ی اروپا (ICS2/ENS)، با GitHub Actions.",
        "ساخت کتابخانه‌ی مشترک و تست‌شده‌ی کامپوننت‌های رابط کاربری برای یکسان نگه‌داشتن وب و موبایل و پایدار ماندن انتشارها.",
        "راهنمایی توسعه‌دهندگان جونیور با کدریویو و جفت‌برنامه‌نویسی روی الگوهای React و React Native، در کنار بار کاری کامل تحویل.",
      ],
    },
    {
      title: "توسعه‌دهنده React Native",
      company: "Hoomaan (هومان)",
      period: "سپتامبر ۲۰۱۷ – مه ۲۰۱۸",
      location: "مشهد، ایران · حضوری",
      context: "آژانس موبایل؛ ساخت اپلیکیشن برای مشتریان.",
      bullets: [
        "رهبری توسعه‌ی React Native یک اپ فروشگاهی و یک اپ تاکسی اینترنتی و انتشار هر دو از ابتدا روی iOS و Android.",
        "یکپارچه‌سازی نقشه، پرداخت و APIهای REST شخص ثالث برای هر دو اپ و تحویل هرکدام در موعد توافق‌شده با مشتری.",
      ],
    },
    {
      title: "توسعه‌دهنده Android و React Native",
      company: "Dayamooz (دیاموز)",
      period: "مه ۲۰۱۵ – سپتامبر ۲۰۱۷",
      location: "مشهد، ایران · حضوری",
      context: "محصول آموزشی با اپ بومی اندروید.",
      bullets: [
        "مهاجرت اپ اصلی اندروید از جاوای بومی به React Native؛ کوتاه‌تر شدن چرخه‌ی توسعه و عملکرد بهتر روی همان دستگاه‌ها.",
        "نگهداری اپ‌های جاوا و سپس انتشار نسخه‌ی بازطراحی‌شده‌ی دیاموز همراه تیم UI/UX، با مسئولیت پیاده‌سازی از وایرفریم تا انتشار.",
      ],
    },
    {
      title: "توسعه‌دهنده فول‌استک (پاره‌وقت، در کنار نقش‌های بالا)",
      company: "فریلنس",
      period: "ژانویه ۲۰۲۰ – اکنون",
      location: "دورکار · مشتریان در دبی، ارمنستان و آمریکا",
      context: "از مشتریان: Dayra Club، HomeTrust، Hood Food، TravelLeadApp و Sadaf.",
      bullets: [
        "تحویل نُه محصول وب و موبایل برای مشتریان بین‌المللی؛ هر پروژه به‌تنهایی از تحلیل نیازمندی و برآورد تا انتشار و تحویل نهایی.",
      ],
    },
  ],
  projects: live.map((p) => ({ name: p.name, meta: `${p.owner} · ${p.stack.join(", ")}`, links: p.links ?? [] })),
  openSource: [
    {
      name: "Meeting Copilot",
      description:
        "ابزار دسکتاپ محلی که یک جلسه‌ی انگلیسی را می‌شنود، ترجمه‌ی زنده به زبان شما نشان می‌دهد و فقط وقتی بخواهید پیشنهاد پاسخ می‌دهد؛ با تشخیص گفتار روی دستگاه و ۱۳ سرویس هوش مصنوعی.",
      links: oss[0]?.links ?? [],
    },
    {
      name: "React Native components on npm",
      description: "دو کامپوننت منتشرشده: گروه دکمه‌ی قابل‌استفاده‌ی مجدد و فهرست کشویی جست‌وجوپذیر مبتنی بر FlatList.",
      links: oss[1]?.links ?? [],
    },
  ],
  education: [
    {
      degree: "کارشناسی ارشد، مهندسی الکترونیک",
      school: "دانشگاه آزاد اسلامی، واحد علوم و تحقیقات، تهران",
      period: "۲۰۰۹ – ۲۰۱۷",
      thesis: "پلتفرم امن برای انتقال داده‌های حیاتی بیمار از طریق اپلیکیشن‌های اندروید و iOS",
    },
  ],
  certifications: ["React.js (Jonas Schmedtmann، Udemy)", "React.js و توسعه‌ی وب (فناوران انیسا)"],
  languages: ["فارسی: زبان مادری", "انگلیسی: متوسط (B1)"],
  contact,
};
