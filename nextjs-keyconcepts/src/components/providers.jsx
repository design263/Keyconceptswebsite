'use client'

import { EnquiryModalProvider } from '@/context/enquiry-modal-context'
import { CareerModalProvider } from '@/context/career-modal-context'
import { InfoModalHost } from '@/components/info-modal'

export function Providers({ children }) {
  return (
    <EnquiryModalProvider>
      <CareerModalProvider>
        {children}
        <InfoModalHost />
      </CareerModalProvider>
    </EnquiryModalProvider>
  )
}
