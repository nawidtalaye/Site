"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, Bot, Headphones, Send, X } from "lucide-react";
import styles from "./SiteAssistant.module.css";

type Destination = {
  href: string;
  label: string;
  keywords: string[];
  description: string;
};

type Message = {
  id: number;
  role: "user" | "assistant";
  text: string;
  destination?: Destination;
};

const destinations: Destination[] = [
  { href: "/oil-and-gas-software", label: "نرم‌افزار مشعل", keywords: ["نفت", "گاز", "مشعل", "پترول", "تانکر", "پمپ تیل", "نفتی"], description: "مدیریت قرارداد، بارگیری، تانکر، مخزن، فروش و حساب چندارزی تجارت نفت و گاز." },
  { href: "/accounting-software", label: "نرم‌افزار حسابداری ناظر", keywords: ["حسابداری", "حساب", "مالی", "ناظر", "فاکتور", "محاسبه"], description: "ثبت دریافت و پرداخت، مصارف و گزارش مالی؛ هم‌زمان به افغانی و دالر." },
  { href: "/portfolio/restaurant-pos", label: "نرم‌افزار رستورانت", keywords: ["رستورانت", "رستوران", "فست فود", "کافه", "غذا", "pos"], description: "ثبت لمسی سفارش، فرستادن مستقیم به آشپزخانه، کنترل مواد اولیه و فروش شیفتی." },
  { href: "/portfolio/supermarket-management-system", label: "نرم‌افزار سوپرمارکت", keywords: ["سوپرمارکت", "سوپر مارکت", "فروشگاه", "دکان", "بارکد"], description: "فروش با بارکد، کنترل موجودی و تاریخ انقضا، مفاد کالا و حساب مشتری و تأمین‌کننده." },
  { href: "/portfolio/warehouse-management-system", label: "نرم‌افزار مدیریت گدام", keywords: ["گدام", "انبار", "موجودی", "ذخیره", "warehouse"], description: "ثبت ورود و خروج، موجودی هر گدام، انتقال کالا و هشدار کسری." },
  { href: "/portfolio/logistics-management-system", label: "نرم‌افزار کارگو و لجستیک", keywords: ["لجستیک", "لوژستیک", "کارگو", "باربری", "حمل و نقل", "حمل‌ونقل"], description: "صدور بارنامه، مدیریت ناوگان و راننده، پیگیری مرسوله و گزارش هزینه و عاید سفر." },
  { href: "/portfolio/fuel-station-management-system", label: "نرم‌افزار تانک تیل", keywords: ["تانک تیل", "پمپ تیل", "پمپ استیشن", "پمپ بنزین", "تیل"], description: "ثبت فروش تیل، موجودی تانک، حساب مشتریان قرضه و گزارش هر شیفت." },
  { href: "/portfolio/attendance-system", label: "سیستم حضور و غیاب", keywords: ["حضور", "غیاب", "حاضری", "کارمند", "حضور و غیاب"], description: "ثبت تردد و شیفت، مدیریت رخصتی و اضافه‌کاری و محاسبهٔ کارکرد ماهانه." },
  { href: "/portfolio/travel-agency-system", label: "نرم‌افزار شرکت سیاحتی", keywords: ["سیاحت", "سفر", "آژانس", "بلیط", "تکت", "شرکت سیاحتی"], description: "مدیریت تور و پرواز، اطلاعات مسافر، کمیسیون، پیش‌پرداخت و اقساط." },
  { href: "/portfolio/tailoring-management-system", label: "نرم‌افزار خیاطی", keywords: ["خیاطی", "خیاط", "لباس", "دوزندگی"], description: "ثبت سفارش و اندازه، پیگیری دوخت، تاریخ تحویل و حساب مشتری." },
  { href: "/web-design", label: "طراحی سایت", keywords: ["سایت", "وبسایت", "وب سایت", "طراحی وب", "انترنتی", "اینترنتی"], description: "طراحی سایت شرکتی، فروشگاهی و خدماتی متناسب با کسب‌وکارتان." },
  { href: "/software-solutions", label: "نرم‌افزار اختصاصی", keywords: ["نرم افزار", "نرم‌افزار", "سیستم", "اپلیکیشن", "برنامه", "اختصاصی"], description: "تحلیل روند کار و ساخت نرم‌افزاری متناسب با نیاز شرکت شما." },
  { href: "/database-solutions", label: "طراحی دیتابیس", keywords: ["دیتابیس", "دیتابس", "پایگاه داده", "بانک اطلاعات"], description: "طراحی و بهینه‌سازی ساختار داده برای گزارش‌گیری و رشد کسب‌وکار." },
  { href: "/graphic-design", label: "طراحی گرافیک", keywords: ["گرافیک", "لوگو", "نشان", "طراحی لوگو", "هویت بصری"], description: "طراحی لوگو، هویت بصری، رابط کاربری و اقلام چاپی." },
  { href: "/portfolio", label: "نمونه‌کارها", keywords: ["نمونه کار", "نمونه‌کار", "پروژه", "کارهای شما", "مشتری"], description: "نمونه‌ای از پروژه‌هایی که برای کسب‌وکارها انجام داده‌ایم." },
  { href: "/about", label: "درباره نواتیک", keywords: ["درباره", "تیم", "شرکت", "نواتیک", "نوواتیک"], description: "نواتیک با افتخار از هرات، راهکارهای نرم‌افزاری، دیتابیس و طراحی سایت را برای کسب‌وکارها می‌سازد." },
  { href: "/blog", label: "مقالات و راهنماها", keywords: ["مقاله", "راهنما", "آموزش", "بلاگ"], description: "راهنماهای کاربردی برای انتخاب راهکار مناسب." },
  { href: "/contact", label: "تماس و مشاوره", keywords: ["تماس", "مشاوره", "قیمت", "هزینه", "خرید", "دمو", "ارتباط"], description: "شماره تماس نواتیک: 0702008454؛ نشانی: مجتمع تجارتی الماس شرق، طبقه ششم، هرات." },
];

