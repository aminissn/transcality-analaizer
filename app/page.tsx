'use client'

import { useState } from 'react'
import Image from 'next/image'
import DataUploader from '@/components/DataUploader'
import MapVisualization from '@/components/MapVisualization'
import TimeSeriesChart from '@/components/TimeSeriesChart'
import AIQueryInterface from '@/components/AIQueryInterface'
import { DataStore } from '@/lib/dataStore'

export default function Home() {
  const [dataStore, setDataStore] = useState<DataStore | null>(null)
  const [selectedDetectorId, setSelectedDetectorId] = useState<string | null>(null)
  const [detectorIds, setDetectorIds] = useState<string[]>([])

  const handleDataLoaded = (store: DataStore) => {
    setDataStore(store)
    
    // Extract detector IDs from spatial data or time series data
    let ids: string[] = []
    
    if (store.spatialData && store.spatialData.features.length > 0) {
      ids = store.spatialData.features
        .map(f => f.properties?.id || f.properties?.ID || f.properties?.detector_id)
        .filter((id): id is string => Boolean(id))
    } else if (store.timeSeriesData && store.timeSeriesData.length > 0) {
      // Extract unique detector IDs from time series data
      const uniqueIds = new Set<string>()
      store.timeSeriesData.forEach(record => {
        if (record.detectorId) {
          uniqueIds.add(String(record.detectorId))
        }
      })
      ids = Array.from(uniqueIds).sort()
    }
    
    setDetectorIds(ids)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <Image 
              src="/logo.png" 
              alt="Transcality Logo" 
              width={80} 
              height={80}
              className="object-contain"
            />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ANALAIZER
            </h1>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            AI-Powered mobility data analysis – all in your browser!
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!dataStore ? (
          <div className="flex items-center justify-center min-h-[60vh]">
            <DataUploader onDataLoaded={handleDataLoaded} />
          </div>
        ) : (
          <div className="space-y-6">
             {/* Data Status and Upload More */}
             <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <h2 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">
                    📁 Loaded Data
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                      <p className="text-sm text-slate-600 dark:text-slate-400">Spatial Data</p>
                      <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                        {dataStore.spatialData ? `${dataStore.spatialData.features.length} detectors` : '❌ Not loaded'}
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                      <p className="text-sm text-slate-600 dark:text-slate-400">Time Series Data</p>
                      <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                        {dataStore.timeSeriesData ? `${dataStore.timeSeriesData.length} records` : '❌ Not loaded'}
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                      <p className="text-sm text-slate-600 dark:text-slate-400">Available KPIs</p>
                      <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                        {dataStore.getAvailableKPIs().length || 0}
                      </p>
                    </div>
                  </div>
                  
                  {(!dataStore.spatialData || !dataStore.timeSeriesData) && (
                    <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        <strong>⚠️ Incomplete Data:</strong> {
                          !dataStore.spatialData ? 'Upload detector positions (CSV with lat/lon). ' : ''
                        }{
                          !dataStore.timeSeriesData ? 'Upload time-series data (CSV with timestamp, detector_id, KPIs).' : ''
                        }
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setDataStore(null)
                      setSelectedDetectorId(null)
                      setDetectorIds([])
                    }}
                    className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors duration-200 text-sm whitespace-nowrap"
                  >
                    🔄 Reset All
                  </button>
                </div>
              </div>
              
              {/* Upload More Data Section */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-semibold mb-3 text-slate-800 dark:text-slate-200">
                  ➕ Add More Data
                </h3>
                <DataUploader onDataLoaded={handleDataLoaded} existingDataStore={dataStore} />
              </div>
            </div>
            {/* AI Query Interface */}
            <AIQueryInterface dataStore={dataStore} />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Map Visualization */}
              <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-4">
                <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-200">
                  🗺️ Spatial View
                </h2>
                <MapVisualization
                  dataStore={dataStore}
                  selectedDetectorId={selectedDetectorId}
                  onDetectorClick={setSelectedDetectorId}
                />
              </div>

              {/* Time Series Chart */}
              <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-4">
                <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-200">
                  Time Series Analysis
                </h2>
                <TimeSeriesChart
                  dataStore={dataStore}
                  selectedDetectorId={selectedDetectorId}
                  detectorIds={detectorIds}
                  onDetectorSelect={setSelectedDetectorId}
                />
              </div>
            </div>

          </div>
        )}
      </div>
    </main>
  )
}


