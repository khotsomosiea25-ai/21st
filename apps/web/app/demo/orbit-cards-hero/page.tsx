import { Metadata } from "next"

import Demo from "./demo"

export const metadata: Metadata = {
  title: "Orbit Cards Hero",
  description: "Preview of the OrbitHero landing-page hero component.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function OrbitCardsHeroDemoPage() {
  return <Demo />
}
