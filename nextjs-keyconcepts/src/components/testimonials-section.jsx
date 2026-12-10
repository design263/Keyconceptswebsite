import { getTestimonials } from '@/lib/content-api'
import { TestimonialsSectionClient } from './testimonials-section-client'

  async function TestimonialsSection() {
    const testimonials = await getTestimonials()

          return <TestimonialsSectionClient testimonials={testimonials} />
}

  export { TestimonialsSection }