const suggestions = [
  { label: "دنبال چه نرم‌افزاری هستم؟", query: "برای کسب‌وکارم نرم‌افزار می‌خواهم" },
  { label: "طراحی سایت", query: "طراحی سایت می‌خواهم" },
  { label: "تماس و مشاوره", query: "چطور تماس بگیرم؟" },
];

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ۀ/g, "ه")
    .replace(/[\u064B-\u065F\u0670\u200c]/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function oneEditAway(left: string, right: string) {
  if (Math.abs(left.length - right.length) > 1) return false;
  let leftIndex = 0;
  let rightIndex = 0;
  let edits = 0;
  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] === right[rightIndex]) {
      leftIndex += 1;
      rightIndex += 1;
      continue;
    }
    edits += 1;
    if (edits > 1) return false;
    if (left.length > right.length) leftIndex += 1;
    else if (right.length > left.length) rightIndex += 1;
    else {
      leftIndex += 1;
      rightIndex += 1;
    }
  }
  return edits + Number(leftIndex < left.length || rightIndex < right.length) <= 1;
}

function findDestinations(query: string) {
  const normalized = normalize(query);
  const queryWords = normalized.split(" ").filter((word) => word.length >= 4);
  const matches = destinations
    .map((destination) => ({
      destination,
      score: destination.keywords.reduce((score, keyword) => {
        const term = normalize(keyword);
        if (normalized.includes(term)) return score + Math.max(2, term.split(" ").length * 2);
        const fuzzyMatch = term.split(" ").some((word) =>
          word.length >= 4 && queryWords.some((queryWord) => oneEditAway(word, queryWord)),
        );
        return score + (fuzzyMatch ? 1 : 0);
      }, 0),
    }))
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  if (!matches.length) return [];
  const bestScore = matches[0].score;
  return matches.filter((match) => match.score >= bestScore * 0.6).map((match) => match.destination);
}

