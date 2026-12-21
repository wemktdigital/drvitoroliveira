import { getImage } from 'astro:assets';
import heroDrVitor from '../assets/images/hero-dr-vitor.jpg';
import banner1 from '../assets/images/banner-interno-1.jpg';
import banner2 from '../assets/images/banner-interno-2.jpg';
import banner3 from '../assets/images/banner-interno-3.jpg';

export async function getHomeHeroImages() {
  const [desktop, mobile] = await Promise.all([
    getImage({ src: heroDrVitor, width: 1440, format: 'webp', quality: 66 }),
    getImage({ src: heroDrVitor, width: 768, format: 'webp', quality: 64 }),
  ]);
  return { desktop, mobile };
}

export type InternalBannerVariant = 'clinic' | 'knee' | 'sport';

const BANNER_MAP = {
  clinic: banner1,
  knee: banner2,
  sport: banner3,
};

export async function getInternalBannerImage(variant: InternalBannerVariant = 'knee') {
  const src = BANNER_MAP[variant] || banner2;
  const dense = variant === 'knee';
  const [desktop, mobile] = await Promise.all([
    getImage({ src, width: dense ? 960 : 1280, format: 'webp', quality: dense ? 36 : 56 }),
    getImage({ src, width: dense ? 640 : 828, format: 'webp', quality: dense ? 32 : 54 }),
  ]);
  return { desktop, mobile };
}
