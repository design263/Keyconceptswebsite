import { getFaqs } from '@/lib/content-api'
import { FAQSectionClient } from './faq-section-client'

async function FAQSection() {
  const faqs = await getFaqs()

    return <FAQSectionClient faqs={faqs} />
  }

  export { FAQSection }
