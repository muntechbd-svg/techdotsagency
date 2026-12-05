import { POSTS, toPost, type Post } from '@/data/posts'
import { DEMO_SERVICES } from '@/data/services'
import { DEMO_FEATURED_WORKS } from '@/data/works'
import { supabase } from '@/lib/supabase'
import type { BookingRecord, FeaturedWorkRecord, PostRecord, ServiceRecord } from '@/types/database'

export async function fetchServices(): Promise<{ data: ServiceRecord[]; fromDb: boolean }> {
  if (!supabase) return { data: DEMO_SERVICES, fromDb: false }

  const { data, error } = await supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })

  if (error || !data || data.length === 0) {
    return { data: DEMO_SERVICES, fromDb: false }
  }

  return { data: data as ServiceRecord[], fromDb: true }
}

export async function fetchPublishedPosts(): Promise<{ data: Post[]; fromDb: boolean }> {
  if (!supabase) return { data: POSTS, fromDb: false }

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })

  if (error || !data || data.length === 0) {
    return { data: POSTS, fromDb: false }
  }

  return { data: (data as PostRecord[]).map(toPost), fromDb: true }
}

export async function fetchPostBySlug(slug: string): Promise<Post | null> {
  if (supabase) {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle()

    if (!error && data) {
      return toPost(data as PostRecord)
    }
  }

  return POSTS.find((p) => p.slug === slug) ?? null
}

export async function fetchPublishedWorks(): Promise<{ data: FeaturedWorkRecord[]; fromDb: boolean }> {
  if (!supabase) return { data: DEMO_FEATURED_WORKS, fromDb: false }

  const { data, error } = await supabase
    .from('featured_works')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true })

  if (error || !data || data.length === 0) {
    return { data: DEMO_FEATURED_WORKS, fromDb: false }
  }

  return { data: data as FeaturedWorkRecord[], fromDb: true }
}

export async function createBooking(payload: {
  name: string
  whatsapp: string
  business_url: string
  service: string
}): Promise<void> {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured yet. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.',
    )
  }

  const { error } = await supabase.from('bookings').insert([
    {
      name: payload.name.trim(),
      whatsapp: payload.whatsapp.trim(),
      business_url: payload.business_url.trim(),
      service: payload.service.trim(),
      status: 'new',
    },
  ])

  if (error) {
    throw new Error(error.message || 'Could not submit your request. Please try again.')
  }
}

/* -------------------------------------------------------------------------- */
/*                                 Admin APIs                                 */
/* -------------------------------------------------------------------------- */

export async function fetchAllPostsAdmin(): Promise<PostRecord[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return (data ?? []) as PostRecord[]
}

export async function savePostAdmin(
  payload: Omit<PostRecord, 'id' | 'created_at'> & { id?: string },
): Promise<PostRecord> {
  if (!supabase) throw new Error('Supabase is not configured.')

  const record = {
    slug: payload.slug.trim(),
    title: payload.title.trim(),
    excerpt: payload.excerpt.trim(),
    content: payload.content,
    category: payload.category.trim(),
    cover_image: payload.cover_image.trim() || '/images/ai-marketing.jpg',
    published: payload.published,
    featured: payload.featured,
  }

  if (payload.id) {
    const { data, error } = await supabase
      .from('posts')
      .update(record)
      .eq('id', payload.id)
      .select('*')
      .single()
    if (error) throw new Error(error.message)
    return data as PostRecord
  }

  const { data, error } = await supabase.from('posts').insert([record]).select('*').single()
  if (error) throw new Error(error.message)
  return data as PostRecord
}

export async function deletePostAdmin(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase.from('posts').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

export async function uploadMediaFile(file: File, folder: 'posts' | 'works' = 'posts'): Promise<string> {
  if (!supabase) throw new Error('Supabase is not configured.')

  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
  const baseName = file.name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-')
    .slice(0, 40)
  const filePath = `${folder}/${Date.now()}-${baseName || 'image'}.${ext}`

  const { error } = await supabase.storage.from('media').upload(filePath, file, {
    cacheControl: '3600',
    upsert: false,
  })
  if (error) throw new Error(error.message)

  const { data } = supabase.storage.from('media').getPublicUrl(filePath)
  return data.publicUrl
}

export async function fetchAllServicesAdmin(): Promise<ServiceRecord[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })
  if (error) throw new Error(error.message)
  return (data ?? []) as ServiceRecord[]
}

export async function saveServiceAdmin(
  payload: Omit<ServiceRecord, 'id' | 'created_at'> & { id?: string },
): Promise<ServiceRecord> {
  if (!supabase) throw new Error('Supabase is not configured.')

  const record = {
    title: payload.title.trim(),
    category: payload.category.trim(),
    description: payload.description.trim(),
    price_text: payload.price_text.trim(),
    features: payload.features.map((f) => f.trim()).filter(Boolean),
    featured: payload.featured,
    sort_order: Number.isFinite(payload.sort_order) ? payload.sort_order : 1,
  }

  if (payload.id) {
    const { data, error } = await supabase
      .from('services')
      .update(record)
      .eq('id', payload.id)
      .select('*')
      .single()
    if (error) throw new Error(error.message)
    return data as ServiceRecord
  }

  const { data, error } = await supabase.from('services').insert([record]).select('*').single()
  if (error) throw new Error(error.message)
  return data as ServiceRecord
}

export async function deleteServiceAdmin(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase.from('services').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

export async function fetchAllWorksAdmin(): Promise<FeaturedWorkRecord[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('featured_works')
    .select('*')
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return (data ?? []) as FeaturedWorkRecord[]
}

export async function saveWorkAdmin(
  payload: Omit<FeaturedWorkRecord, 'id' | 'created_at'> & { id?: string },
): Promise<FeaturedWorkRecord> {
  if (!supabase) throw new Error('Supabase is not configured.')

  const record = {
    category: payload.category.trim(),
    title: payload.title.trim(),
    description: payload.description.trim(),
    image_url: payload.image_url?.trim() || null,
    metric_primary: payload.metric_primary.trim(),
    metric_secondary: payload.metric_secondary.trim(),
    project_url: payload.project_url?.trim() || null,
    display_order: Number.isFinite(payload.display_order) ? payload.display_order : 0,
    is_published: payload.is_published,
  }

  if (payload.id) {
    const { data, error } = await supabase
      .from('featured_works')
      .update(record)
      .eq('id', payload.id)
      .select('*')
      .single()
    if (error) throw new Error(error.message)
    return data as FeaturedWorkRecord
  }

  const { data, error } = await supabase.from('featured_works').insert([record]).select('*').single()
  if (error) throw new Error(error.message)
  return data as FeaturedWorkRecord
}

export async function deleteWorkAdmin(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase.from('featured_works').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

export async function fetchBookingsAdmin(): Promise<BookingRecord[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return (data ?? []) as BookingRecord[]
}

export async function updateBookingStatusAdmin(id: string, status: 'new' | 'contacted'): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase.from('bookings').update({ status }).eq('id', id)
  if (error) throw new Error(error.message)
}
