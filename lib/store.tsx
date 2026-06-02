"use client"
import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { defaultData, PortfolioData } from "./data"

type StoreCtx = {
  data: PortfolioData
  setData: (d: PortfolioData) => void
  saveToDb: () => Promise<boolean>
  theme: "dark" | "light"
  toggleTheme: () => void
  dbLoaded: boolean
}

const Store = createContext<StoreCtx | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(defaultData)
  const [theme, setTheme] = useState<"dark" | "light">("dark")
  const [dbLoaded, setDbLoaded] = useState(false)

  // Load from localStorage and API on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme") as "dark" | "light" | null
    if (savedTheme) {
      setTheme(savedTheme)
      document.documentElement.setAttribute("data-theme", savedTheme === "light" ? "light" : "")
    } else {
      document.documentElement.setAttribute("data-theme", "")
    }

    fetch(`/api/portfolio?t=${Date.now()}`, { cache: "no-store" })
      .then(r => r.ok ? r.json() : null)
      .then(d => {
        if (d) setData(d)
        setDbLoaded(true)
      })
      .catch(() => setDbLoaded(true))
  }, [])

  async function saveToDb(): Promise<boolean> {
    try {
      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      return res.ok
    } catch {
      return false
    }
  }

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark"
    setTheme(next)
    localStorage.setItem("portfolio-theme", next)
    document.documentElement.setAttribute("data-theme", next === "light" ? "light" : "")
  }

  return (
    <Store.Provider value={{ data, setData, saveToDb, theme, toggleTheme, dbLoaded }}>
      {children}
    </Store.Provider>
  )
}

export function useStore() {
  const ctx = useContext(Store)
  if (!ctx) throw new Error("useStore outside StoreProvider")
  return ctx
}
