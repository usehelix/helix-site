import type { Metadata } from 'next'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { SeeItWork } from '@/components/SeeItWork'

export const metadata: Metadata = {
  title: 'See Helix Work — 90-Second Interactive Demo',
  description:
    'Watch an AI payment fail, repair itself, and become immune — in three clicks. A plain-English simulation of Helix. No sign-up, no install.',
  openGraph: {
    title: 'See Helix Work — A 90-Second Interactive Demo',
    description:
      'Watch an AI payment fail, repair itself, and become immune — in three clicks. No sign-up, no install.',
    url: 'https://tryhelix.dev/demo',
  },
}

export default function DemoPage() {
  return (
    <>
      <Nav />
      <main className="relative">
        <SeeItWork />
      </main>
      <Footer />
    </>
  )
}
