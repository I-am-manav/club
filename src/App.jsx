import Hero from './sections/Hero'
import Showcase from './sections/Showcase'
import About from './sections/About'
import Facilities from './sections/Facilities'
import Pricing from './sections/Pricing'
import Events from './sections/Events'
import BookATable from './sections/BookATable'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import SceneTitle from './components/scene/SceneTitle'
import CinematicChrome from './components/scene/CinematicChrome'
import { useLenis } from './hooks/useLenis'

/**
 * The shot list. This is deliberately not "a list of sections" — it's
 * Hero, then four held beats (SceneTitle) each pushing into the real
 * content that follows it. The beat names the feeling the visitor is
 * about to walk into; the section after it delivers on that feeling
 * without needing to re-announce itself. Nobody arrives at Facilities
 * and thinks "I'm on the Facilities section" — they were just told they
 * were about to stand under the lights, and then the lights are there.
 *
 * CinematicChrome is mounted once, here, outside the scroll sequence —
 * it's the frame the film runs inside, not a scene in it.
 */
export default function App() {
  // Smooth, inertial scroll for the whole page — skipped automatically
  // under prefers-reduced-motion (see useLenis). Every section's
  // ScrollTrigger reveal already reads from Lenis's scroll position once
  // this is mounted, no other wiring needed.
  useLenis()

  return (
    <main className="bg-ink">
      <CinematicChrome />

      {/* ACT I — Arrival. The room finds you before you find it. */}
      <Hero />

      <SceneTitle
        kicker="Scene 02"
        lines={['Walking Toward', 'The Tables']}
        sub="Past the door, the noise drops away."
        tone="ink"
      />

      {/* ACT II — The room itself: materials first, then the numbers. */}
      <Showcase />
      <About />

      <SceneTitle
        kicker="Scene 04"
        lines={['Standing Under', 'The Lights']}
        sub="Ten tables. One standard, held on every one of them."
        tone="baize"
      />

      <Facilities />
      <Pricing />

      <SceneTitle
        kicker="Scene 06"
        lines={['Watching A', 'Tournament']}
        sub="The room goes quiet on the final frame."
        tone="brass"
      />

      {/* ACT III — What it costs to stay, and how you do. */}
      <Events />

      <SceneTitle
        kicker="Scene 07"
        lines={['Becoming A', 'Member']}
        sub="This is the part where you stop visiting."
        tone="ink"
      />

      <BookATable />
      <Contact />
      <Footer />
    </main>
  )
}
