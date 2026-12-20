import type { MetadataRoute } from 'next';
import wedding from '@/data/wedding.json';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${wedding.couple.groom} & ${wedding.couple.bride} — Wedding Invitation`,
    short_name: `${wedding.couple.groom} & ${wedding.couple.bride}`,
    description: wedding.couple.blessing,
    start_url: '/',
    display: 'standalone',
    background_color: '#28060E',
    theme_color: '#4A0E1B',
  };
}
