'use client'

import { useState, useEffect, useMemo } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
} from 'chart.js'
import 'chartjs-adapter-date-fns'
import { DataStore } from '@/lib/dataStore'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
)

interface TimeSeriesChartProps {
  dataStore: DataStore
  selectedDetectorId: string | null
  detectorIds: string[]
  onDetectorSelect: (id: string) => void
}

export default function TimeSeriesChart({ 
  dataStore, 
  selectedDetectorId,
  detectorIds,
  onDetectorSelect 
}: TimeSeriesChartProps) {
  const [selectedKPI, setSelectedKPI] = useState<string>('')
  const availableKPIs = useMemo(() => dataStore.getAvailableKPIs(), [dataStore])

  // Set initial KPI
  useEffect(() => {
    if (availableKPIs.length > 0 && !selectedKPI) {
      setSelectedKPI(availableKPIs[0])
    }
  }, [availableKPIs, selectedKPI])

  const chartData = useMemo(() => {
    if (!selectedDetectorId || !selectedKPI || !dataStore.timeSeriesData) {
      return null
    }

    const timeSeriesData = dataStore.getTimeSeriesForDetector(selectedDetectorId)
    
    if (timeSeriesData.length === 0) {
      return null
    }

    // Ensure timestamps are Date objects and sort by timestamp
    const sortedData = [...timeSeriesData]
      .map(record => ({
        ...record,
        timestamp: record.timestamp instanceof Date ? record.timestamp : new Date(record.timestamp)
      }))
      .sort((a, b) => 
        a.timestamp.getTime() - b.timestamp.getTime()
      )

    return {
      labels: sortedData.map(d => d.timestamp),
      datasets: [
        {
          label: selectedKPI,
          data: sortedData.map(d => (d as any)[selectedKPI]),
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.1,
          fill: true,
        }
      ]
    }
  }, [selectedDetectorId, selectedKPI, dataStore])

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        type: 'time' as const,
        time: {
          unit: 'hour' as const,
        },
        title: {
          display: true,
          text: 'Time'
        }
      },
      y: {
        title: {
          display: true,
          text: selectedKPI
        }
      }
    },
    interaction: {
      mode: 'nearest' as const,
      axis: 'x' as const,
      intersect: false,
    },
  }

  if (!dataStore.timeSeriesData) {
    return (
      <div className="w-full h-96 flex items-center justify-center bg-slate-100 dark:bg-slate-700 rounded">
        <p className="text-slate-500 dark:text-slate-400">No time series data available</p>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4">
      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Detector Selector */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Select Detector
          </label>
          <select
            value={selectedDetectorId || ''}
            onChange={(e) => onDetectorSelect(e.target.value)}
            className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 dark:text-slate-200"
          >
            <option value="">Choose a detector...</option>
            {detectorIds.map(id => (
              <option key={id} value={id}>{id}</option>
            ))}
          </select>
        </div>

        {/* KPI Selector */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Select KPI
          </label>
          <select
            value={selectedKPI}
            onChange={(e) => setSelectedKPI(e.target.value)}
            className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 dark:text-slate-200"
            disabled={availableKPIs.length === 0}
          >
            {availableKPIs.length === 0 ? (
              <option value="">No KPIs available</option>
            ) : (
              availableKPIs.map(kpi => (
                <option key={kpi} value={kpi}>{kpi}</option>
              ))
            )}
          </select>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-80 bg-white dark:bg-slate-700 rounded-lg p-4">
        {chartData ? (
          <Line data={chartData} options={options} />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <p className="text-slate-500 dark:text-slate-400">
              {selectedDetectorId 
                ? 'No data available for this detector' 
                : 'Select a detector to view time series data'}
            </p>
          </div>
        )}
      </div>

      {/* Stats */}
      {chartData && selectedDetectorId && (
        <div className="grid grid-cols-3 gap-4">
          {(() => {
            const values = chartData.datasets[0].data.filter((v): v is number => v !== null && !isNaN(v as number))
            const avg = values.reduce((a, b) => a + b, 0) / values.length
            const min = Math.min(...values)
            const max = Math.max(...values)
            
            return (
              <>
                <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-3">
                  <p className="text-xs text-slate-600 dark:text-slate-400">Average</p>
                  <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    {avg.toFixed(2)}
                  </p>
                </div>
                <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-3">
                  <p className="text-xs text-slate-600 dark:text-slate-400">Minimum</p>
                  <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    {min.toFixed(2)}
                  </p>
                </div>
                <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-3">
                  <p className="text-xs text-slate-600 dark:text-slate-400">Maximum</p>
                  <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    {max.toFixed(2)}
                  </p>
                </div>
              </>
            )
          })()}
        </div>
      )}
    </div>
  )
}


