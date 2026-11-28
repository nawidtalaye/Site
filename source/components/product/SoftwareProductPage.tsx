import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import ProductFeatureTabs from "./ProductFeatureTabs";
import ProductBenefitsArc, { type Benefit } from "./ProductBenefitsArc";
import ProductDemoSection from "./ProductDemoSection";
import ProductIcon from "./ProductIcon";
import { ProductHeroVisual } from "./ProductShowcase";
import type { ProductPageContent } from "@/lib/software-products";
import styles from "./SoftwareProductPage.module.css";
import experience from "./ProductExperience.module.css";

type Related = { href: string; title: string; text: string; avatar?: string };
/** The home page "آنچه ساخته‌ایم" opens Mashal's newer poster; every other product's poster is its page image. */
const showcasePoster: Record<string, string> = { "oil-and-gas-software": "/images/erp/novatech-oil-gas-poster.webp" };

/** What every Novatech system does for the business, shown after each product's own highlights. */
const sharedBenefits: Benefit[] = [
  { title: "حذف خطای انسانی", text: "محاسبه‌ها را سیستم انجام می‌دهد؛ جمع و تفریق دستی و اشتباه نوشتن از مسیر کار حذف می‌شود.", icon: "shield" },
  { title: "تصمیم‌گیری با عدد دقیق", text: "راپورها از همان داده‌ای ساخته می‌شوند که هر روز ثبت می‌کنید، نه از حافظه و دفتر.", icon: "report" },
  { title: "کنترل بهتر مصارف", text: "هر مصرف و پرداخت ثبت و قابل پیگیری است و روشن است پول کجا رفته است.", icon: "wallet" },
  { title: "یکپارچگی در مدیریت کار", text: "بخش‌های مختلف کار شما در یک سیستم کنار هم است و یک عدد از چند جا جمع نمی‌شود.", icon: "link" },
];

/** A concise product overview: benefits, capabilities, questions and a province-aware demo request. */
export default function SoftwareProductPage({ product, related, formSource, children }: {
  product: ProductPageContent; related: Related[]; services?: Related[]; formSource: string; children?: ReactNode;
}) {
  const poster = { ...product.image, src: showcasePoster[product.slug] ?? product.image.src };
  const tabs = product.modules.map(module => ({ ...module, icon: <ProductIcon name={module.icon} size={22} /> }));
  const benefits = [...product.highlights, ...sharedBenefits.filter(shared => !product.highlights.some(item => item.title === shared.title))];
  return <article className={styles.page} data-header-offset data-software-product="">
    <section className={styles.hero} aria-labelledby="product-title">
      <div className={`${styles.shell} ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>{product.kicker}</p>
          <h1 id="product-title">{product.name} <span>نواتیک</span></h1>
          <p className={styles.lead}>{product.lead}</p>
          <div className={styles.actions}><a className={styles.primary} href="#product-demo">درخواست دموی رایگان <ArrowLeft size={17} /></a><a className={styles.secondary} href="#product-features">مشاهدهٔ امکانات</a></div>
        </div>
        <ProductHeroVisual image={poster} />
      </div>
    </section>

    <section className={experience.benefits} aria-labelledby="product-benefits-title">
      <header className={`${styles.shell} ${experience.centerHead}`}><h2 id="product-benefits-title">{product.name} قرار است چه کمکی به شما بکند؟</h2><p>یک ابزار ساده که کمک می‌کند کنترل کامل روی کسب‌وکارتان داشته باشید.</p></header>
      <ProductBenefitsArc items={benefits} label={`مزایای ${product.name}`} />
    </section>

    <section id="product-features" className={styles.section} aria-labelledby="product-features-title">
      <div className={styles.shell}>
        <div className={styles.featureBoard}>
          <header className={experience.centerHead}><h2 id="product-features-title">همه چیزهایی که برای مدیریت کارتان لازم دارید، اینجاست.</h2><p>از ثبت روزانه تا راپورهای مالی، همه ابزارها در {product.name} کنار هم است.</p></header>
          <ProductFeatureTabs tabs={tabs} label={product.name} />
        </div>
        <div className={styles.audienceSummary}><h3>مناسب برای</h3><ul>{product.audience.map(item => <li key={item}>{item}</li>)}</ul></div>
        {product.workflow && product.workflow.length > 0 && <div className={styles.workflowBlock}><h3>جریان کار در سیستم</h3><ol className={styles.workflow}>{product.workflow.map((step, index) => <li key={step.step}><span>{(index + 1).toLocaleString("fa-AF")}</span><div><h4>{step.step}</h4><p>{step.text}</p></div></li>)}</ol></div>}
        {product.extensions && product.extensions.length > 0 && <details className={styles.additionalDetails}><summary>امکانات اختصاصی قابل سفارش</summary><p>این امکانات جزو نسخهٔ آماده نیستند و پس از نیازسنجی جداگانه برآورد می‌شوند.</p><ul>{product.extensions.map(item => <li key={item.title}><strong>{item.title}</strong><p>{item.text}</p></li>)}</ul></details>}
      </div>
    </section>

    {children}

    <section className={styles.section} aria-labelledby="product-faq-title"><div className={`${styles.shell} ${styles.faqLayout}`}>
      <header><h2 id="product-faq-title">پرسش‌های متداول</h2><p>دربارهٔ {product.name}</p></header>
      <div className={styles.faq}>{product.faq.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
    </div></section>

    <ProductDemoSection productName={product.name} activities={product.activities} pricingFactors={product.pricingFactors} formSource={formSource}
      alias={product.slug === "oil-and-gas-software" ? "mashal-demo" : undefined} />

    {related.length > 0 && <section className={styles.section} aria-labelledby="product-related-title"><div className={styles.shell}>
      <header className={styles.relatedHead}><h2 id="product-related-title">نرم‌افزارهای مرتبط</h2><Link href="/software-solutions">همهٔ نرم‌افزارها <ArrowLeft size={16} /></Link></header>
      <ul className={styles.related}>{related.slice(0, 4).map(item => <li key={item.href}><Link href={item.href}>{item.avatar && <Image src={item.avatar} alt="" width={2176} height={1632} sizes="72px" loading="lazy" />}<h3>{item.title}</h3><ArrowLeft size={16} /></Link></li>)}</ul>
    </div></section>}
  </article>;
}
