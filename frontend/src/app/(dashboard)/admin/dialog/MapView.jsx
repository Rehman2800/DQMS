'use client'

import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import { useState } from 'react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// ✅ Fix marker icons for Next.js + Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

export default function MapView({ position = [31.5204, 74.3587], onLocationSelect }) {
  const [markerPosition, setMarkerPosition] = useState(position)

  function LocationMarker() {
    useMapEvents({
      click(e) {
        const newPos = [e.latlng.lat, e.latlng.lng]
        setMarkerPosition(newPos)
        if (onLocationSelect) {
          onLocationSelect(newPos)
        }
      },
    })

    return (
      <Marker
        position={markerPosition}
        draggable
        eventHandlers={{
          dragend: (e) => {
            const latLng = e.target.getLatLng()
            const newPos = [latLng.lat, latLng.lng]
            setMarkerPosition(newPos)
            if (onLocationSelect) onLocationSelect(newPos)
          },
        }}
      >
        <Popup>Drag or click to select location 📍</Popup>
      </Marker>
    )
  }

  return (
    <MapContainer
      center={markerPosition}
      zoom={13}
      scrollWheelZoom
      className="h-[400px] w-full rounded-lg"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <LocationMarker />
    </MapContainer>
  )
}
