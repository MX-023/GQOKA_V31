'use client'
import Logo from '@/components/Logo'
import { supabase } from '@/lib/supabase-client'
import { useEffect, useState } from 'react'

export default function ProfilPage() {
  const [email, setEmail] = useState('')
  const [userId, setUserId] = useState<string | null>(null)
  const [status, setStatus] = useState<string>('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id ?? null))
  }, [])

  async function signIn() {
    setStatus('Envoi du lien...')
    const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin + '/profil' } })
    setStatus(error ? 'Erreur de connexion' : 'Vérifie ta boîte mail')
  }

  async function signOut() {
    await supabase.auth.signOut()
    setUserId(null)
  }

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <div className="w-full max-w-md mx-auto space-y-6 text-center">
        <Logo size={64} />
        <h1 className="text-xl font-semibold">Connexion</h1>

        {userId ? (
          <div className="space-y-4">
            <div className="text-sm text-gray-700">Connecté</div>
            <button onClick={signOut} className="rounded-2xl border px-4 py-2">Se déconnecter</button>
          </div>
        ) : (
          <div className="space-y-3">
            <input
              type="email" placeholder="ton.email@exemple.com" value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full rounded-xl border px-4 py-2 text-sm text-center"
            />
            <button onClick={signIn} className="w-full rounded-2xl border px-4 py-2">Recevoir un lien magique</button>
            <div className="text-xs text-gray-600">{status}</div>
          </div>
        )}
      </div>
    </main>
  )
}
