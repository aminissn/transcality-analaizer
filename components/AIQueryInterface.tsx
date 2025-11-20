'use client'

import { useState } from 'react'
import { DataStore } from '@/lib/dataStore'
import { executeQuery, registerDataFrame } from '@/lib/duckdb'

interface AIQueryInterfaceProps {
  dataStore: DataStore
}

interface AIResponse {
  answer: string
  insights: string[]
  data?: any[]
}

export default function AIQueryInterface({ dataStore }: AIQueryInterfaceProps) {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<AIResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!query.trim()) return

    setLoading(true)
    setError(null)
    setResponse(null)

    try {
      // Register data with DuckDB if not already done
      if (dataStore.spatialData) {
        const spatialRecords = dataStore.spatialData.features.map(f => ({
          id: f.properties?.id || f.properties?.ID || f.properties?.detector_id,
          lon: f.geometry.coordinates[0],
          lat: f.geometry.coordinates[1],
          ...f.properties
        }))
        await registerDataFrame('spatial_data', spatialRecords)
      }

      if (dataStore.timeSeriesData) {
        // Convert Date objects to ISO strings for DuckDB
        const timeSeriesRecords = dataStore.timeSeriesData.map(record => ({
          ...record,
          timestamp: record.timestamp instanceof Date 
            ? record.timestamp.toISOString() 
            : new Date(record.timestamp).toISOString()
        }))
        await registerDataFrame('timeseries_data', timeSeriesRecords)
      }

      // Generate AI response with data analysis
      const aiResponse = await generateAIResponse(query, dataStore)
      
      setResponse(aiResponse)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-200 flex items-center gap-2">
        <span>🤖</span>
        AI-Assisted Analysis
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Ask a question about your data
          </label>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., Which detectors have the lowest average speed?"
            className="w-full px-4 py-3 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 dark:text-slate-200 resize-none"
            rows={3}
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-lg shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
              Analyzing...
            </span>
          ) : (
            'Analyze'
          )}
        </button>
      </form>

      {/* Example Queries */}
      {!response && !error && (
        <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Try asking me:
          </p>
          <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
            <li>• Which detectors have the lowest average speed?</li>
            <li>• Tell me about the traffic conditions</li>
            <li>• What&apos;s happening with detector D001?</li>
            <li>• Where is congestion the worst?</li>
            <li>• Show me detectors with high occupancy</li>
          </ul>
        </div>
      )}

      {/* AI Response */}
      {response && (
        <div className="mt-6 space-y-4">
          {/* Main Answer */}
          <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="text-2xl">💡</div>
              <div className="flex-1">
                <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                  {response.answer}
                </p>
              </div>
            </div>
          </div>

          {/* Insights */}
          {response.insights.length > 0 && (
            <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                <span>📊</span> Key Insights
              </p>
              <ul className="space-y-2">
                {response.insights.map((insight, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="text-blue-500 mt-1">▸</span>
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-800 dark:text-red-200 font-semibold">Error:</p>
          <p className="text-red-600 dark:text-red-300 text-sm mt-1">{error}</p>
        </div>
      )}
    </div>
  )
}

/**
 * Generates AI response with data analysis
 * Uses pattern matching and DuckDB for in-browser analysis
 * No API keys required!
 */
async function generateAIResponse(naturalLanguageQuery: string, dataStore: DataStore): Promise<AIResponse> {
  const query = naturalLanguageQuery.toLowerCase()
  
  const hasTimeSeries = dataStore.timeSeriesData !== null
  const hasSpatial = dataStore.spatialData !== null
  
  try {
    // Pattern 1: Low/High speed queries
    if (query.includes('low') && query.includes('speed')) {
      const sql = 'SELECT detectorId, AVG(speed) as avg_speed FROM timeseries_data GROUP BY detectorId ORDER BY avg_speed ASC LIMIT 5'
      const results = await executeQuery(sql)
      
      if (results.length === 0) {
        return { answer: "I couldn&apos;t find any speed data to analyze.", insights: [] }
      }
      
      const slowest = results[0]
      const insights = results.map((r: any) => 
        `Detector ${r.detectorId}: ${r.avg_speed.toFixed(1)} km/h average speed`
      )
      
      return {
        answer: `Based on my analysis, detector ${slowest.detectorId} has the lowest average speed at ${slowest.avg_speed.toFixed(1)} km/h. This could indicate congestion or a traffic bottleneck in that area.`,
        insights
      }
    }
    
    // Pattern 2: Specific detector query
    const detectorMatch = query.match(/detector[s]?\s+([a-z0-9]+)/i) || query.match(/([a-z]\d+)/i)
    if (detectorMatch) {
      const detectorId = detectorMatch[1].toUpperCase()
      const sql = `SELECT detectorId, AVG(speed) as avg_speed, AVG(flow) as avg_flow, AVG(occupancy) as avg_occupancy FROM timeseries_data WHERE detectorId = '${detectorId}' GROUP BY detectorId`
      const results = await executeQuery(sql)
      
      if (results.length === 0) {
        return { answer: `I couldn&apos;t find data for detector ${detectorId}. Please check if this detector exists in your dataset.`, insights: [] }
      }
      
      const data = results[0]
      const insights = [
        `Average speed: ${data.avg_speed?.toFixed(1) || 'N/A'} km/h`,
        `Average flow: ${data.avg_flow?.toFixed(0) || 'N/A'} vehicles/hour`,
        `Average occupancy: ${data.avg_occupancy?.toFixed(1) || 'N/A'}%`
      ]
      
      const condition = data.avg_speed < 40 ? 'heavy congestion' : data.avg_speed < 60 ? 'moderate traffic' : 'free-flowing traffic'
      
      return {
        answer: `Detector ${detectorId} shows ${condition}. The average speed is ${data.avg_speed?.toFixed(1)} km/h with an average flow of ${data.avg_flow?.toFixed(0)} vehicles per hour.`,
        insights
      }
    }
    
    // Pattern 3: Traffic conditions / congestion
    if (query.includes('congestion') || query.includes('condition') || query.includes('worst')) {
      const sql = 'SELECT detectorId, AVG(speed) as avg_speed, AVG(occupancy) as avg_occupancy FROM timeseries_data GROUP BY detectorId ORDER BY avg_speed ASC LIMIT 5'
      const results = await executeQuery(sql)
      
      if (results.length === 0) {
        return { answer: "I don&apos;t have enough data to analyze traffic conditions.", insights: [] }
      }
      
      const congested = results.filter((r: any) => r.avg_speed < 50)
      const insights = results.map((r: any) => 
        `Detector ${r.detectorId}: ${r.avg_speed.toFixed(1)} km/h (${r.avg_occupancy.toFixed(1)}% occupancy)`
      )
      
      if (congested.length === 0) {
        return {
          answer: "Overall traffic conditions look good! All detectors show healthy speeds with no significant congestion.",
          insights
        }
      }
      
      return {
        answer: `I&apos;ve identified ${congested.length} detector${congested.length > 1 ? 's' : ''} experiencing congestion. The worst is ${congested[0].detectorId} with an average speed of ${congested[0].avg_speed.toFixed(1)} km/h and ${congested[0].avg_occupancy.toFixed(1)}% occupancy.`,
        insights
      }
    }
    
    // Pattern 4: High occupancy
    if (query.includes('occupancy') || query.includes('busy')) {
      const sql = 'SELECT detectorId, AVG(occupancy) as avg_occupancy, MAX(occupancy) as max_occupancy FROM timeseries_data GROUP BY detectorId ORDER BY avg_occupancy DESC LIMIT 5'
      const results = await executeQuery(sql)
      
      if (results.length === 0) {
        return { answer: "I couldn&apos;t find occupancy data to analyze.", insights: [] }
      }
      
      const insights = results.map((r: any) => 
        `Detector ${r.detectorId}: ${r.avg_occupancy.toFixed(1)}% average (peak: ${r.max_occupancy.toFixed(1)}%)`
      )
      
      const busiest = results[0]
      const status = busiest.avg_occupancy > 70 ? 'heavily utilized' : busiest.avg_occupancy > 50 ? 'moderately busy' : 'light traffic'
      
      return {
        answer: `Detector ${busiest.detectorId} has the highest occupancy at ${busiest.avg_occupancy.toFixed(1)}% on average, indicating ${status}. The peak occupancy reached ${busiest.max_occupancy.toFixed(1)}%.`,
        insights
      }
    }
    
    // Pattern 5: Maximum/highest flow
    if ((query.includes('max') || query.includes('high')) && query.includes('flow')) {
      const sql = 'SELECT detectorId, AVG(flow) as avg_flow, MAX(flow) as max_flow FROM timeseries_data GROUP BY detectorId ORDER BY avg_flow DESC LIMIT 5'
      const results = await executeQuery(sql)
      
      if (results.length === 0) {
        return { answer: "I couldn&apos;t find flow data to analyze.", insights: [] }
      }
      
      const insights = results.map((r: any) => 
        `Detector ${r.detectorId}: ${r.avg_flow.toFixed(0)} vehicles/hour average (peak: ${r.max_flow.toFixed(0)})`
      )
      
      const busiest = results[0]
      
      return {
        answer: `The highest traffic flow is at detector ${busiest.detectorId} with an average of ${busiest.avg_flow.toFixed(0)} vehicles per hour. The peak flow reached ${busiest.max_flow.toFixed(0)} vehicles/hour.`,
        insights
      }
    }
    
    // Pattern 6: General overview
    if (query.includes('overview') || query.includes('summary') || query.includes('tell me about')) {
      const sql = 'SELECT COUNT(DISTINCT detectorId) as detector_count, AVG(speed) as overall_avg_speed, AVG(flow) as overall_avg_flow, AVG(occupancy) as overall_avg_occupancy FROM timeseries_data'
      const results = await executeQuery(sql)
      
      if (results.length === 0) {
        return { answer: "I don&apos;t have enough data for an overview.", insights: [] }
      }
      
      const data = results[0]
      const insights = [
        `Monitoring ${data.detector_count} detectors`,
        `Network-wide average speed: ${data.overall_avg_speed?.toFixed(1)} km/h`,
        `Average flow: ${data.overall_avg_flow?.toFixed(0)} vehicles/hour`,
        `Average occupancy: ${data.overall_avg_occupancy?.toFixed(1)}%`
      ]
      
      const condition = data.overall_avg_speed > 60 ? 'excellent' : data.overall_avg_speed > 50 ? 'good' : data.overall_avg_speed > 40 ? 'moderate' : 'congested'
      
      return {
        answer: `I&apos;m analyzing data from ${data.detector_count} detectors. The overall traffic condition is ${condition} with an average speed of ${data.overall_avg_speed?.toFixed(1)} km/h. The network is experiencing an average flow of ${data.overall_avg_flow?.toFixed(0)} vehicles per hour with ${data.overall_avg_occupancy?.toFixed(1)}% occupancy.`,
        insights
      }
    }
    
    // Default: General summary
    const sql = 'SELECT COUNT(DISTINCT detectorId) as count FROM timeseries_data'
    const results = await executeQuery(sql)
    const count = results[0]?.count || 0
    
    return {
      answer: `I&apos;m ready to analyze your traffic data! I can see ${count} detector${count !== 1 ? 's' : ''} in the dataset. Try asking me about specific detectors, traffic conditions, congestion, or flow rates.`,
      insights: [
        "Ask me about low speeds to identify congestion",
        "Inquire about specific detectors (e.g., &apos;What about detector D001?&apos;)",
        "Request occupancy analysis to find busy areas",
        "Get an overview of traffic conditions"
      ]
    }
    
  } catch (err) {
    console.error('Analysis error:', err)
    throw new Error('Unable to analyze the data. Please try rephrasing your question.')
  }
}


