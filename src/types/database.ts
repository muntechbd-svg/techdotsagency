export interface ServiceRecord {
  id: string
  title: string
  category: string
  description: string
  price_text: string
  features: string[]
  featured: boolean
  sort_order: number
  created_at: string
}

export interface PostRecord {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  cover_image: string
  published: boolean
  featured: boolean
  created_at: string
}

export interface BookingRecord {
  id: string
  name: string
  whatsapp: string
  business_url: string
  service: string
  status: 'new' | 'contacted'
  created_at: string
}

export interface FeaturedWorkRecord {
  id: string
  category: string
  title: string
  description: string
  image_url: string | null
  metric_primary: string
  metric_secondary: string
  project_url: string | null
  display_order: number
  is_published: boolean
  created_at: string
}
