import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const disableProductionIntegrations = {
  name: 'disable-production-integrations-in-staging',
  transformIndexHtml(html) {
    return html
      .replace(/\s*<!-- Google tag \(gtag\.js\) -->[\s\S]*?<\/script>\s*/i, '\n')
      .replace(/\s*<script\b(?=[^>]*\bsrc=["']https:\/\/www\.paypal\.com\/sdk\/js)[^>]*>\s*<\/script>\s*/i, '\n')
  },
}

export default defineConfig({
  plugins: [react(), disableProductionIntegrations],
})