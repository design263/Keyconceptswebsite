'use client'

import Link from 'next/link'
import LayoutWrapper from '@/components/layout-wrapper'
import { AnimatedH1 } from '@/components/animated-h1'
import { motion } from 'motion/react'
import { useEnquiryModal } from '@/context/enquiry-modal-context'
import { CheckCircle, ArrowRight, Sparkles, ChevronDown } from 'lucide-react'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
}

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <motion.div {...fadeUp} className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
      {eyebrow && (
        <span className="inline-block px-4 py-2 bg-gradient-to-r from-[#f1592a]/10 to-gray-200/10 rounded-full text-xs md:text-sm font-semibold text-[#f1592a] mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-bold mb-4">{title}</h2>
      {intro && <p className="text-md md:text-lg text-gray-600">{intro}</p>}
    </motion.div>
  )
}

/**
 * Shared layout for industry ERP landing pages (textile, chemical, ...).
 * All copy is passed in through `content` so each page stays a plain data file.
 */
export default function IndustryERPPage({ content }) {
  const { openModal } = useEnquiryModal()
  const {
    enquirySource,
    badge,
    h1Lead,
    h1Highlight,
    heroText,
    painTitle,
    painIntro,
    pains,
    modulesTitle,
    modulesIntro,
    modules,
    aiTitle,
    aiIntro,
    aiFeatures,
    proof,
    whyTitle,
    whyPoints,
    faqs,
    ctaTitle,
    ctaText,
    relatedLinks,
  } = content

  return (
    <LayoutWrapper>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative py-20 md:py-32 mt-5 bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-96 h-96 bg-[#f1592a]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-gray-300/20 rounded-full blur-3xl" />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto text-center"
            >
              <span className="inline-flex items-center space-x-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-[#f1592a]/20 shadow-lg mb-8">
                <Sparkles className="text-[#f1592a] w-4 h-4 md:w-5 md:h-5" />
                <span className="text-xs md:text-sm font-medium text-gray-700">{badge}</span>
              </span>
              <AnimatedH1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-5xl font-bold mb-6"
              >
                {h1Lead}{' '}
                <span className="bg-gradient-to-r from-[#f1592a] to-[#ff7a45] bg-clip-text text-transparent">
                  {h1Highlight}
                </span>
              </AnimatedH1>
              <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">{heroText}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.button
                  onClick={() => openModal(enquirySource)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-[80%] sm:w-auto group px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-[#f1592a] to-[#ff7a45] text-white rounded-full shadow-2xl hover:shadow-[#f1592a]/50 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span className="text-sm md:text-md font-semibold">Book a Free ERP Consultation</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </motion.button>
                <a
                  href="#modules"
                  className="w-[80%] sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-white/80 backdrop-blur-sm text-gray-800 rounded-full border-2 border-gray-200 hover:border-[#f1592a] transition-all shadow-lg flex items-center justify-center space-x-2 group"
                >
                  <span className="text-sm md:text-md font-semibold">See the Modules</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Pain points */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="The Problem" title={painTitle} intro={painIntro} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pains.map((pain, i) => (
                <motion.div
                  {...fadeUp}
                  transition={{ delay: i * 0.05 }}
                  key={pain.title}
                  className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
                >
                  <h3 className="text-lg font-bold mb-2">{pain.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{pain.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Modules */}
        <section id="modules" className="py-12 md:py-16 bg-gradient-to-b from-white to-gray-50 scroll-mt-[80px]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="ERP Modules" title={modulesTitle} intro={modulesIntro} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((mod, i) => (
                <motion.div
                  {...fadeUp}
                  transition={{ delay: i * 0.05 }}
                  key={mod.title}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:border-[#f1592a] transition-all"
                >
                  <div className="relative w-12 h-12 mb-4">
                    <div className="w-full h-full bg-gray-100 rounded-xl flex items-center justify-center">
                      <mod.icon className="text-gray-700" size={26} strokeWidth={1.5} />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#f1592a] rounded-full border-2 border-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{mod.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{mod.text}</p>
                  <ul className="space-y-2">
                    {mod.points.map((point) => (
                      <li key={point} className="flex items-start space-x-2">
                        <CheckCircle className="text-[#f1592a] flex-shrink-0 mt-0.5" size={16} />
                        <span className="text-gray-700 text-sm">{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* AI layer */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="AI Inside" title={aiTitle} intro={aiIntro} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {aiFeatures.map((feature, i) => (
                <motion.div
                  {...fadeUp}
                  transition={{ delay: i * 0.05 }}
                  key={feature.title}
                  className="flex items-start space-x-4 bg-gray-50 rounded-2xl p-6"
                >
                  <div className="w-10 h-10 flex-shrink-0 bg-gradient-to-br from-[#f1592a] to-[#ff7a45] rounded-xl flex items-center justify-center">
                    <Sparkles className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Proof */}
        {proof && (
          <section className="py-12 md:py-16 bg-gray-900 text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div {...fadeUp} className="max-w-4xl mx-auto text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{proof.title}</h2>
                <p className="text-gray-300 text-md md:text-lg">{proof.text}</p>
              </motion.div>
              {proof.stats?.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-10">
                  {proof.stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-2xl md:text-4xl font-extrabold text-[#f1592a] mb-2">{stat.value}</p>
                      <p className="text-xs text-gray-300 uppercase font-semibold tracking-wider">{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}
              {proof.link && (
                <div className="text-center">
                  <Link
                    href={proof.link.href}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-[#f1592a] hover:text-white transition-all"
                  >
                    <span>{proof.link.label}</span>
                    <ArrowRight size={18} />
                  </Link>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Why Key Concepts */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading title={whyTitle} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {whyPoints.map((point, i) => (
                <motion.div
                  {...fadeUp}
                  transition={{ delay: i * 0.05 }}
                  key={point.title}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-[#f1592a] to-[#ff7a45] rounded-xl flex items-center justify-center">
                    <CheckCircle className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{point.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{point.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ (same questions are sent as FAQPage schema from the route layout) */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <SectionHeading title="Frequently Asked Questions" />
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="group bg-gray-50 rounded-2xl p-5 border border-gray-100">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <h3 className="text-md md:text-lg font-semibold pr-4">{faq.question}</h3>
                    <ChevronDown className="text-[#f1592a] flex-shrink-0 group-open:rotate-180 transition-transform" size={20} />
                  </summary>
                  <p className="text-gray-600 mt-3 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
            {relatedLinks?.length > 0 && (
              <div className="mt-10 text-center text-sm text-gray-600">
                <span>Related: </span>
                {relatedLinks.map((link, i) => (
                  <span key={link.href}>
                    {i > 0 && ' · '}
                    <Link href={link.href} className="text-[#f1592a] hover:underline">
                      {link.label}
                    </Link>
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-[#f1592a] to-[#ff7a45] text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">{ctaTitle}</h2>
              <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed">{ctaText}</p>
              <motion.button
                onClick={() => openModal(enquirySource)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-6 md:px-8 py-3 md:py-4 bg-white text-[#f1592a] rounded-full shadow-2xl transition-all inline-flex items-center justify-center space-x-2 font-semibold cursor-pointer"
              >
                <span className="text-sm md:text-md">Start a Conversation</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </motion.button>
            </motion.div>
          </div>
        </section>
      </div>
    </LayoutWrapper>
  )
}