function answerFor(query: string, destination: Destination | null, variation: number) {
  const normalized = normalize(query);
  const asksAboutCompany = /درباره|نواتیک|نوواتیک|شرکت شما|شرکتتان|شرکت تان|تیم شما|معرفی خود|شما کی هستید|شما چه کار/.test(normalized);
  const asksPrice = /قیمت|هزینه|چند|ارزان|گران|پول|نرخ/.test(normalized);
  const asksFeatures = /امکانات|ویژگی|قابلیت|چه کار|چکار|چطور کار|کار می کند|کار میکند|چی دارد|چی داره|چی هست|چیست/.test(normalized);
  const asksDemo = /دمو|نمایش|تست|امتحان/.test(normalized);
  const asksContact = /تماس|شماره|آدرس|آدرس|کجا هست|کجاست|مشاوره/.test(normalized);
  const saysOpen = /باز کن|بازش کن|برو(?: به)?(?: صفحه)? |صفحه را باز|صفحه رو باز|صفحه .* نشون|صفحه .* نشان|منتقل کن|ببر به صفحه/.test(normalized);
  const greetings = ["سلام، خوش آمدی! بفرما، چطور راهنمایی‌ات کنم؟", "درود، خوشحالم اینجایی! چه کمکی از دستم برمی‌آید؟", "سلام عزیزم! بگو دنبال چه چیزی هستی تا کمک کنم."];

  if (/^(سلام|درود|hi|hello)$/.test(normalized)) {
    return { text: greetings[variation % greetings.length], destination: null, navigate: false };
  }
  if (asksAboutCompany) {
    const companyDescriptions = [
      "نواتیک با افتخار از هرات، همراه کسب‌وکارهایی است که می‌خواهند با تکنالوژی پیشرفت کنند. تیم ما در طراحی و ساخت نرم‌افزارهای اختصاصی، سیستم‌های مدیریت کسب‌وکار، دیتابیس و وب‌سایت کار می‌کند؛ از حسابداری و گدام تا راهکارهای تخصصی مثل مشعل برای تجارت نفت و گاز. اگر دنبال یک همکار توانمند و قابل اعتماد برای رشد کسب‌وکارت هستی، خوشحال می‌شویم کنارت باشیم.",
      "نواتیک یکی از بهترین گزینه‌ها در هرات برای طراحی و ساخت نرم‌افزار، دیتابیس و وب‌سایت کسب‌وکارهاست. ما نیاز واقعی هر شرکت را می‌فهمیم و راهکاری متناسب با کارش می‌سازیم؛ از نرم‌افزارهای مالی و مدیریتی تا سیستم‌های تخصصی و طراحی وب. با دل‌گرمی می‌توانی روی تجربه و همراهی تیم ما حساب کنی.",
      "شرکت نواتیک در هرات با تمرکز بر راهکارهای تکنالوژی برای کسب‌وکارها فعالیت می‌کند؛ طراحی دیتابیس، توسعهٔ نرم‌افزار اختصاصی، سیستم‌های مالی و عملیاتی و طراحی سایت، بخشی از کار ماست. هدفمان این است که تکنالوژی را کاربردی و متناسب با نیاز واقعی شما بسازیم؛ خوشحال می‌شویم برای قدم بعدی کسب‌وکارت همراهت باشیم.",
    ];
    const about = destinations.find((item) => item.href === "/about")!;
    return { text: companyDescriptions[variation % companyDescriptions.length], destination: about, navigate: false };
  }
  if (asksContact) {
    const contact = destinations.find((item) => item.href === "/contact")!;
    return { text: `${contact.description} اگر بخواهی، می‌توانی همین حالا از راه تماس با تیم نواتیک مشورت کنی.`, destination: contact, navigate: false };
  }
  if (asksPrice) {
    const text = "قیمت به نوع سیستم، تعداد کاربران و دستگاه‌ها، شیوهٔ راه‌اندازی و انتقال اطلاعات بستگی دارد؛ برای همین مبلغ ثابت و یکسانی نداریم. می‌توانی اول دمو ببینی و بعد از نیازسنجی، قیمت و محدودهٔ کار را دقیق دریافت کنی.";
    const contact = destinations.find((item) => item.href === "/contact")!;
    return { text, destination: contact, navigate: false };
  }
  if (asksDemo) {
    const text = destination
      ? `برای ${destination.label} می‌توانی درخواست نمایش و مشاوره بدهی تا تناسبش با کار خودت را بررسی کنی.`
      : "برای دیدن نرم‌افزار و بررسی تناسبش با کار خودت، می‌توانی از تیم نواتیک درخواست دمو و مشاوره کنی.";
    const contact = destinations.find((item) => item.href === "/contact")!;
    return { text, destination: contact, navigate: false };
  }
  if (destination && (asksFeatures || saysOpen)) {
    const text = saysOpen
      ? `چشم، صفحهٔ ${destination.label} را برایت باز می‌کنم.`
      : [
        `${destination.description} جزئیات بیشتر را هم از دکمهٔ پایین می‌بینی.`,
        `خلاصه‌اش این است: ${destination.description} برای شرح کامل‌تر، دکمه را بزن.`,
        `${destination.description} اگر خواستی، صفحهٔ برنامه را هم همین‌جا باز می‌کنم.`,
      ][variation % 3];
    return { text, destination, navigate: saysOpen };
  }
  if (destination) {
    const openers = [
      `حتماً؛ ${destination.description}`,
      `با کمال میل. ${destination.description}`,
      `فکر می‌کنم این به کارت بیاید: ${destination.description}`,
    ];
    return { text: openers[variation % openers.length], destination, navigate: false };
  }
  if (/نرم افزار|نرم‌افزار|سیستم|برنامه|دنبال|می خواهم|میخوام/.test(normalized)) {
    const prompts = [
      "برای اینکه درست راهنمایی‌ات کنم، بگو کسب‌وکارت چه کاری انجام می‌دهد؛ مثلاً فروشگاه، رستورانت یا شرکت حمل‌ونقل؟",
      "حتماً کمک می‌کنم. فقط بگو برای چه نوع کسب‌وکاری نرم‌افزار می‌خواهی و کدام کار را می‌خواهی ساده‌تر کنی؟",
      "با خوشحالی راهنمایی‌ات می‌کنم؛ زمینهٔ کارت را بگو تا مناسب‌ترین برنامه را پیدا کنم.",
    ];
    return { text: prompts[variation % prompts.length], destination: null, navigate: false };
  }
  const fallbacks = [
    "خواهش می‌کنم کمی بیشتر از چیزی که لازم داری بگو؛ مثلاً امکانات یک نرم‌افزار، قیمت یا راه تماس.",
    "می‌خواهم دقیق راهنمایی‌ات کنم؛ بگو دربارهٔ کدام خدمت یا برنامه اطلاعات می‌خواهی.",
    "حتماً کمک می‌کنم. منظورت کدام بخش است؟ می‌توانی نام کسب‌وکارت یا کاری را که می‌خواهی انجام بدهی بنویسی.",
  ];
  return { text: fallbacks[variation % fallbacks.length], destination: null, navigate: false };
}

