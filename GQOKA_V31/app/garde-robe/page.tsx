'use client'
import { useEffect, useState } from 'react'
import WeatherWidget from '@/components/WeatherWidget'
import UploadButtons from '@/components/UploadButtons'
import { supabase } from '@/lib/supabase-client'
import { listUserImages, publicUrl } from '@/lib/storage'
import Logo from '@/components/Logo'

export default function GardeRobePage() {
  const [userId, setUserId] = useState<string | null>(null)
  const [images, setImages] = useState<string[]>([])

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      const id = data.user?.id ?? null
      setUserId(id)
      if (id) {
        const objs = await listUserImages(id)
        setImages(objs.map(o => publicUrl(o.path)))
      }
    })
  }, [])

  function onUploaded(url: string) {
    setImages(prev => [url, ...prev])
  }

  return (
    <main className="min-h-screen p-6 space-y-6">
      <div className="text-center"><Logo size={48} /></div>

      <div className="max-w-3xl mx-auto space-y-6">
        <WeatherWidget />

        {userId ? (
          <UploadButtons userId={userId} onUploaded={onUploaded} />
        ) : (
          <div className="rounded-xl border p-4 text-sm text-center">Connecte-toi sur <a href="/profil">Profil</a> pour ajouter des pièces.</div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {images.map((src, i) => (
            <img key={i} src={src} alt={`item-${i}`} className="w-full h-44 object-cover rounded-xl border" />
          ))}
        </div>
      </div>
    </main>
  )
}
