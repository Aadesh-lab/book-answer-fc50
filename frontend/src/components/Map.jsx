import React from 'react';
import { MapPin } from 'lucide-react';

const Map = () => {
  return (
    <div className="relative h-96 bg-gray-100">
      {/* TODO: Replace with actual map integration (Google Maps, Mapbox, etc.) */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Interactive Map</h3>
          <p className="text-gray-500">Map integration coming soon</p>
          <p className="text-sm text-gray-400 mt-2">123 Business Street, New York, NY</p>
        </div>
      </div>
      
      {/* Overlay for map placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 opacity-50" />
      
      {/* Map controls placeholder */}
      <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-md p-2 space-y-2">
        <button className="block w-8 h-8 bg-gray-200 rounded hover:bg-gray-300 transition" title="Zoom in">
          <span className="text-xs font-bold">+</span>
        </button>
        <button className="block w-8 h-8 bg-gray-200 rounded hover:bg-gray-300 transition" title="Zoom out">
          <span className="text-xs font-bold">−</span>
        </button>
      </div>

      {/* Location marker */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="absolute -inset-2 bg-blue-400 rounded-full animate-ping opacity-75" />
          <MapPin className="relative h-8 w-8 text-blue-600 fill-current" />
        </div>
      </div>
    </div>
  );
};

export default Map;