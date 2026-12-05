import { RouterProvider, useRouter } from '@/lib/router'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HomePage from '@/pages/HomePage'
import ServicesPage from '@/pages/ServicesPage'
import WorkPage from '@/pages/WorkPage'
import BlogPage from '@/pages/BlogPage'
import ArticlePage from '@/pages/ArticlePage'
import AdminPage from '@/pages/AdminPage'

function Routes() {
  const { path } = useRouter()
  if (path === '/services') return <ServicesPage />
  if (path === '/work') return <WorkPage />
  if (path === '/blog') return <BlogPage />
  if (path.startsWith('/blog/')) return <ArticlePage key={path} slug={decodeURIComponent(path.slice(6))} />
  if (path === '/admin') return <AdminPage />
  return <HomePage />
}

export default function App() {
  return (
    <RouterProvider>
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <Routes />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  )
}
