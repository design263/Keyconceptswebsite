import { endpoints, api } from '@/lib/api'
import { caseStudies as fallbackCaseStudies } from '@/data/case-studies'
import { blogPosts as fallbackBlogPosts } from '@/data/blog-posts'

async function fetchContent(path, { revalidate, cache = 'no-store' } = {}) {
  try {
    const response = await fetch(`${api.baseUrl}${path}`, {
      cache,
      ...(typeof revalidate === 'number' ? { next: { revalidate } } : {}),
    })

    if (!response.ok) {
      if (response.status === 404) return null
      console.error(`Content API ${path} failed: ${response.status}`)
      return null
    }

    return response.json()
  } catch (error) {
    // Incomplete API TLS chain → UNABLE_TO_VERIFY_LEAF_SIGNATURE in Node SSR
    if (process.env.NODE_ENV === 'development') {
      console.warn(
        `Content API ${path} unreachable:`,
        error?.cause?.code || error.message
      )
    }
    return null
  }
}

const formatDate = (value) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function normalizeBlogPost(post) {
  if (!post) return null

  return {
    ...post,
    id: post._id || post.id,
    content: post.contentHtml || post.content || '',
    date: formatDate(post.publishedAt || post.updatedAt || post.createdAt),
    tags: Array.isArray(post.tags) ? post.tags : [],
    featured: Boolean(post.featured),
  }
}

export function normalizeCaseStudy(caseStudy) {
  if (!caseStudy) return null

  return {
    ...caseStudy,
    id: caseStudy._id || caseStudy.id,
    metrics: Array.isArray(caseStudy.metrics) ? caseStudy.metrics : [],
    featured: Boolean(caseStudy.featured),
  }
}

const fallbackTestimonials = [
  {
    id: 'fallback-1',
    name: 'Paresh Chaudhari',
    role: 'CEO - Nobletex Industries Ltd.',
    content:
      "Working with Key Concepts was genuinely refreshing. Their team is cooperative, communicative, and actually understands what you're trying to achieve - not just what you've asked for. They delivered beyond our expectations.",
    rating: 5,
    company: 'Nobletex Industries Ltd.',
    image: '/images/nobletex.jpg',
  },
  {
    id: 'fallback-2',
    name: 'Municipal School Board',
    role: 'Administrative Officer',
    content:
      'We would like to express our sincere appreciation to the Key Concepts team for their excellent efforts in successfully completing our project. We particularly admire their commitment to prompt, flawless quality deliverables.',
    rating: 5,
    company: 'Municipal School Board',
    image: '/images/Municipal-School-Board.jpg',
  },
  {
    id: 'fallback-3',
    name: 'Jitendra Desai',
    role: 'President and Chief Innovist',
    content:
      "Young, smart, high-energy team doing genuinely great work. Their attitude and intentions are excellent — keep advancing with confidence! It's rare to find a team this driven and genuinely passionate about what they build.",
    rating: 5,
    company: 'Innovaam inc',
  },
  {
    id: 'fallback-4',
    name: 'Pooja Parekh',
    role: 'Media Manager - Intstu Aspirations',
    content:
      "We've used Key Concepts for everything - ERP, web catalogue, and all our IT needs. As a construction business moving entirely to technology, they've been an invaluable partner. Problems are resolved fast. Service is outstanding. I'd recommend them to everyone in my network without hesitation.",
    rating: 5,
    company: 'Green Group Developers',
    image: '/images/Intstu-aspirations.jpg',
  },
]

export function normalizeTestimonial(item) {
  if (!item) return null

  return {
    ...item,
    id: item._id || item.id,
    rating: Math.min(5, Math.max(1, Number(item.rating) || 5)),
  }
}

