import Image from "next/image";
import styles from "./SoftwareProductPage.module.css";

/** The product's portrait poster, shown whole beside the hero copy. */
export function ProductHeroVisual({ image }: { image: { src: string; width: number; height: number; alt: string } }) {
  return <div className={styles.heroVisual}><div className={styles.heroPhoto}><Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1000px) 440px, 82vw" preload /></div></div>;
}
