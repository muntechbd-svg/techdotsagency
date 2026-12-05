import { useCallback, useEffect, useState, type FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FileText,
  Inbox,
  Layers,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react'
import { CATEGORIES, slugify } from '@/data/posts'
import {
  deletePostAdmin,
  deleteServiceAdmin,
  deleteWorkAdmin,
  fetchAllPostsAdmin,
  fetchAllServicesAdmin,
  fetchAllWorksAdmin,
  fetchBookingsAdmin,
  savePostAdmin,
  saveServiceAdmin,
  saveWorkAdmin,
  updateBookingStatusAdmin,
  uploadMediaFile,
} from '@/lib/api'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import type { BookingRecord, FeaturedWorkRecord, PostRecord, ServiceRecord } from '@/types/database'
import Container from '@/components/ui/Container'
import TechDotsLogo from '@/components/TechDotsLogo'
import Button from '@/components/ui/Button'
import { CategoryTag, Eyebrow } from '@/components/ui/Badge'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'

type Tab = 'posts' | 'services' | 'works' | 'bookings'

const inputCls =
  'h-11 w-full rounded-xl border border-line bg-white px-4 text-[14px] text-navy placeholder:text-muted transition outline-none focus:border-brand focus:ring-4 focus:ring-brand/10'
const textareaCls =
  'w-full rounded-xl border border-line bg-white p-4 text-[14px] leading-relaxed text-navy placeholder:text-muted transition outline-none focus:border-brand focus:ring-4 focus:ring-brand/10'

const EMPTY_POST_FORM = {
  id: '',
  title: '',
  slug: '',
  category: 'Digital Marketing',
  excerpt: '',
  content: '',
  cover_image: '/images/ai-marketing.jpg',
  published: true,
  featured: false,
}

const EMPTY_SERVICE_FORM = {
  id: '',
  title: '',
  category: 'Performance Marketing',
  price_text: '',
  description: '',
  featuresText: '',
  sort_order: 1,
  featured: false,
}

const EMPTY_WORK_FORM = {
  id: '',
  category: 'E-Commerce Storefront',
  title: '',
  description: '',
  image_url: '',
  metric_primary: '',
  metric_secondary: '',
  project_url: '',
  display_order: 1,
  is_published: true,
}

function formatWaLink(raw: string) {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return null
  return `https://wa.me/${digits}`
}

function formatDateTime(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [signingIn, setSigningIn] = useState(false)

  const [tab, setTab] = useState<Tab>('posts')
  const [posts, setPosts] = useState<PostRecord[]>([])
  const [services, setServices] = useState<ServiceRecord[]>([])
  const [works, setWorks] = useState<FeaturedWorkRecord[]>([])
  const [bookings, setBookings] = useState<BookingRecord[]>([])
  const [loadingData, setLoadingData] = useState(false)
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Post form state
  const [postForm, setPostForm] = useState(EMPTY_POST_FORM)
  const [slugTouched, setSlugTouched] = useState(false)
  const [savingPost, setSavingPost] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)

  // Service form state
  const [serviceForm, setServiceForm] = useState(EMPTY_SERVICE_FORM)
  const [savingService, setSavingService] = useState(false)

  // Featured work form state
  const [workForm, setWorkForm] = useState(EMPTY_WORK_FORM)
  const [savingWork, setSavingWork] = useState(false)
  const [uploadingWorkImage, setUploadingWorkImage] = useState(false)

  useEffect(() => {
    document.title = 'Admin Panel — Tech Dots'
    if (!supabase) {
      setAuthLoading(false)
      return
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setAuthLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })

    return () => subscription.unsubscribe()
  }, [])

  const loadAll = useCallback(async () => {
    if (!supabase) return
    setLoadingData(true)
    setBanner(null)
    try {
      const [p, s, w, b] = await Promise.all([
        fetchAllPostsAdmin(),
        fetchAllServicesAdmin(),
        fetchAllWorksAdmin(),
        fetchBookingsAdmin(),
      ])
      setPosts(p)
      setServices(s)
      setWorks(w)
      setBookings(b)
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to load admin data.',
      })
    } finally {
      setLoadingData(false)
    }
  }, [])

  useEffect(() => {
    if (session) loadAll()
  }, [session, loadAll])

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    if (!supabase || signingIn) return
    setAuthError('')
    setSigningIn(true)
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (error) setAuthError(error.message)
    } finally {
      setSigningIn(false)
    }
  }

  const handleLogout = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    setPosts([])
    setServices([])
    setWorks([])
    setBookings([])
  }

  /* ------------------------------- Post actions ------------------------------ */
  const handleImageUpload = async (file: File | undefined) => {
    if (!file) return
    setUploadingImage(true)
    setBanner(null)
    try {
      const publicUrl = await uploadMediaFile(file)
      setPostForm((prev) => ({ ...prev, cover_image: publicUrl }))
      setBanner({ type: 'success', text: 'Cover image uploaded to Supabase Storage.' })
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Image upload failed.',
      })
    } finally {
      setUploadingImage(false)
    }
  }

  const handleSavePost = async (e: FormEvent) => {
    e.preventDefault()
    if (savingPost) return
    setSavingPost(true)
    setBanner(null)
    try {
      const resolvedSlug = postForm.slug.trim() || slugify(postForm.title)
      await savePostAdmin({
        id: postForm.id || undefined,
        title: postForm.title,
        slug: resolvedSlug,
        category: postForm.category,
        excerpt: postForm.excerpt,
        content: postForm.content,
        cover_image: postForm.cover_image,
        published: postForm.published,
        featured: postForm.featured,
      })
      setPostForm(EMPTY_POST_FORM)
      setSlugTouched(false)
      setBanner({
        type: 'success',
        text: postForm.id ? 'Post updated.' : 'New post created.',
      })
      await loadAll()
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save post.',
      })
    } finally {
      setSavingPost(false)
    }
  }

  const handleEditPost = (post: PostRecord) => {
    setPostForm({
      id: post.id,
      title: post.title,
      slug: post.slug,
      category: post.category,
      excerpt: post.excerpt,
      content: post.content,
      cover_image: post.cover_image,
      published: post.published,
      featured: post.featured,
    })
    setSlugTouched(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDeletePost = async (post: PostRecord) => {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) return
    setBanner(null)
    try {
      await deletePostAdmin(post.id)
      if (postForm.id === post.id) {
        setPostForm(EMPTY_POST_FORM)
        setSlugTouched(false)
      }
      setBanner({ type: 'success', text: 'Post deleted.' })
      await loadAll()
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete post.',
      })
    }
  }

  /* ----------------------------- Service actions ----------------------------- */
  const handleSaveService = async (e: FormEvent) => {
    e.preventDefault()
    if (savingService) return
    setSavingService(true)
    setBanner(null)
    try {
      const features = serviceForm.featuresText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)

      await saveServiceAdmin({
        id: serviceForm.id || undefined,
        title: serviceForm.title,
        category: serviceForm.category,
        price_text: serviceForm.price_text,
        description: serviceForm.description,
        features,
        sort_order: Number(serviceForm.sort_order) || 1,
        featured: serviceForm.featured,
      })
      setServiceForm({ ...EMPTY_SERVICE_FORM, sort_order: services.length + 1 })
      setBanner({
        type: 'success',
        text: serviceForm.id ? 'Service package updated.' : 'New service package created.',
      })
      await loadAll()
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save service.',
      })
    } finally {
      setSavingService(false)
    }
  }

  const handleEditService = (service: ServiceRecord) => {
    setServiceForm({
      id: service.id,
      title: service.title,
      category: service.category,
      price_text: service.price_text,
      description: service.description,
      featuresText: service.features.join('\n'),
      sort_order: service.sort_order,
      featured: service.featured,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDeleteService = async (service: ServiceRecord) => {
    if (!window.confirm(`Delete "${service.title}"?`)) return
    setBanner(null)
    try {
      await deleteServiceAdmin(service.id)
      if (serviceForm.id === service.id) setServiceForm(EMPTY_SERVICE_FORM)
      setBanner({ type: 'success', text: 'Service deleted.' })
      await loadAll()
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete service.',
      })
    }
  }

  /* -------------------------- Featured Work actions -------------------------- */
  const handleWorkImageUpload = async (file: File | undefined) => {
    if (!file) return
    setUploadingWorkImage(true)
    setBanner(null)
    try {
      const publicUrl = await uploadMediaFile(file, 'works')
      setWorkForm((prev) => ({ ...prev, image_url: publicUrl }))
      setBanner({ type: 'success', text: 'Preview image uploaded to Supabase Storage.' })
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Preview image upload failed.',
      })
    } finally {
      setUploadingWorkImage(false)
    }
  }

  const handleSaveWork = async (e: FormEvent) => {
    e.preventDefault()
    if (savingWork) return
    setSavingWork(true)
    setBanner(null)
    try {
      await saveWorkAdmin({
        id: workForm.id || undefined,
        category: workForm.category,
        title: workForm.title,
        description: workForm.description,
        image_url: workForm.image_url || null,
        metric_primary: workForm.metric_primary,
        metric_secondary: workForm.metric_secondary,
        project_url: workForm.project_url || null,
        display_order: Number(workForm.display_order) || 0,
        is_published: workForm.is_published,
      })
      setWorkForm({ ...EMPTY_WORK_FORM, display_order: works.length + 1 })
      setBanner({
        type: 'success',
        text: workForm.id ? 'Featured work updated.' : 'Featured work added.',
      })
      await loadAll()
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save featured work.',
      })
    } finally {
      setSavingWork(false)
    }
  }

  const handleEditWork = (work: FeaturedWorkRecord) => {
    setWorkForm({
      id: work.id,
      category: work.category,
      title: work.title,
      description: work.description,
      image_url: work.image_url || '',
      metric_primary: work.metric_primary,
      metric_secondary: work.metric_secondary,
      project_url: work.project_url || '',
      display_order: work.display_order,
      is_published: work.is_published,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDeleteWork = async (work: FeaturedWorkRecord) => {
    if (!window.confirm(`Delete "${work.title}"?`)) return
    setBanner(null)
    try {
      await deleteWorkAdmin(work.id)
      if (workForm.id === work.id) setWorkForm(EMPTY_WORK_FORM)
      setBanner({ type: 'success', text: 'Featured work deleted.' })
      await loadAll()
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete featured work.',
      })
    }
  }

  /* ----------------------------- Booking actions ----------------------------- */
  const handleToggleBookingStatus = async (booking: BookingRecord) => {
    const nextStatus = booking.status === 'contacted' ? 'new' : 'contacted'
    setBanner(null)
    try {
      await updateBookingStatusAdmin(booking.id, nextStatus)
      setBookings((prev) => prev.map((b) => (b.id === booking.id ? { ...b, status: nextStatus } : b)))
    } catch (err) {
      setBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update booking status.',
      })
    }
  }

  /* --------------------------- Unconfigured state --------------------------- */
  if (!isSupabaseConfigured) {
    return (
      <section className="bg-surface py-20">
        <Container className="max-w-[620px]">
          <div className="rounded-3xl border border-line bg-white p-8 shadow-card sm:p-10">
            <TechDotsLogo variant="light" layout="horizontal" />
            <h1 className="mt-6 text-[28px] font-bold">Connect Supabase to Unlock Admin</h1>
            <p className="mt-3 text-[15px] leading-relaxed">
              Supabase environment variables are not configured yet. Add{' '}
              <code className="rounded bg-surface px-1.5 py-0.5 text-navy">VITE_SUPABASE_URL</code> and{' '}
              <code className="rounded bg-surface px-1.5 py-0.5 text-navy">VITE_SUPABASE_ANON_KEY</code> to your{' '}
              <code className="rounded bg-surface px-1.5 py-0.5 text-navy">.env</code> file, run{' '}
              <code className="rounded bg-surface px-1.5 py-0.5 text-navy">supabase_schema.sql</code> in Supabase SQL
              Editor, and create an admin user in Supabase Auth.
            </p>
            <Button href="/" className="mt-6">
              Back to Home
            </Button>
          </div>
        </Container>
      </section>
    )
  }

  /* ------------------------------ Loading auth ------------------------------ */
  if (authLoading) {
    return (
      <section className="bg-surface py-28">
        <Container className="flex justify-center">
          <Loader2 className="size-7 animate-spin text-brand" />
        </Container>
      </section>
    )
  }

  /* ------------------------------- Login gate ------------------------------- */
  if (!session) {
    return (
      <section className="relative overflow-hidden bg-surface py-20 lg:py-28">
        <div
          aria-hidden
          className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_80%_at_50%_0%,black,transparent_80%)]"
        />
        <Container className="relative max-w-[460px]">
          <div className="rounded-3xl border border-line bg-white p-8 shadow-card sm:p-10">
            <TechDotsLogo variant="light" layout="horizontal" />
            <h1 className="mt-6 text-[26px] font-bold tracking-[-0.025em]">Admin Sign In</h1>
            <p className="mt-2 text-[14px] text-body">
              Sign in with your Tech Dots Supabase Auth account to manage posts, services, and bookings.
            </p>

            <form onSubmit={handleLogin} className="mt-7 space-y-4">
              <div>
                <label htmlFor="admin-email" className="mb-1.5 block text-[13px] font-medium text-navy">
                  Email Address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@techdotsagency.com"
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="mb-1.5 block text-[13px] font-medium text-navy">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={inputCls}
                />
              </div>

              {authError && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700">
                  {authError}
                </p>
              )}

              <Button type="submit" className="mt-2 w-full">
                {signingIn ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>
          </div>
        </Container>
      </section>
    )
  }

  /* ----------------------------- Authenticated UI ----------------------------- */
  const newBookingsCount = bookings.filter((b) => b.status === 'new').length

  return (
    <section className="min-h-[75vh] bg-surface py-12 lg:py-16">
      <Container>
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-8 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Admin Panel</Eyebrow>
            <h1 className="mt-3 text-[28px] font-bold tracking-[-0.03em] sm:text-[34px]">
              Tech Dots Content & Leads
            </h1>
            <p className="mt-1 text-[14px] text-body">Signed in as {session.user.email}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" size="sm" onClick={loadAll}>
              <RefreshCw className={loadingData ? 'animate-spin' : ''} />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
          {(
            [
              { id: 'posts', label: `Blog Posts (${posts.length})`, Icon: FileText },
              { id: 'services', label: `Services & Pricing (${services.length})`, Icon: Briefcase },
              { id: 'works', label: `Featured Work (${works.length})`, Icon: Layers },
              {
                id: 'bookings',
                label: `Bookings / Leads (${bookings.length}${newBookingsCount ? ` · ${newBookingsCount} new` : ''})`,
                Icon: Inbox,
              },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = tab === id
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(id)}
                className={`inline-flex h-10 items-center gap-2 rounded-full px-5 text-[14px] font-medium transition ${
                  active
                    ? 'bg-brand text-white shadow-brand'
                    : 'border border-line bg-white text-body hover:border-brand/40 hover:text-brand'
                }`}
              >
                <Icon className="size-4" />
                {label}
              </button>
            )
          })}
        </div>

        {banner && (
          <div
            className={`mt-6 rounded-2xl border px-5 py-3.5 text-[14px] font-medium ${
              banner.type === 'success'
                ? 'border-brand/25 bg-brand-soft text-brand'
                : 'border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {banner.text}
          </div>
        )}

        {/* TAB 1: BLOG POSTS */}
        {tab === 'posts' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSavePost}
              className="rounded-2xl border border-line bg-white p-6 shadow-card lg:col-span-5 lg:p-7"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[20px] font-bold">
                  {postForm.id ? 'Edit Article' : 'New Article'}
                </h2>
                {postForm.id && (
                  <button
                    type="button"
                    onClick={() => {
                      setPostForm(EMPTY_POST_FORM)
                      setSlugTouched(false)
                    }}
                    className="text-[13px] font-semibold text-brand hover:underline"
                  >
                    + Create new
                  </button>
                )}
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">Title</label>
                  <input
                    required
                    value={postForm.title}
                    onChange={(e) => {
                      const title = e.target.value
                      setPostForm((prev) => ({
                        ...prev,
                        title,
                        slug: slugTouched ? prev.slug : slugify(title),
                      }))
                    }}
                    placeholder="Article headline"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">Slug</label>
                  <input
                    required
                    value={postForm.slug}
                    onChange={(e) => {
                      setSlugTouched(true)
                      setPostForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))
                    }}
                    placeholder="url-friendly-slug"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">Category</label>
                  <input
                    required
                    list="post-categories"
                    value={postForm.category}
                    onChange={(e) => setPostForm((prev) => ({ ...prev, category: e.target.value }))}
                    placeholder="e.g. Digital Marketing"
                    className={inputCls}
                  />
                  <datalist id="post-categories">
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">Cover Image</label>
                  <div className="flex gap-2">
                    <input
                      value={postForm.cover_image}
                      onChange={(e) => setPostForm((prev) => ({ ...prev, cover_image: e.target.value }))}
                      placeholder="/images/ai-marketing.jpg or uploaded URL"
                      className={inputCls}
                    />
                    <label className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 text-[13px] font-semibold text-navy transition hover:border-brand/50 hover:text-brand">
                      {uploadingImage ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
                      Upload
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        disabled={uploadingImage}
                        onChange={(e) => {
                          handleImageUpload(e.target.files?.[0])
                          e.target.value = ''
                        }}
                      />
                    </label>
                  </div>
                  {postForm.cover_image && (
                    <div className="mt-2.5 aspect-video overflow-hidden rounded-xl border border-line bg-surface">
                      <img src={postForm.cover_image} alt="" className="size-full object-cover" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">Excerpt</label>
                  <textarea
                    required
                    rows={2}
                    value={postForm.excerpt}
                    onChange={(e) => setPostForm((prev) => ({ ...prev, excerpt: e.target.value }))}
                    placeholder="Short 1-2 sentence summary shown on blog cards"
                    className={textareaCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">
                    Content <span className="font-normal text-muted">(supports ## Heading, - Bullet, &gt; Quote)</span>
                  </label>
                  <textarea
                    required
                    rows={7}
                    value={postForm.content}
                    onChange={(e) => setPostForm((prev) => ({ ...prev, content: e.target.value }))}
                    placeholder={'## Section heading\n\nWrite your article paragraphs here...\n\n- Key bullet point'}
                    className={textareaCls}
                  />
                </div>

                <div className="flex flex-wrap gap-5 pt-1">
                  <label className="inline-flex items-center gap-2 text-[14px] font-medium text-navy">
                    <input
                      type="checkbox"
                      checked={postForm.published}
                      onChange={(e) => setPostForm((prev) => ({ ...prev, published: e.target.checked }))}
                      className="size-4 rounded accent-brand"
                    />
                    Published
                  </label>
                  <label className="inline-flex items-center gap-2 text-[14px] font-medium text-navy">
                    <input
                      type="checkbox"
                      checked={postForm.featured}
                      onChange={(e) => setPostForm((prev) => ({ ...prev, featured: e.target.checked }))}
                      className="size-4 rounded accent-brand"
                    />
                    Featured article
                  </label>
                </div>

                <Button type="submit" className="w-full">
                  <Plus className="size-4" />
                  {savingPost ? 'Saving...' : postForm.id ? 'Update Post' : 'Publish Post'}
                </Button>
              </div>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {posts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-line bg-white p-12 text-center">
                  <p className="font-display text-[17px] font-bold text-navy">No posts in database yet</p>
                  <p className="mt-1 text-[14px] text-body">
                    Create your first post on the left or run the starter seed SQL in Supabase.
                  </p>
                </div>
              ) : (
                posts.map((post) => (
                  <div
                    key={post.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-5 transition hover:shadow-card sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <img
                        src={post.cover_image || '/images/ai-marketing.jpg'}
                        alt=""
                        className="size-16 shrink-0 rounded-xl border border-line bg-surface object-cover"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <CategoryTag>{post.category}</CategoryTag>
                          <span
                            className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                              post.published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {post.published ? 'Published' : 'Draft'}
                          </span>
                          {post.featured && (
                            <span className="rounded-md bg-accent/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-700">
                              Featured
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1.5 truncate text-[16px] font-bold text-navy">{post.title}</h3>
                        <p className="truncate text-[13px] text-muted">/blog/{post.slug}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <a
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="grid size-9 place-items-center rounded-lg border border-line text-body transition hover:border-brand hover:text-brand"
                        aria-label={`View ${post.title}`}
                      >
                        <ExternalLink className="size-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleEditPost(post)}
                        className="grid size-9 place-items-center rounded-lg border border-line text-body transition hover:border-brand hover:text-brand"
                        aria-label={`Edit ${post.title}`}
                      >
                        <Pencil className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePost(post)}
                        className="grid size-9 place-items-center rounded-lg border border-line text-body transition hover:border-red-300 hover:text-red-600"
                        aria-label={`Delete ${post.title}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 2: SERVICES & PRICING */}
        {tab === 'services' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSaveService}
              className="rounded-2xl border border-line bg-white p-6 shadow-card lg:col-span-5 lg:p-7"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[20px] font-bold">
                  {serviceForm.id ? 'Edit Service Package' : 'New Service Package'}
                </h2>
                {serviceForm.id && (
                  <button
                    type="button"
                    onClick={() => setServiceForm(EMPTY_SERVICE_FORM)}
                    className="text-[13px] font-semibold text-brand hover:underline"
                  >
                    + Create new
                  </button>
                )}
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">Service Title</label>
                  <input
                    required
                    value={serviceForm.title}
                    onChange={(e) => setServiceForm((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. Performance Marketing"
                    className={inputCls}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-medium text-navy">Category</label>
                    <input
                      required
                      value={serviceForm.category}
                      onChange={(e) => setServiceForm((prev) => ({ ...prev, category: e.target.value }))}
                      placeholder="Performance Marketing"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-medium text-navy">Price Label</label>
                    <input
                      value={serviceForm.price_text}
                      onChange={(e) => setServiceForm((prev) => ({ ...prev, price_text: e.target.value }))}
                      placeholder="e.g. ৳18,000 / mo"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">Description</label>
                  <textarea
                    required
                    rows={3}
                    value={serviceForm.description}
                    onChange={(e) => setServiceForm((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Brief description of what this package achieves"
                    className={textareaCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">
                    Included Features <span className="font-normal text-muted">(one per line)</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={serviceForm.featuresText}
                    onChange={(e) => setServiceForm((prev) => ({ ...prev, featuresText: e.target.value }))}
                    placeholder={'Meta & Facebook Ads\nPPC Campaigns\nConversion Rate Optimization'}
                    className={textareaCls}
                  />
                </div>

                <div className="grid grid-cols-2 items-center gap-4">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-medium text-navy">Sort Order</label>
                    <input
                      type="number"
                      min={1}
                      value={serviceForm.sort_order}
                      onChange={(e) =>
                        setServiceForm((prev) => ({ ...prev, sort_order: Number(e.target.value) || 1 }))
                      }
                      className={inputCls}
                    />
                  </div>
                  <label className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-navy">
                    <input
                      type="checkbox"
                      checked={serviceForm.featured}
                      onChange={(e) => setServiceForm((prev) => ({ ...prev, featured: e.target.checked }))}
                      className="size-4 rounded accent-brand"
                    />
                    Featured
                  </label>
                </div>

                <Button type="submit" className="w-full">
                  <Plus className="size-4" />
                  {savingService ? 'Saving...' : serviceForm.id ? 'Update Service' : 'Save Service'}
                </Button>
              </div>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {services.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-line bg-white p-12 text-center">
                  <p className="font-display text-[17px] font-bold text-navy">No services in database yet</p>
                  <p className="mt-1 text-[14px] text-body">
                    Add services on the left or run the starter seed SQL in Supabase.
                  </p>
                </div>
              ) : (
                services.map((service) => (
                  <div
                    key={service.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-5 transition hover:shadow-card sm:flex-row sm:items-start"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <CategoryTag>{service.category}</CategoryTag>
                        {service.price_text && (
                          <span className="rounded-md bg-accent/10 px-2 py-0.5 text-[12px] font-semibold text-cyan-700">
                            {service.price_text}
                          </span>
                        )}
                        <span className="text-[12px] text-muted">Order #{service.sort_order}</span>
                      </div>
                      <h3 className="mt-2 text-[17px] font-bold text-navy">{service.title}</h3>
                      <p className="mt-1 text-[14px] text-body">{service.description}</p>
                      <p className="mt-2 text-[12px] text-muted">{service.features.join(' · ')}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditService(service)}
                        className="grid size-9 place-items-center rounded-lg border border-line text-body transition hover:border-brand hover:text-brand"
                        aria-label={`Edit ${service.title}`}
                      >
                        <Pencil className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteService(service)}
                        className="grid size-9 place-items-center rounded-lg border border-line text-body transition hover:border-red-300 hover:text-red-600"
                        aria-label={`Delete ${service.title}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: FEATURED WORK */}
        {tab === 'works' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSaveWork}
              className="rounded-2xl border border-line bg-white p-6 shadow-card lg:col-span-5 lg:p-7"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[20px] font-bold">
                  {workForm.id ? 'Edit Featured Work' : 'New Featured Work'}
                </h2>
                {workForm.id && (
                  <button
                    type="button"
                    onClick={() => setWorkForm(EMPTY_WORK_FORM)}
                    className="text-[13px] font-semibold text-brand hover:underline"
                  >
                    + Create new
                  </button>
                )}
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">Title</label>
                  <input
                    required
                    value={workForm.title}
                    onChange={(e) => setWorkForm((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. D2C fashion store rebuilt for mobile sales"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">Category</label>
                  <input
                    required
                    list="work-categories"
                    value={workForm.category}
                    onChange={(e) => setWorkForm((prev) => ({ ...prev, category: e.target.value }))}
                    placeholder="e.g. E-Commerce Storefront"
                    className={inputCls}
                  />
                  <datalist id="work-categories">
                    <option value="E-Commerce Storefront" />
                    <option value="High-Converting Landing Page" />
                    <option value="Meta Ads Lead-Gen Case Study" />
                    <option value="SEO & Growth Campaign" />
                  </datalist>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">Description</label>
                  <textarea
                    required
                    rows={3}
                    value={workForm.description}
                    onChange={(e) => setWorkForm((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Short summary of the project and business goal"
                    className={textareaCls}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-medium text-navy">Primary Metric</label>
                    <input
                      value={workForm.metric_primary}
                      onChange={(e) => setWorkForm((prev) => ({ ...prev, metric_primary: e.target.value }))}
                      placeholder="e.g. +180% Online Sales"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-medium text-navy">Secondary Metric</label>
                    <input
                      value={workForm.metric_secondary}
                      onChange={(e) => setWorkForm((prev) => ({ ...prev, metric_secondary: e.target.value }))}
                      placeholder="e.g. 1.9s Load Time"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">
                    Preview Image <span className="font-normal text-muted">(optional — uses built-in mockup if empty)</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={workForm.image_url}
                      onChange={(e) => setWorkForm((prev) => ({ ...prev, image_url: e.target.value }))}
                      placeholder="Paste URL or upload image"
                      className={inputCls}
                    />
                    <label className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 text-[13px] font-semibold text-navy transition hover:border-brand/50 hover:text-brand">
                      {uploadingWorkImage ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
                      Upload
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        disabled={uploadingWorkImage}
                        onChange={(e) => {
                          handleWorkImageUpload(e.target.files?.[0])
                          e.target.value = ''
                        }}
                      />
                    </label>
                  </div>
                  {workForm.image_url && (
                    <div className="mt-2.5">
                      <div className="aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface">
                        <img src={workForm.image_url} alt="" className="size-full object-cover" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setWorkForm((prev) => ({ ...prev, image_url: '' }))}
                        className="mt-1.5 text-[12px] font-medium text-muted hover:text-navy"
                      >
                        Remove custom image (use mockup)
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-medium text-navy">
                    Project URL <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <input
                    value={workForm.project_url}
                    onChange={(e) => setWorkForm((prev) => ({ ...prev, project_url: e.target.value }))}
                    placeholder="https://example.com"
                    className={inputCls}
                  />
                </div>

                <div className="grid grid-cols-2 items-center gap-4">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-medium text-navy">Display Order</label>
                    <input
                      type="number"
                      min={0}
                      value={workForm.display_order}
                      onChange={(e) =>
                        setWorkForm((prev) => ({ ...prev, display_order: Number(e.target.value) || 0 }))
                      }
                      className={inputCls}
                    />
                  </div>
                  <label className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-navy">
                    <input
                      type="checkbox"
                      checked={workForm.is_published}
                      onChange={(e) => setWorkForm((prev) => ({ ...prev, is_published: e.target.checked }))}
                      className="size-4 rounded accent-brand"
                    />
                    Published
                  </label>
                </div>

                <Button type="submit" className="w-full">
                  <Plus className="size-4" />
                  {savingWork ? 'Saving...' : workForm.id ? 'Update Work' : 'Save Work'}
                </Button>
              </div>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {works.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-line bg-white p-12 text-center">
                  <p className="font-display text-[17px] font-bold text-navy">No featured works in database yet</p>
                  <p className="mt-1 text-[14px] text-body">
                    Add projects on the left or run <code className="rounded bg-surface px-1.5 py-0.5 text-navy">supabase_featured_works.sql</code> in Supabase SQL Editor.
                  </p>
                </div>
              ) : (
                works.map((work) => (
                  <div
                    key={work.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-5 transition hover:shadow-card sm:flex-row sm:items-start"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      {work.image_url ? (
                        <img
                          src={work.image_url}
                          alt=""
                          className="size-16 shrink-0 rounded-xl border border-line bg-surface object-cover"
                        />
                      ) : (
                        <div className="grid size-16 shrink-0 place-items-center rounded-xl border border-line bg-surface text-brand">
                          <Layers className="size-6" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <CategoryTag>{work.category}</CategoryTag>
                          <span
                            className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                              work.is_published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {work.is_published ? 'Published' : 'Draft'}
                          </span>
                          <span className="text-[12px] text-muted">Order #{work.display_order}</span>
                        </div>
                        <h3 className="mt-1.5 text-[16px] font-bold text-navy">{work.title}</h3>
                        <p className="mt-1 text-[14px] text-body">{work.description}</p>
                        {(work.metric_primary || work.metric_secondary) && (
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {work.metric_primary && (
                              <span className="rounded-md bg-brand px-2 py-0.5 text-[11px] font-semibold text-white">
                                {work.metric_primary}
                              </span>
                            )}
                            {work.metric_secondary && (
                              <span className="rounded-md bg-accent/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-700">
                                {work.metric_secondary}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {work.project_url && (
                        <a
                          href={work.project_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="grid size-9 place-items-center rounded-lg border border-line text-body transition hover:border-brand hover:text-brand"
                          aria-label={`Open ${work.title}`}
                        >
                          <ExternalLink className="size-4" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => handleEditWork(work)}
                        className="grid size-9 place-items-center rounded-lg border border-line text-body transition hover:border-brand hover:text-brand"
                        aria-label={`Edit ${work.title}`}
                      >
                        <Pencil className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteWork(work)}
                        className="grid size-9 place-items-center rounded-lg border border-line text-body transition hover:border-red-300 hover:text-red-600"
                        aria-label={`Delete ${work.title}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: BOOKINGS / LEADS */}
        {tab === 'bookings' && (
          <div className="mt-8 space-y-4">
            {bookings.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line bg-white p-14 text-center">
                <Inbox className="mx-auto size-8 text-muted" />
                <p className="mt-4 font-display text-[17px] font-bold text-navy">No consultation requests yet</p>
                <p className="mt-1 text-[14px] text-body">
                  Submissions from the homepage consultation form will appear here automatically.
                </p>
              </div>
            ) : (
              bookings.map((booking) => {
                const waHref = formatWaLink(booking.whatsapp)
                const isContacted = booking.status === 'contacted'
                return (
                  <div
                    key={booking.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-6 transition hover:shadow-card md:flex-row md:items-center"
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-[17px] font-bold text-navy">{booking.name}</h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                            isContacted ? 'bg-emerald-50 text-emerald-700' : 'bg-brand-soft text-brand'
                          }`}
                        >
                          {isContacted ? 'Contacted' : 'New Lead'}
                        </span>
                        <span className="text-[12px] text-muted">{formatDateTime(booking.created_at)}</span>
                      </div>

                      <div className="flex flex-wrap gap-x-5 gap-y-1 text-[14px] text-body">
                        <span>
                          <strong className="font-medium text-navy">Service:</strong> {booking.service}
                        </span>
                        <span>
                          <strong className="font-medium text-navy">WhatsApp:</strong> {booking.whatsapp}
                        </span>
                        <span>
                          <strong className="font-medium text-navy">Business URL:</strong> {booking.business_url}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                      {waHref && (
                        <Button href={waHref} variant="outline" size="sm">
                          <WhatsAppIcon className="text-brand" />
                          WhatsApp
                        </Button>
                      )}
                      <Button
                        variant={isContacted ? 'outline' : 'primary'}
                        size="sm"
                        onClick={() => handleToggleBookingStatus(booking)}
                      >
                        <CheckCircle2 className="size-4" />
                        {isContacted ? 'Mark as New' : 'Mark as Contacted'}
                      </Button>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        )}
      </Container>
    </section>
  )
}
