import { notFound } from 'next/navigation'
import { CaseStudyDetail } from '@/components/case-study-detail'
import { JsonLd } from '@/components/json-ld'
import { createPageMetadata } from '@/lib/seo'
import { articleSchema, breadcrumbSchema } from '@/lib/structured-data'
import { getCaseStudyBySlug } from '@/lib/content-api'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const caseStudy = await getCaseStudyBySlug(slug)

  if (!caseStudy) {
    return {
      title: 'Case Study Not Found',
      description: 'The case study you are looking for does not exist.',
    }
  }

  const keywords = [
    ...caseStudy.metrics.map((metric) => metric.label),
    caseStudy.industry,
    'case study',
    'success story',
  ].join(', ')

  return createPageMetadata('insights-case-studies', {
    title: `${caseStudy.title} Case Study`,
    description: caseStudy.challenge,
    path: `/insights/case-studies/${slug}`,
    type: 'article',
    image: caseStudy.image,
    keywords,
  })
}

export default async function CaseStudyDetailPage({ params }) {
  const { slug } = await params
  const caseStudy = await getCaseStudyBySlug(slug)

  if (!caseStudy) {
    notFound()
  }

  return (
    <>
      <JsonLd
        data={[
          articleSchema(caseStudy, slug),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Case Studies', url: '/insights/case-studies' },
            { name: caseStudy.title, url: `/insights/case-studies/${slug}` },
          ]),
        ]}
      />
      <CaseStudyDetail caseStudy={caseStudy} />
    </>
  )
}
