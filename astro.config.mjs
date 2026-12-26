// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aethernative.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // 排除管理后台与逐个历史版本详情页（仅保留 /releases/ 枢纽页），避免数百个版本页稀释主产品页权重
      filter: (page) => !page.includes('/admin/') && !/\/releases\/[^/]+\/$/.test(new URL(page).pathname),
      i18n: { defaultLocale: 'zh', locales: { zh: 'zh-CN', en: 'en' } },
    }),
  ],
});
