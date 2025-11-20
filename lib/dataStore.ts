import { FeatureCollection, Feature, Point } from 'geojson'

export interface TimeSeriesRecord {
  timestamp: Date
  detectorId: string
  [key: string]: any
}

export interface DetectorProperties {
  id?: string
  ID?: string
  detector_id?: string
  name?: string
  [key: string]: any
}

export class DataStore {
  spatialData: FeatureCollection<Point, DetectorProperties> | null = null
  timeSeriesData: TimeSeriesRecord[] | null = null
  detectedFields: {
    spatial?: {
      idField?: string
      xField?: string
      yField?: string
      latField?: string
      lonField?: string
    }
    timeSeries?: {
      timeField?: string
      idField?: string
      kpiFields?: string[]
    }
  } = {}

  constructor() {}

  setSpatialData(data: FeatureCollection<Point, DetectorProperties>, detectedFields: any) {
    this.spatialData = data
    this.detectedFields.spatial = detectedFields
  }

  setTimeSeriesData(data: TimeSeriesRecord[], detectedFields: any) {
    this.timeSeriesData = data
    this.detectedFields.timeSeries = detectedFields
  }

  getDetectorById(id: string): Feature<Point, DetectorProperties> | null {
    if (!this.spatialData) return null
    return this.spatialData.features.find(
      f => f.properties?.id === id || 
           f.properties?.ID === id || 
           f.properties?.detector_id === id
    ) || null
  }

  getTimeSeriesForDetector(id: string): TimeSeriesRecord[] {
    if (!this.timeSeriesData) return []
    return this.timeSeriesData.filter(record => 
      record.detectorId === id || 
      record[this.detectedFields.timeSeries?.idField || 'detectorId'] === id
    )
  }

  getAllDetectorIds(): string[] {
    // Try to get IDs from spatial data first
    if (this.spatialData && this.spatialData.features.length > 0) {
      return this.spatialData.features
        .map(f => f.properties?.id || f.properties?.ID || f.properties?.detector_id)
        .filter(Boolean) as string[]
    }
    
    // Fall back to time series data
    if (this.timeSeriesData && this.timeSeriesData.length > 0) {
      const uniqueIds = new Set<string>()
      this.timeSeriesData.forEach(record => {
        if (record.detectorId) {
          uniqueIds.add(String(record.detectorId))
        }
      })
      return Array.from(uniqueIds).sort()
    }
    
    return []
  }

  getAvailableKPIs(): string[] {
    if (!this.timeSeriesData || this.timeSeriesData.length === 0) return []
    const sample = this.timeSeriesData[0]
    // Exclude timestamp and ID fields
    return Object.keys(sample).filter(key => 
      key !== 'timestamp' && 
      key !== 'detectorId' &&
      key !== this.detectedFields.timeSeries?.timeField &&
      key !== this.detectedFields.timeSeries?.idField &&
      typeof sample[key] === 'number'
    )
  }
}


