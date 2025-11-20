/**
 * Utility functions to automatically detect data structure and relevant fields
 */

export interface SpatialFieldDetection {
  idField?: string
  xField?: string
  yField?: string
  latField?: string
  lonField?: string
  geometryField?: string
}

export interface TimeSeriesFieldDetection {
  timeField?: string
  idField?: string
  kpiFields: string[]
}

/**
 * Detects spatial fields from CSV data headers
 */
export function detectSpatialFields(headers: string[]): SpatialFieldDetection {
  const lowerHeaders = headers.map(h => h.toLowerCase())
  
  const detection: SpatialFieldDetection = {}

  // Detect ID field
  const idPatterns = ['id', 'detector_id', 'detectorid', 'detector', 'station_id', 'node_id']
  for (const pattern of idPatterns) {
    const idx = lowerHeaders.findIndex(h => h === pattern || h.includes(pattern))
    if (idx !== -1) {
      detection.idField = headers[idx]
      break
    }
  }

  // Detect latitude field
  const latPatterns = ['lat', 'latitude', 'y']
  for (const pattern of latPatterns) {
    const idx = lowerHeaders.findIndex(h => h === pattern || h.startsWith(pattern))
    if (idx !== -1) {
      detection.latField = headers[idx]
      detection.yField = headers[idx]
      break
    }
  }

  // Detect longitude field
  const lonPatterns = ['lon', 'lng', 'long', 'longitude', 'x']
  for (const pattern of lonPatterns) {
    const idx = lowerHeaders.findIndex(h => h === pattern || h.startsWith(pattern))
    if (idx !== -1) {
      detection.lonField = headers[idx]
      detection.xField = headers[idx]
      break
    }
  }

  // Detect geometry field for GeoJSON
  const geoIdx = lowerHeaders.findIndex(h => h === 'geometry' || h === 'geom')
  if (geoIdx !== -1) {
    detection.geometryField = headers[geoIdx]
  }

  return detection
}

/**
 * Detects time series fields from CSV data headers
 */
export function detectTimeSeriesFields(headers: string[], sampleData?: any[]): TimeSeriesFieldDetection {
  const lowerHeaders = headers.map(h => h.toLowerCase())
  
  const detection: TimeSeriesFieldDetection = {
    kpiFields: []
  }

  // Detect time field
  const timePatterns = ['time', 'timestamp', 'date', 'datetime', 'period']
  for (const pattern of timePatterns) {
    const idx = lowerHeaders.findIndex(h => h.includes(pattern))
    if (idx !== -1) {
      detection.timeField = headers[idx]
      break
    }
  }

  // Detect ID field
  const idPatterns = ['id', 'detector_id', 'detectorid', 'detector', 'station_id']
  for (const pattern of idPatterns) {
    const idx = lowerHeaders.findIndex(h => h === pattern || h.includes(pattern))
    if (idx !== -1) {
      detection.idField = headers[idx]
      break
    }
  }

  // Detect KPI fields (numeric fields that are not time or ID)
  if (sampleData && sampleData.length > 0) {
    const sample = sampleData[0]
    for (const header of headers) {
      const value = sample[header]
      if (
        header !== detection.timeField &&
        header !== detection.idField &&
        typeof value === 'number' &&
        !isNaN(value)
      ) {
        detection.kpiFields.push(header)
      }
    }
  } else {
    // Without sample data, look for common traffic KPI patterns
    const kpiPatterns = ['speed', 'flow', 'volume', 'density', 'occupancy', 'count', 'rate']
    for (const header of headers) {
      const lower = header.toLowerCase()
      if (
        header !== detection.timeField &&
        header !== detection.idField &&
        kpiPatterns.some(pattern => lower.includes(pattern))
      ) {
        detection.kpiFields.push(header)
      }
    }
  }

  return detection
}

/**
 * Validates if data looks like spatial data
 */
export function isSpatialData(detection: SpatialFieldDetection): boolean {
  return !!(
    (detection.latField && detection.lonField) ||
    (detection.xField && detection.yField) ||
    detection.geometryField
  )
}

/**
 * Validates if data looks like time series data
 */
export function isTimeSeriesData(detection: TimeSeriesFieldDetection): boolean {
  return !!(detection.timeField && detection.kpiFields.length > 0)
}


