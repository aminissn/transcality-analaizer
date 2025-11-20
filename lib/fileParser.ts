import Papa from 'papaparse'
import * as shapefile from 'shapefile'
import { FeatureCollection, Feature, Point, Geometry } from 'geojson'
import { detectSpatialFields, detectTimeSeriesFields, isSpatialData, isTimeSeriesData } from './dataInspector'
import { DataStore, TimeSeriesRecord } from './dataStore'

/**
 * Parses a CSV file and returns structured data
 */
export async function parseCSV(file: File): Promise<any[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          console.warn('CSV parsing warnings:', results.errors)
        }
        resolve(results.data as any[])
      },
      error: (error) => {
        reject(error)
      }
    })
  })
}

/**
 * Parses a GeoJSON file
 */
export async function parseGeoJSON(file: File): Promise<FeatureCollection> {
  const text = await file.text()
  const geojson = JSON.parse(text)
  
  if (geojson.type !== 'FeatureCollection' && geojson.type !== 'Feature') {
    throw new Error('Invalid GeoJSON format')
  }
  
  // Normalize to FeatureCollection
  if (geojson.type === 'Feature') {
    return {
      type: 'FeatureCollection',
      features: [geojson]
    }
  }
  
  return geojson
}

/**
 * Parses a Shapefile (requires .shp and .dbf)
 */
export async function parseShapefile(file: File): Promise<FeatureCollection> {
  const arrayBuffer = await file.arrayBuffer()
  
  // For simplicity, we'll just handle .shp files
  // In production, you'd want to handle .dbf, .shx, etc.
  const geojson: FeatureCollection = {
    type: 'FeatureCollection',
    features: []
  }

  try {
    const source = await shapefile.open(arrayBuffer)
    let result = await source.read()
    
    while (!result.done) {
      if (result.value) {
        geojson.features.push(result.value as Feature)
      }
      result = await source.read()
    }
  } catch (error) {
    throw new Error(`Shapefile parsing error: ${error}`)
  }

  return geojson
}

/**
 * Converts CSV data to GeoJSON if spatial fields are detected
 */
export function csvToGeoJSON(data: any[], detection: any): FeatureCollection<Point> {
  const features: Feature<Point>[] = data.map((row, index) => {
    const lon = row[detection.lonField || detection.xField]
    const lat = row[detection.latField || detection.yField]
    
    if (lon === undefined || lat === undefined || lon === null || lat === null) {
      return null
    }

    // Remove coordinate fields from properties
    const properties = { ...row }
    delete properties[detection.lonField]
    delete properties[detection.latField]
    delete properties[detection.xField]
    delete properties[detection.yField]

    return {
      type: 'Feature',
      id: index,
      geometry: {
        type: 'Point',
        coordinates: [Number(lon), Number(lat)]
      },
      properties
    }
  }).filter(Boolean) as Feature<Point>[]

  return {
    type: 'FeatureCollection',
    features
  }
}

/**
 * Converts CSV data to time series records
 */
export function csvToTimeSeries(data: any[], detection: any): TimeSeriesRecord[] {
  return data.map(row => {
    const timestamp = new Date(row[detection.timeField])
    const detectorId = row[detection.idField]
    
    // Create a clean record with parsed timestamp
    // Spread row first, then override timestamp to ensure Date object
    const record: TimeSeriesRecord = {
      ...row,
      timestamp,
      detectorId
    }

    return record
  }).filter(record => {
    const isValidDate = record.timestamp instanceof Date && !isNaN(record.timestamp.getTime())
    return isValidDate
  })
}

/**
 * Main function to process uploaded files and populate DataStore
 */
export async function processFile(file: File): Promise<DataStore> {
  const dataStore = new DataStore()
  const fileExtension = file.name.split('.').pop()?.toLowerCase()

  try {
    if (fileExtension === 'geojson' || fileExtension === 'json') {
      // Parse GeoJSON
      const geojson = await parseGeoJSON(file)
      
      // Convert to Point FeatureCollection if needed
      const pointFeatures = geojson.features
        .filter(f => f.geometry && f.geometry.type === 'Point')
        .map(f => f as Feature<Point, any>)
      
      const pointCollection = {
        type: 'FeatureCollection' as const,
        features: pointFeatures
      }
      
      dataStore.setSpatialData(pointCollection as any, {})
      
    } else if (fileExtension === 'shp') {
      // Parse Shapefile
      const geojson = await parseShapefile(file)
      
      // Convert to Point FeatureCollection
      const pointFeatures = geojson.features
        .filter(f => f.geometry && f.geometry.type === 'Point')
        .map(f => f as Feature<Point, any>)
      
      const pointCollection = {
        type: 'FeatureCollection' as const,
        features: pointFeatures
      }
      
      dataStore.setSpatialData(pointCollection as any, {})
      
    } else if (fileExtension === 'csv') {
      // Parse CSV and detect structure
      const data = await parseCSV(file)
      
      if (data.length === 0) {
        throw new Error('CSV file is empty')
      }

      const headers = Object.keys(data[0])
      const spatialDetection = detectSpatialFields(headers)
      const timeSeriesDetection = detectTimeSeriesFields(headers, data.slice(0, 5))

      if (isSpatialData(spatialDetection)) {
        // It's spatial data
        const geojson = csvToGeoJSON(data, spatialDetection)
        dataStore.setSpatialData(geojson as any, spatialDetection)
      } else if (isTimeSeriesData(timeSeriesDetection)) {
        // It's time series data
        const timeSeries = csvToTimeSeries(data, timeSeriesDetection)
        dataStore.setTimeSeriesData(timeSeries, timeSeriesDetection)
      } else {
        throw new Error('Could not detect data type. Please ensure CSV has either spatial (lat/lon) or time series (timestamp, detector_id, KPI) columns.')
      }
    } else {
      throw new Error(`Unsupported file type: ${fileExtension}`)
    }

    return dataStore
  } catch (error) {
    console.error('File processing error:', error)
    throw error
  }
}


