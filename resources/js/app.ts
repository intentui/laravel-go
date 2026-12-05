import "../css/app.css"
import { createInertiaApp } from "@inertiajs/react"
import { initializeTheme } from "@/hooks/use-theme"

void createInertiaApp({
  serverHead: true,
  progress: {
    color: "#F53003",
  },
})

initializeTheme()
