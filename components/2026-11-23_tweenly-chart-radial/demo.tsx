"use client";
import {ThemeProvider as LibraryDemoThemeProvider} from "next-themes";
import { ChartRadial } from "@/components/ui/tweenly-chart-radial"

const data = [
  { browser: "Chrome", visitors: 275 },
  { browser: "Safari", visitors: 200 },
  { browser: "Firefox", visitors: 187 },
  { browser: "Edge", visitors: 173 },
  { browser: "Other", visitors: 90 },
]

export function Demo() {
  return (
    <ChartRadial
      data={data}
      centerLabel="Visitors"
      highlight={0}
      title="Traffic by browser"
      description="Last 30 days"
      nameKey="browser"
      valueKey="visitors"
    />
  )
}

function SourceSpecimen(){return <Demo/>}
export default function LibraryRegistryPreview(){return <LibraryDemoThemeProvider defaultTheme="dark" enableSystem={false}><div data-component-demo data-demo-theme="dark" data-theme="dark" className="dark" style={{background:"var(--background)",color:"var(--foreground)"}}><div className="relative w-full min-w-0 max-w-5xl min-h-[400px] flex items-center justify-center"><SourceSpecimen/></div></div></LibraryDemoThemeProvider>}
