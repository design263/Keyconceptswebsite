import { createPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'
import { serviceSchema, breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { chemicalFaqs } from './content'

export const metadata = createPageMetadata('chemical-manufacturing-erp')

export default function ChemicalErpLayout({ children }) {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: 'Chemical Manufacturing ERP Software',
            description:
              'Custom Odoo-based ERP for chemical manufacturers: formulation control, batch and chlorination process records, lot tracking, QC with COA, and export documents.',
            path: '/chemical-manufacturing-erp',
          }),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Custom ERP Solutions', url: '/custom-erp-solutions' },
            { name: 'Chemical Manufacturing ERP', url: '/chemical-manufacturing-erp' },
          ]),
          faqSchema(chemicalFaqs),
        ]}
      />
      {children}
    </>
  )
}
