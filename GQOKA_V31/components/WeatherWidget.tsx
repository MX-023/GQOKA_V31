'use client'
import { useEffect, useState } from 'react'

type Current = { temperature?: number; windspeed?: number; weathercode?: number }

function codeToIcon(code?: number) {
  if (code === undefined) return '❓'
  if (code === 0) return '☀️'
  if ([1,2,3].includes(code)) return '⛅'
  if ([45,48].includes(code)) return '🌫️'
  if ([51,53,55,56,57,61,63,65,66,67].includes(code)) return '🌧️'
  if ([71,73,75,77,85,86].includes(code)) return '🌨️'
  if ([95,96,99].includes(code)) return '⛈️'
  return '☁️'
}

export default function WeatherWidget() {
  const [pos, setPos] = useState<{lat:number; lon:number} | null>(null)
  const [cur, setCur] = useState<Current | null>(null)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    if (!navigator.geolocation) { setErr('Géolocalisation indisponible'); return }
    navigator.geolocation.getCurrentPosition(
      (p) => setPos({ lat: p.coords.latitude, lon: p.coords.longitude }),
      () => setErr('Permission refusée')
    )
  }, [])

  useEffect(() => {
    if (!pos) return
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${pos.lat}&longitude=${pos.lon}&current_weather=true`
    fetch(url).then(r=>r.json()).then(j=>setCur(j.current_weather)).catch(()=>setErr('Erreur météo'))
  }, [pos])

  return (
    <div className="rounded-2xl border p-4 text-sm flex items-center gap-3">
      <div className="text-2xl">{codeToIcon(cur?.weathercode)}</div>
      <div className="leading-tight">
        <div className="font-medium">Météo locale</div>
        {err ? <div className="text-red-600">{err}</div> :
          <div>{cur ? `${cur.temperature}°C · ${cur.windspeed} km/h` : 'Chargement...'}</div>
        }
      </div>
    </div>
  )
}
