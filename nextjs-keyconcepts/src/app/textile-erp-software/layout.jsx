import { createPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { serviceSchema, breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { textileFaqs } from './content'

export const metadata = createPageMetadata('textile-erp-software')

export default function TextileErpLayout({ children }) {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: 'AI-Powered Textile ERP Software',
            description:
              'AI-powered textile ERP for Surat weavers, processors and traders: yarn and grey stock, job work, dyeing and processing, orders, dispatch and accounts in one system.',
            path: '/textile-erp-software',
          }),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Custom ERP Solutions', url: '/custom-erp-solutions' },
            { name: 'Textile ERP Software', url: '/textile-erp-software' },
          ]),
          faqSchema(textileFaqs),
        ]}
      />
      {children}
    </>
  )
}
