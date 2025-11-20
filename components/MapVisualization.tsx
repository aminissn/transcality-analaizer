'use client'

import { useState, useEffect, useMemo } from 'react'
import Map, { Marker, Popup, NavigationControl } from 'react-map-gl/maplibre'
import 'maplibre-gl/dist/maplibre-gl.css'
import { DataStore } from '@/lib/dataStore'

interface MapVisualizationProps {
  dataStore: DataStore
  selectedDetectorId: string | null
  onDetectorClick: (id: string) => void
}

export default function MapVisualization({ 
  dataStore, 
  selectedDetectorId, 
  onDetectorClick 
}: MapVisualizationProps) {
  const [viewState, setViewState] = useState({
    longitude: -122.4,
    latitude: 37.8,
    zoom: 10
  })
  const [popupInfo, setPopupInfo] = useState<any>(null)

  // Calculate initial viewport from data bounds
  useEffect(() => {
    if (dataStore.spatialData && dataStore.spatialData.features.length > 0) {
      const features = dataStore.spatialData.features
      
      // Calculate bounds
      let minLon = Infinity, maxLon = -Infinity
      let minLat = Infinity, maxLat = -Infinity
      
      features.forEach(feature => {
        const [lon, lat] = feature.geometry.coordinates
        minLon = Math.min(minLon, lon)
        maxLon = Math.max(maxLon, lon)
        minLat = Math.min(minLat, lat)
        maxLat = Math.max(maxLat, lat)
      })
      
      // Set center and zoom
      const centerLon = (minLon + maxLon) / 2
      const centerLat = (minLat + maxLat) / 2
      
      // Calculate zoom level based on bounds
      const lonDiff = maxLon - minLon
      const latDiff = maxLat - minLat
      const maxDiff = Math.max(lonDiff, latDiff)
      
      let zoom = 10
      if (maxDiff < 0.01) zoom = 14
      else if (maxDiff < 0.1) zoom = 12
      else if (maxDiff < 1) zoom = 10
      else if (maxDiff < 10) zoom = 8
      else zoom = 6
      
      setViewState({
        longitude: centerLon,
        latitude: centerLat,
        zoom
      })
    }
  }, [dataStore])

  const markers = useMemo(() => {
    if (!dataStore.spatialData) return []
    
    return dataStore.spatialData.features.map((feature, index) => {
      const [lon, lat] = feature.geometry.coordinates
      const detectorId = feature.properties?.id || 
                        feature.properties?.ID || 
                        feature.properties?.detector_id || 
                        `detector_${index}`
      
      const isSelected = detectorId === selectedDetectorId
      
      return (
        <Marker
          key={detectorId}
          longitude={lon}
          latitude={lat}
          anchor="center"
          onClick={(e) => {
            e.originalEvent.stopPropagation()
            onDetectorClick(detectorId)
            setPopupInfo({ feature, lon, lat, detectorId })
          }}
        >
          <div
            className={`
              w-3 h-3 rounded-full cursor-pointer transition-all duration-200
              ${isSelected 
                ? 'bg-red-500 ring-4 ring-red-300 scale-150' 
                : 'bg-blue-600 hover:bg-blue-700 hover:scale-125'
              }
            `}
          />
        </Marker>
      )
    })
  }, [dataStore, selectedDetectorId, onDetectorClick])

  if (!dataStore.spatialData) {
    return (
      <div className="w-full h-96 flex items-center justify-center bg-slate-100 dark:bg-slate-700 rounded">
        <p className="text-slate-500 dark:text-slate-400">No spatial data available</p>
      </div>
    )
  }

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden shadow-inner">
      <Map
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
        style={{ width: '100%', height: '100%' }}
      >
        <NavigationControl position="top-right" />
        {markers}
        
        {popupInfo && (
          <Popup
            longitude={popupInfo.lon}
            latitude={popupInfo.lat}
            anchor="bottom"
            onClose={() => setPopupInfo(null)}
            closeButton={true}
            closeOnClick={false}
          >
            <div className="p-2 min-w-[200px]">
              <h3 className="font-semibold text-slate-800 mb-2">
                Detector: {popupInfo.detectorId}
              </h3>
              <div className="text-sm space-y-1">
                {Object.entries(popupInfo.feature.properties || {}).map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-2">
                    <span className="text-slate-600 font-medium">{key}:</span>
                    <span className="text-slate-800">{String(value)}</span>
                  </div>
                ))}
              </div>
            </div>
          </Popup>
        )}
      </Map>
    </div>
  )
}