export default function SiteAssistant() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [showLatestButton, setShowLatestButton] = useState(false);
  const nextId = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const conversationRef = useRef<HTMLDivElement>(null);
  const followLatestRef = useRef(true);
  const atBottomRef = useRef(true);
  const activeDestinationRef = useRef<Destination | null>(null);

  useLayoutEffect(() => {
    if (!open || !followLatestRef.current) return;
    const conversation = conversationRef.current;
    if (conversation) {
      conversation.scrollTo({
        top: conversation.scrollHeight,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
      atBottomRef.current = true;
      setShowLatestButton(false);
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function sendMessage(text: string) {
    const query = text.trim();
    if (!query) return;
    const matches = findDestinations(query);
    const normalized = normalize(query);
    const matchedDestination = matches.find((item) => item.href !== "/contact") ?? null;
    if (matchedDestination) activeDestinationRef.current = matchedDestination;
    const questionDestination = matchedDestination ?? activeDestinationRef.current;
    const variation = Math.floor(nextId.current / 2);
    const answer = answerFor(query, questionDestination, variation);
    followLatestRef.current = atBottomRef.current;

    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: "user", text: query },
      { id: nextId.current++, role: "assistant", text: answer.text, destination: answer.destination ?? (matches.length ? matches[0] : null) ?? undefined },
    ]);
    setInput("");
    if (answer.navigate && answer.destination) {
      setOpen(false);
      router.push(answer.destination.href);
    }
  }

  function onConversationScroll() {
    const conversation = conversationRef.current;
    if (!conversation) return;
    const atBottom = conversation.scrollHeight - conversation.clientHeight - conversation.scrollTop < 72;
    atBottomRef.current = atBottom;
    setShowLatestButton(!atBottom);
  }

  function scrollToLatest() {
    const conversation = conversationRef.current;
    if (!conversation) return;
    followLatestRef.current = true;
    atBottomRef.current = true;
    setShowLatestButton(false);
    conversation.scrollTo({
      top: conversation.scrollHeight,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function openDestination(destination: Destination) {
    setOpen(false);
    router.push(destination.href);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <div className={styles.root} lang="fa-AF" dir="rtl">
      {open && (
        <section id="site-assistant-panel" className={styles.panel} role="dialog" aria-modal="false" aria-labelledby="site-assistant-title">
          <header className={styles.header}>
            <span className={styles.avatar} aria-hidden="true"><Bot size={21} /></span>
            <div className={styles.heading}>
              <strong id="site-assistant-title">دستیار نواتیک</strong>
              <span>با خوشحالی راهنمایی‌ات می‌کنم</span>
            </div>
            <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="بستن دستیار">
              <X size={19} />
            </button>
          </header>

          <div ref={conversationRef} className={styles.conversation} onScroll={onConversationScroll} aria-live="polite">
            <p className={styles.welcome}>سلام عزیزم، خوش آمدی! 🌿<br />بگو دنبال چی هستی تا زود راهنمایی‌ات کنم.</p>
            {messages.map((message) => (
              <div key={message.id} className={message.role === "user" ? styles.question : styles.reply}>
                <p>{message.text}</p>
                {message.role === "assistant" && message.destination && (
                  <button type="button" className={styles.result} onClick={() => openDestination(message.destination!)}>
                    <span><strong>{message.destination.label}</strong><small>دیدن اطلاعات و جزئیات بیشتر</small></span>
                    <span aria-hidden="true">←</span>
                  </button>
                )}
              </div>
            ))}
            {messages.length === 0 && (
              <div className={styles.suggestions}>
                <span>از اینجا شروع کنیم؟</span>
                {suggestions.map((suggestion) => (
                  <button key={suggestion.label} type="button" onClick={() => sendMessage(suggestion.query)}>{suggestion.label}</button>
                ))}
              </div>
            )}
            <div className={styles.endMarker} aria-hidden="true" />
          </div>
          <button
            type="button"
            className={styles.latestButton}
            data-visible={showLatestButton}
            aria-hidden={!showLatestButton}
            tabIndex={showLatestButton ? 0 : -1}
            onClick={scrollToLatest}
          >
            <ArrowDown size={15} />
            آخرین پیام
          </button>

          <form className={styles.form} onSubmit={onSubmit}>
            <label className={styles.visuallyHidden} htmlFor="site-assistant-input">پیام شما</label>
            <input
              ref={inputRef}
              id="site-assistant-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="هر طور راحتی بنویس..."
              autoComplete="off"
            />
            <button type="submit" disabled={!input.trim()} aria-label="فرستادن پیام">
              <Send size={17} />
            </button>
          </form>
        </section>
      )}
      {!open && (
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setOpen(true)}
          aria-label="گفت‌وگو با دستیار نواتیک"
          aria-expanded={false}
          aria-haspopup="dialog"
          aria-controls="site-assistant-panel"
        >
          <Headphones size={23} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
