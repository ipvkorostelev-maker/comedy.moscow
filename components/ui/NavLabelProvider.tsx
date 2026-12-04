"use client"
import { createContext, useContext, useState, useEffect } from "react"

interface NavLabelCtxValue {
  label: string | null
  href: string | null
  setLabel: (l: string | null) => void
  setHref: (href: string | null) => void
}

const NavLabelCtx = createContext<NavLabelCtxValue>({ label: null, href: null, setLabel: () => {}, setHref: () => {} })

export function NavLabelProvider({ children }: { children: React.ReactNode }) {
  const [label, setLabel] = useState<string | null>(null)
  const [href, setHref] = useState<string | null>(null)
  return <NavLabelCtx.Provider value={{ label, href, setLabel, setHref }}>{children}</NavLabelCtx.Provider>
}

export function useNavLabel() {
  return useContext(NavLabelCtx)
}

export function NavLabelSync({ label, href = null }: { label: string; href?: string | null }) {
  const { setLabel, setHref } = useNavLabel()
  useEffect(() => {
    setLabel(label)
    setHref(href)
    return () => { setLabel(null); setHref(null) }
  }, [label, href, setLabel, setHref])
  return null
}
