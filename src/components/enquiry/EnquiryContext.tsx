/* eslint-disable react-refresh/only-export-components -- provider paired with its hook */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { track } from '../../analytics/analytics'
import { services } from '../../data/services'

interface EnquiryOptions {
  /** Preselect a service in the enquiry form. */
  service?: string
}

/** Best-effort mapping from a service title to its stable id for analytics. */
function serviceIdFromTitle(title?: string): string | undefined {
  if (!title) return undefined
  return services.find((service) => service.title === title)?.id
}

interface EnquiryContextValue {
  isOpen: boolean
  presetService: string | null
  openEnquiry: (options?: EnquiryOptions) => void
  closeEnquiry: () => void
}

const SERVICE_ALIASES: Record<string, string> = {
  'Business website': 'Business Websites',
  'Business websites': 'Business Websites',
  'QR menu': 'QR Menus & Digital Pages',
  'QR menus': 'QR Menus & Digital Pages',
  'QR menus & pages': 'QR Menus & Digital Pages',
  'Booking tool': 'Custom Business Tools',
  'Business dashboard': 'Custom Business Tools',
  'Simple digital tools': 'Custom Business Tools',
}

function canonicalServiceTitle(title?: string): string | undefined {
  if (!title) return undefined
  return services.find((service) => service.title === title)?.title ?? SERVICE_ALIASES[title]
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null)

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [presetService, setPresetService] = useState<string | null>(null)

  const openEnquiry = useCallback((options?: EnquiryOptions) => {
    setPresetService(canonicalServiceTitle(options?.service) ?? null)
    setIsOpen(true)
    track('enquiry_open', { service: serviceIdFromTitle(canonicalServiceTitle(options?.service)) })
  }, [])

  const closeEnquiry = useCallback(() => setIsOpen(false), [])

  const value = useMemo(
    () => ({ isOpen, presetService, openEnquiry, closeEnquiry }),
    [isOpen, presetService, openEnquiry, closeEnquiry],
  )

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext)
  if (!ctx) throw new Error('useEnquiry must be used within an EnquiryProvider')
  return ctx
}
