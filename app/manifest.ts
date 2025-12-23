// app/manifest.ts
import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Chòn Café - Specialty Coffee',
    short_name: 'Chòn Café',
    description: 'Specialty coffee, không gian ấm cúng và cà phê rang tươi mỗi ngày.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F9F6DD',
    theme_color: '#474F38',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}