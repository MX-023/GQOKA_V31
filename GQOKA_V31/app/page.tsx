import Logo from '@/components/Logo'

export default function HomePage() {
  return (
    <main className="min-h-screen grid place-items-center">
      <div className="w-full max-w-md mx-auto text-center space-y-6">
        <Logo size={80} />
        <p className="text-xs tracking-widest uppercase">Ton style, ton histoire</p>
      </div>
    </main>
  )
}
