import React, { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix default icon paths for Leaflet in Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow
})

function Recenter({ center, zoom }){
  const map = useMap()
  useEffect(() => {
    if(!map) return
    map.setView(center, zoom || map.getZoom())
  }, [center, zoom, map])
  return null
}

export default function MapView({ items = [], center = [20.5937,78.9629], zoom = 5, height = 400 }){
  return (
    <div style={{ width: '100%', height }}>
      <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }}>
        <Recenter center={center} zoom={zoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {items.map(i => (
          <Marker key={i.id} position={[i.lat || center[0], i.lng || center[1]]}>
            <Popup>
              <div style={{ maxWidth: 200 }}>
                <strong>{i.name}</strong>
                <div>{i.city}</div>
                <div>₹{i.price} / night</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
