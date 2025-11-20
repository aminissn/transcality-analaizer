# 🚦 Transcality Analyzer

Interactive Traffic Data Analysis - AI-Powered Insights in Your Browser

## ✨ Features

### 📊 Data Upload & Visualization
- **Drag & drop** support for CSV, GeoJSON, and Shapefile formats
- **Automatic data inspection** with field detection
- Support for spatial and time series traffic data

### 🗺️ Interactive Map Visualization
- MapLibre GL powered maps (open-source, no API key required)
- Clickable detector markers with detailed information
- Automatic viewport adjustment

### 📈 Time Series Analysis
- Interactive charts with Chart.js
- Multiple KPI selection (speed, flow, occupancy, density)
- Real-time statistics display

### 🤖 AI-Assisted Analysis
- **Natural language queries** - Ask questions in plain English
- **Data-backed responses** - Get conversational answers with insights
- **No API keys required** - Uses pattern matching and DuckDB
- Examples:
  - "Which detectors have the lowest average speed?"
  - "Tell me about traffic conditions"
  - "What's happening with detector D001?"

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd Transcality-analyzer
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Sample Data

Sample datasets are included in `public/sample-data/`:
- `detectors.csv` - Detector locations
- `traffic-timeseries.csv` - Traffic measurements

## 🛠️ Tech Stack

- **Framework:** Next.js 14 + React 18
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3
- **Database:** DuckDB-WASM (in-browser SQL)
- **Mapping:** MapLibre GL (open-source)
- **Charts:** Chart.js
- **Data Parsing:** Papa Parse, shapefile

## 📝 License

MIT License - Built for traffic engineers and data analysts ❤️


