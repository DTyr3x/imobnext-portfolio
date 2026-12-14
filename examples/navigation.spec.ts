import { expect, test } from '@playwright/test'

test('a keyboard user can open and dismiss a navigation panel', async ({ page }) => {
  await page.setContent(`
    <button id="toggle" aria-controls="menu" aria-expanded="false">Menu</button>
    <nav id="menu" aria-label="Demo navigation" hidden><a href="#catalogue">Catalogue</a></nav>
    <main id="catalogue"><h1>Illustrative catalogue</h1></main>
    <script>
      const toggle = document.querySelector('#toggle')
      const menu = document.querySelector('#menu')
      toggle.addEventListener('click', () => {
        menu.hidden = !menu.hidden
        toggle.setAttribute('aria-expanded', String(!menu.hidden))
        if (!menu.hidden) menu.querySelector('a').focus()
      })
      menu.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return
        menu.hidden = true
        toggle.setAttribute('aria-expanded', 'false')
        toggle.focus()
      })
    </script>
  `)
  const button = page.getByRole('button', { name: 'Menu' })
  await button.focus()
  await page.keyboard.press('Enter')
  await expect(button).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('link', { name: 'Catalogue' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(button).toBeFocused()
  await expect(button).toHaveAttribute('aria-expanded', 'false')
})
