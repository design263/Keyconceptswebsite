'use client'

import { createContext, useContext, useState } from 'react'
import { BookDemoModal } from '@/components/book-demo-modal'

const BookDemoModalContext = createContext(void 0)

export function BookDemoModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [initialProduct, setInitialProduct] = useState('')

  const openDemoModal = (product = '') => {
    setInitialProduct(product)
    setIsOpen(true)
  }

  const closeDemoModal = () => {
    setIsOpen(false)
    setInitialProduct('')
  }

  return (
    <BookDemoModalContext.Provider
      value={{
        isOpen,
        openDemoModal,
        closeDemoModal,
        initialProduct,
      }}
    >
      {children}
      <BookDemoModal
        isOpen={isOpen}
        onClose={closeDemoModal}
        initialProduct={initialProduct}
      />
    </BookDemoModalContext.Provider>
  )
}

export function useBookDemoModal() {
  const context = useContext(BookDemoModalContext)
  if (context === void 0) {
    throw new Error('useBookDemoModal must be used within a BookDemoModalProvider')
  }
  return context
}
