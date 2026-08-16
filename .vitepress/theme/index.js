import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    if (typeof window !== 'undefined') {
      const glow = document.createElement('div')
      glow.className = 'mouse-glow'
      document.body.appendChild(glow)

      window.addEventListener('mousemove', (e) => {
        glow.style.opacity = '1'
        glow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
      })

      document.addEventListener('mouseleave', () => {
        glow.style.opacity = '0'
      })

      document.addEventListener('mouseover', (e) => {
        if (e.target.closest('.VPNavBar')) return

        const target = e.target.closest('a, button, .VPFeature, .VPButton')
        if (target) {
          target.classList.add('glow-hovered')
        }
      })

      document.addEventListener('mouseout', (e) => {
        const target = e.target.closest('a, button, .VPFeature, .VPButton')
        if (target) {
          target.classList.remove('glow-hovered')
        }
      })
    }
  }
}