const fallbackFaqs = [
  {
    id: 'faq-1',
    question: 'What does Key Concepts specialise in?',
    answer:
      'Key Concepts specialises in AI-native product engineering, custom software development, enterprise automation, ERP solutions, and digital product development. We work with businesses to build, modernise, and scale software systems.',
  },
  {
    id: 'faq-2',
    question: 'How can Key Concepts help businesses adopt AI?',
    answer:
      'We help businesses identify practical AI opportunities and integrate AI into existing or new software systems. This includes workflow automation, document intelligence, AI-powered features, and business process optimisation.',
  },
  {
    id: 'faq-3',
    question: 'Does Key Concepts build complete SaaS products?',
    answer:
      'Yes. Key Concepts can support the SaaS product lifecycle from product discovery and UX to engineering, AI integration, deployment, maintenance, and ongoing improvements.',
  },
  {
    id: 'faq-4',
    question: 'Can Key Concepts modernise an existing legacy application?',
    answer:
      'Yes. We can assess existing applications, identify modernisation opportunities, and incrementally improve architecture, technology, performance, and maintainability while considering existing business processes.',
  },
  {
    id: 'faq-5',
    question: 'Do you develop custom ERP and enterprise systems?',
    answer:
      'Yes. We develop custom ERP and enterprise software tailored to specific business processes, integrations, workflows, reporting, and operational requirements.',
  },
  {
    id: 'faq-6',
    question: 'Can Key Concepts work as our long-term product engineering team?',
    answer:
      'Yes. We can work as an extended product engineering partner, supporting ongoing development, maintenance, enhancements, technology upgrades, and product scaling.',
  },
  {
    id: 'faq-7',
    question: 'Which industries does Key Concepts have experience in?',
    answer:
      'Our experience spans areas including insurance and regtech, manufacturing, real estate and infrastructure, SaaS and technology, financial services, sports and recreation, legal technology, and trade and commerce.',
  },
  {
    id: 'faq-8',
    question: 'Where is Key Concepts located and do you work with global clients?',
    answer:
      'Key Concepts Innovations Pvt. Ltd. is based in Surat, Gujarat, India, and works with startups and enterprises across India and global markets. We partner with clients worldwide on software, SaaS, AI, ERP, and digital product development initiatives.',
  },
]

export function normalizeFaq(item) {
  if (!item) return null

  return {
    ...item,
    id: item._id || item.id,
  }
}

export async function getBlogPosts() {
  const response = await fetchContent(`${endpoints.BLOGS}?limit=100&sort=-publishedAt`)
  const list = Array.isArray(response) ? response : response?.data || []
  const normalized = list.map(normalizeBlogPost).filter(Boolean)
  return normalized.length > 0 ? normalized : fallbackBlogPosts
}

export function getBlogPostBySlug(slug) {
  // If slug is not found from API, check fallback
  return getBlogPosts().then((posts) => posts.find((post) => post.slug === slug) ?? null)
}

export async function getFeaturedBlogPost() {
  const posts = await getBlogPosts()
  return posts.find((post) => post.featured) ?? posts[0] ?? null
}

export async function getRegularBlogPosts() {
  const posts = await getBlogPosts()
  const featured = posts.find((post) => post.featured) ?? posts[0]
  return featured ? posts.filter((post) => post.id !== featured.id) : posts
}

export async function getCaseStudies() {
  const response = await fetchContent(`${endpoints.CASE_STUDIES}?limit=100&sort=-publishedAt`)
  const list = Array.isArray(response) ? response : response?.data || []
  const normalized = list.map(normalizeCaseStudy).filter(Boolean)
  return normalized.length > 0 ? normalized : fallbackCaseStudies
}

export function getCaseStudyBySlug(slug) {
  return getCaseStudies().then((studies) => studies.find((study) => study.slug === slug) ?? null)
}

export async function getFeaturedCaseStudy() {
  const caseStudies = await getCaseStudies()
  return caseStudies.find((item) => item.featured) ?? caseStudies[0] ?? null
}

export async function getRegularCaseStudies() {
  const caseStudies = await getCaseStudies()
  const featured = caseStudies.find((item) => item.featured) ?? caseStudies[0]
  return featured ? caseStudies.filter((item) => item.id !== featured.id) : caseStudies
}

export async function getTestimonials() {
  const response = await fetchContent(`${endpoints.TESTIMONIALS}?limit=100&sort=${encodeURIComponent('order -createdAt')}`)
  const list = Array.isArray(response) ? response : response?.data || []
  const normalized = list.map(normalizeTestimonial).filter(Boolean)
  return normalized.length > 0 ? normalized : fallbackTestimonials
}

export async function getFaqs() {
  const response = await fetchContent(`${endpoints.FAQS}?limit=100&sort=${encodeURIComponent('order -createdAt')}`)
  const list = Array.isArray(response) ? response : response?.data || []
  const normalized = list.map(normalizeFaq).filter(Boolean)
  return normalized.length > 0 ? normalized : fallbackFaqs
}
