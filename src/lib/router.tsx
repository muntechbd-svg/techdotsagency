import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from 'react'

type Location = { path: string; hash: string; key: number }
type RouterValue = { path: string; navigate: (to: string) => void }

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} })

const normalize = (pathname: string) => pathname.replace(/\/+$/, '') || '/'

function readLocation(key: number): Location {
  return { path: normalize(window.location.pathname), hash: window.location.hash, key }
}

/** Minimal History API router: `/`, `/blog`, `/blog/:slug`, plus in-page hash anchors. */
export function RouterProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<Location>(() => readLocation(0))

  useEffect(() => {
    const onPop = () => setLocation((l) => readLocation(l.key + 1))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: location.key === 0 ? 'auto' : 'smooth', block: 'start' })
        return
      }
    }
    if (location.key > 0) window.scrollTo({ top: 0 })
  }, [location.key])

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.href)
    window.history.pushState({}, '', url.pathname + url.search + url.hash)
    setLocation((l) => ({ path: normalize(url.pathname), hash: url.hash, key: l.key + 1 }))
  }, [])

  return (
    <RouterContext.Provider value={{ path: location.path, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export const useRouter = () => useContext(RouterContext)

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

export function Link({ to, onClick, ...rest }: LinkProps) {
  const { navigate } = useRouter()
  return (
    <a
      href={to}
      {...rest}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigate(to)
      }}
    />
  )
}
