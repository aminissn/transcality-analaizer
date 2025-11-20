// Type definitions for GeoJSON extensions
import 'geojson'

declare module 'geojson' {
  export interface FeatureCollection<G = Geometry, P = any> {
    type: 'FeatureCollection'
    features: Array<Feature<G, P>>
  }

  export interface Feature<G = Geometry, P = any> {
    type: 'Feature'
    id?: string | number
    geometry: G
    properties: P
  }
}


