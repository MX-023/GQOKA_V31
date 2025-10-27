'use client'
import { supabase } from './supabase-client'

export async function uploadImage(file: File, userId: string) {
  const ext = file.name.split('.').pop() || 'jpg'
  const path = `${userId}/${Date.now()}.${ext}`
  const { error } = await supabase.storage.from('wardrobe').upload(path, file, {
    cacheControl: '3600',
    upsert: false,
    contentType: file.type || 'image/jpeg',
  })
  if (error) throw error
  const { data } = supabase.storage.from('wardrobe').getPublicUrl(path)
  return { path, publicUrl: data.publicUrl }
}

export async function listUserImages(userId: string) {
  const { data, error } = await supabase.storage.from('wardrobe').list(userId, { limit: 100, sortBy: { column: 'created_at', order: 'desc' } })
  if (error) throw error
  return (data || []).map((o) => ({
    name: o.name,
    path: `${userId}/${o.name}`
  }))
}

export function publicUrl(path: string) {
  const { data } = supabase.storage.from('wardrobe').getPublicUrl(path)
  return data.publicUrl
}
