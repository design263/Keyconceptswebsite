'use client'

import { EnquiryModalProvider } from '@/context/enquiry-modal-context'
import { CareerModalProvider } from '@/context/career-modal-context'
import { BookDemoModalProvider } from '@/context/book-demo-modal-context'
import { InfoModalHost } from '@/components/info-modal'

export function Providers({ children }) {
  return (
    <EnquiryModalProvider>
      <BookDemoModalProvider>
        <CareerModalProvider>
          {children}
          <InfoModalHost />
        </CareerModalProvider>
      </BookDemoModalProvider>
    </EnquiryModalProvider>
  )
}
