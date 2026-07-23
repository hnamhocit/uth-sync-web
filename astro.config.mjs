import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://uth-sync.app',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap(),
    starlight({
      title: 'UTH Sync',
      customCss: [
        './src/tailwind.css',
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/hnamhocit/uth-sync' },
      ],
      sidebar: [
        {
          label: 'Bắt đầu',
          items: [
            { label: 'Overview & Cài đặt', slug: 'docs' },
            { label: 'Sửa lỗi SmartScreen (Windows)', slug: 'install/windows' },
            { label: 'Sửa lỗi Unverified Developer (macOS)', slug: 'install/macos' },
          ],
        },
        {
          label: 'Tính năng',
          items: [
            { label: 'Đồng bộ Moodle', slug: 'features/moodle-sync' },
            { label: 'Quản lý Đa tài khoản', slug: 'features/multi-account' },
            { label: 'Telegram Bot', slug: 'features/telegram-bot' },
          ],
        },
        {
          label: 'Khắc phục lỗi (FAQ)',
          items: [
            { label: 'Lỗi Đăng nhập', slug: 'faq/login-issues' },
            { label: 'Vượt Captcha Portal', slug: 'faq/portal-captcha' },
          ],
        },
      ],
    }),
  ],
});
