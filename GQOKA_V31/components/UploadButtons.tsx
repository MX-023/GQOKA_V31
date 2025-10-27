'use client'
import { Camera, Image as ImageIcon } from 'lucide-react'
import { useRef } from 'react'
import { uploadImage } from '@/lib/storage'

export default function UploadButtons({ userId, onUploaded }:{ userId: string; onUploaded: (url:string)=>void }) {
  const camRef = useRef<HTMLInputElement>(null)
  const libRef = useRef<HTMLInputElement>(null)

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return
    const file = files[0]
    const { publicUrl } = await uploadImage(file, userId)
    onUploaded(publicUrl)
  }

  return (
    <div className="flex gap-3">
      <input ref={camRef} type="file" accept="image/*" capture="environment" className="hidden"
             onChange={(e)=>handleFiles(e.target.files)} />
      <button onClick={()=>camRef.current?.click()} className="rounded-2xl border px-4 py-2 flex items-center gap-2">
        <Camera className="w-4 h-4" /> Appareil photo
      </button>

      <input ref={libRef} type="file" accept="image/*" className="hidden"
             onChange={(e)=>handleFiles(e.target.files)} />
      <button onClick={()=>libRef.current?.click()} className="rounded-2xl border px-4 py-2 flex items-center gap-2">
        <ImageIcon className="w-4 h-4" /> Bibliothèque
      </button>
    </div>
  )
}
