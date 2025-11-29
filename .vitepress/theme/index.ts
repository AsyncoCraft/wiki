import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './style.css'
import CustomLinkComponent from '../components/CustomLinkComponent.vue'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {}),
  enhanceApp({ app }) {
    app.component('CustomLinkComponent', CustomLinkComponent)

    if (typeof window !== 'undefined') {
      const sequence = ['S', 'H', '2', '0', 'F', 'K']
      let buffer: string[] = []
      let bannerEl: HTMLDivElement | null = null
      let hideTimer: number | null = null

      const ensureBanner = () => {
        if (bannerEl) return bannerEl
        const el = document.createElement('div')
        el.className = 'designer-banner'
        el.textContent = 'From SH20FK with love'
        document.body.appendChild(el)
        bannerEl = el
        return el
      }

      const showBanner = () => {
        const el = ensureBanner()
        el.classList.add('show')
        if (hideTimer) window.clearTimeout(hideTimer)
        hideTimer = window.setTimeout(() => el.classList.remove('show'), 3200)
      }

      const onKey = (e: KeyboardEvent) => {
        const key = e.key.length === 1 ? e.key.toUpperCase() : e.key
        buffer.push(key)
        if (buffer.length > sequence.length) buffer = buffer.slice(-sequence.length)
        if (sequence.every((v, i) => buffer[i] === v)) {
          showBanner()
          buffer = []
        }
      }

      window.addEventListener('keydown', onKey)
    }
  }
} satisfies Theme
