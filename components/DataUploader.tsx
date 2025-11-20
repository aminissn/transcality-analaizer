'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { processFile } from '@/lib/fileParser'
import { DataStore } from '@/lib/dataStore'

interface DataUploaderProps {
  onDataLoaded: (dataStore: DataStore) => void
  existingDataStore?: DataStore | null
}

export default function DataUploader({ onDataLoaded, existingDataStore }: DataUploaderProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([])

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return

    setLoading(true)
    setError(null)

    try {
      // For now, process one file at a time
      // In the future, we could merge multiple files
      const file = acceptedFiles[0]
      const newDataStore = await processFile(file)
      
      // If we have existing data, merge it
      if (existingDataStore) {
        const mergedStore = new DataStore()
        
        // Keep existing spatial data if new file doesn't have it
        if (existingDataStore.spatialData && !newDataStore.spatialData) {
          mergedStore.setSpatialData(existingDataStore.spatialData, existingDataStore.detectedFields.spatial || {})
        } else if (newDataStore.spatialData) {
          mergedStore.setSpatialData(newDataStore.spatialData, newDataStore.detectedFields.spatial || {})
        }
        
        // Keep existing time series data if new file doesn't have it
        if (existingDataStore.timeSeriesData && !newDataStore.timeSeriesData) {
          mergedStore.setTimeSeriesData(existingDataStore.timeSeriesData, existingDataStore.detectedFields.timeSeries || {})
        } else if (newDataStore.timeSeriesData) {
          mergedStore.setTimeSeriesData(newDataStore.timeSeriesData, newDataStore.detectedFields.timeSeries || {})
        }
        
        setUploadedFiles([...uploadedFiles, file.name])
        onDataLoaded(mergedStore)
      } else {
        setUploadedFiles([file.name])
        onDataLoaded(newDataStore)
      }
      
      setLoading(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process file')
      setLoading(false)
    }
  }, [onDataLoaded, existingDataStore, uploadedFiles])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/json': ['.json', '.geojson'],
      'application/x-shapefile': ['.shp']
    },
    multiple: false,
    disabled: loading
  })

  return (
    <div className="w-full max-w-2xl">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-12 text-center cursor-pointer
          transition-all duration-200 ease-in-out
          ${isDragActive 
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
            : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500'
          }
          ${loading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        {loading ? (
          <div className="space-y-4">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-300 border-t-blue-600"></div>
            <p className="text-slate-600 dark:text-slate-400">Processing file...</p>
            {uploadedFiles.length > 0 && (
              <p className="text-sm text-slate-500">{uploadedFiles[0]}</p>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-6xl">📊</div>
            <div>
              <p className="text-xl font-semibold text-slate-800 dark:text-slate-200">
                {isDragActive ? 'Drop your file here' : 'Drag & drop your traffic data'}
              </p>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                or click to browse
              </p>
            </div>
            <div className="text-sm text-slate-500 dark:text-slate-400 space-y-1">
              <p>Supported formats:</p>
              <p className="font-mono">CSV • (Geo)JSON • Parquet ... more to come</p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-800 dark:text-red-200 font-semibold">Error:</p>
          <p className="text-red-600 dark:text-red-300 text-sm mt-1">{error}</p>
        </div>
      )}
      {uploadedFiles.length > 0 && !loading && (
          <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <p className="text-green-800 dark:text-green-200 font-semibold">✅ Uploaded:</p>
            <ul className="text-green-600 dark:text-green-300 text-sm mt-1 space-y-1">
              {uploadedFiles.map((name, idx) => (
                <li key={idx}>• {name}</li>
              ))}
            </ul>
          </div>
        )}
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <p className="text-sm text-slate-700 dark:text-slate-300">
          <strong>💡 Tip:</strong> {existingDataStore ? 
            'Upload another file to add more data (e.g., add time-series after uploading detector positions).' :
            'For spatial data, ensure your CSV has lat/lon or x/y columns. For time series data, include timestamp, detector_id, and KPI columns (e.g., speed, flow).'
          }
        </p>
      </div>
    </div>
  )
}


