import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import { shell, styles, mountPortfolio } from 'virtual:maximum-attack'
import { portfolioHref, portfolioScreen } from '../portfolioRoutes'

const markup = {__html: shell}

export default function PortfolioShell({ children }) {
  const host = useRef(null)
  const runtime = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const travel = useNavigationType()
  const go = useRef(navigate)
  go.current = navigate
  const screen = portfolioScreen(location)
  const isRubric = screen.startsWith('page:')
  const [outlet, setOutlet] = useState(null)

  useLayoutEffect(() => {
    const root = host.current
    const to = (href, keepFocus = false) => go.current(href, {state: {keepFocus}})
    const refreshLinks = () => {
      for (const link of root.querySelectorAll('a[href]')) {
        const href = link.getAttribute('href')
        link.setAttribute('href', portfolioHref(href))
      }
    }
    const engine = mountPortfolio(root, {href: portfolioHref, go: to, refreshLinks})
    runtime.current = engine
    setOutlet(root.querySelector('[data-rubrics]'))
    const follow = event => {
      const link = event.target.closest('a[href^="/"]')
      if (!link || link.target || link.hasAttribute('download') || event.defaultPrevented ||
          event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      to(link.getAttribute('href'))
    }
    root.addEventListener('click', follow)
    return () => {
      root.removeEventListener('click', follow)
      engine.dispose()
      runtime.current = null
    }
  }, [])

  useLayoutEffect(() => {
    runtime.current?.route(screen, travel === 'POP' || !location.state?.keepFocus)
  }, [screen, travel, location.key])

  useEffect(() => {
    if (!isRubric || !outlet) return
    const heading = outlet.querySelector('h1')
    heading?.setAttribute('tabindex', '-1')
    heading?.focus({preventScroll:true})
    window.scrollTo(0, 0)
  }, [isRubric, location.pathname, outlet])

  return <>
    <style>{styles}</style>
    <div className="maximum-attack-shell" ref={host} dangerouslySetInnerHTML={markup} />
    {isRubric && outlet && createPortal(children, outlet)}
  </>
}
