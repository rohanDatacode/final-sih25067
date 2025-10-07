import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkerAlt, FaCube } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Location {
  id: number;
  name: string;
  state: string;
  lat: number;
  lng: number;
  mapX: number;
  mapY: number;
  hmpi: number;
  risk: 'safe' | 'moderate' | 'unsafe';
  metals: {
    pb: number;
    as: number;
    cd: number;
    cr: number;
    ni: number;
  };
}

const PollutionMap = () => {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [mapMode, setMapMode] = useState<'2d' | '3d'>('2d');

  const locations: Location[] = [
    {
      id: 1,
      name: 'Delhi NCR',
      state: 'Delhi',
      lat: 28.7041,
      lng: 77.1025,
      mapX: 52,
      mapY: 28,
      hmpi: 95,
      risk: 'moderate',
      metals: { pb: 0.05, as: 0.03, cd: 0.02, cr: 0.04, ni: 0.03 },
    },
    {
      id: 2,
      name: 'Mumbai',
      state: 'Maharashtra',
      lat: 19.0760,
      lng: 72.8777,
      mapX: 38,
      mapY: 52,
      hmpi: 45,
      risk: 'safe',
      metals: { pb: 0.02, as: 0.01, cd: 0.01, cr: 0.02, ni: 0.01 },
    },
    {
      id: 3,
      name: 'Kolkata',
      state: 'West Bengal',
      lat: 22.5726,
      lng: 88.3639,
      mapX: 68,
      mapY: 43,
      hmpi: 125,
      risk: 'unsafe',
      metals: { pb: 0.08, as: 0.06, cd: 0.04, cr: 0.05, ni: 0.04 },
    },
    {
      id: 4,
      name: 'Chennai',
      state: 'Tamil Nadu',
      lat: 13.0827,
      lng: 80.2707,
      mapX: 56,
      mapY: 68,
      hmpi: 55,
      risk: 'moderate',
      metals: { pb: 0.03, as: 0.02, cd: 0.01, cr: 0.02, ni: 0.02 },
    },
    {
      id: 5,
      name: 'Bangalore',
      state: 'Karnataka',
      lat: 12.9716,
      lng: 77.5946,
      mapX: 50,
      mapY: 70,
      hmpi: 38,
      risk: 'safe',
      metals: { pb: 0.02, as: 0.01, cd: 0.01, cr: 0.01, ni: 0.01 },
    },
    {
      id: 6,
      name: 'Hyderabad',
      state: 'Telangana',
      lat: 17.3850,
      lng: 78.4867,
      mapX: 52,
      mapY: 57,
      hmpi: 72,
      risk: 'moderate',
      metals: { pb: 0.04, as: 0.03, cd: 0.02, cr: 0.03, ni: 0.02 },
    },
    {
      id: 7,
      name: 'Ahmedabad',
      state: 'Gujarat',
      lat: 23.0225,
      lng: 72.5714,
      mapX: 38,
      mapY: 42,
      hmpi: 88,
      risk: 'moderate',
      metals: { pb: 0.05, as: 0.04, cd: 0.03, cr: 0.03, ni: 0.03 },
    },
    {
      id: 8,
      name: 'Pune',
      state: 'Maharashtra',
      lat: 18.5204,
      lng: 73.8567,
      mapX: 42,
      mapY: 54,
      hmpi: 42,
      risk: 'safe',
      metals: { pb: 0.02, as: 0.01, cd: 0.01, cr: 0.02, ni: 0.01 },
    },
    {
      id: 9,
      name: 'Jaipur',
      state: 'Rajasthan',
      lat: 26.9124,
      lng: 75.7873,
      mapX: 46,
      mapY: 33,
      hmpi: 65,
      risk: 'moderate',
      metals: { pb: 0.03, as: 0.02, cd: 0.02, cr: 0.03, ni: 0.02 },
    },
    {
      id: 10,
      name: 'Lucknow',
      state: 'Uttar Pradesh',
      lat: 26.8467,
      lng: 80.9462,
      mapX: 58,
      mapY: 34,
      hmpi: 110,
      risk: 'unsafe',
      metals: { pb: 0.06, as: 0.05, cd: 0.04, cr: 0.05, ni: 0.04 },
    },
    {
      id: 11,
      name: 'Surat',
      state: 'Gujarat',
      lat: 21.1702,
      lng: 72.8311,
      mapX: 40,
      mapY: 46,
      hmpi: 78,
      risk: 'moderate',
      metals: { pb: 0.04, as: 0.03, cd: 0.03, cr: 0.03, ni: 0.03 },
    },
    {
      id: 12,
      name: 'Bhopal',
      state: 'Madhya Pradesh',
      lat: 23.2599,
      lng: 77.4126,
      mapX: 50,
      mapY: 41,
      hmpi: 58,
      risk: 'moderate',
      metals: { pb: 0.03, as: 0.02, cd: 0.02, cr: 0.02, ni: 0.02 },
    },
    {
      id: 13,
      name: 'Kochi',
      state: 'Kerala',
      lat: 9.9312,
      lng: 76.2673,
      mapX: 48,
      mapY: 76,
      hmpi: 35,
      risk: 'safe',
      metals: { pb: 0.01, as: 0.01, cd: 0.01, cr: 0.01, ni: 0.01 },
    },
    {
      id: 14,
      name: 'Patna',
      state: 'Bihar',
      lat: 25.5941,
      lng: 85.1376,
      mapX: 64,
      mapY: 36,
      hmpi: 102,
      risk: 'unsafe',
      metals: { pb: 0.06, as: 0.05, cd: 0.04, cr: 0.04, ni: 0.04 },
    },
    {
      id: 15,
      name: 'Visakhapatnam',
      state: 'Andhra Pradesh',
      lat: 17.6869,
      lng: 83.2185,
      mapX: 62,
      mapY: 58,
      hmpi: 52,
      risk: 'moderate',
      metals: { pb: 0.03, as: 0.02, cd: 0.02, cr: 0.02, ni: 0.02 },
    },
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'safe':
        return 'text-green-400 bg-green-500/20 border-green-400';
      case 'moderate':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-400';
      case 'unsafe':
        return 'text-red-400 bg-red-500/20 border-red-400';
      default:
        return 'text-gray-400 bg-gray-500/20 border-gray-400';
    }
  };

  const getMarkerColor = (risk: string) => {
    switch (risk) {
      case 'safe':
        return '#22C55E';
      case 'moderate':
        return '#EAB308';
      case 'unsafe':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
          Smart Pollution Map
        </h1>
        <p className="text-gray-300 text-lg">
          Interactive visualization of water quality across India
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-effect rounded-2xl p-6 mb-8"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h2 className="text-xl font-bold text-white">Real-Time India Water Quality Map</h2>
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMapMode('2d')}
              className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                mapMode === '2d'
                  ? 'bg-cyan-500 text-white glow-effect'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              <FaMapMarkerAlt className="inline mr-2" />
              2D Map
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMapMode('3d')}
              className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                mapMode === '3d'
                  ? 'bg-cyan-500 text-white glow-effect'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              <FaCube className="inline mr-2" />
              AR/VR Mode
            </motion.button>
          </div>
        </div>

        <div className="relative bg-slate-800/50 rounded-xl p-4 overflow-hidden" style={{ minHeight: '600px' }}>
          <div className="relative w-full h-full flex items-center justify-center" style={{ minHeight: '550px' }}>
            <img
              src="/india-map.png"
              alt="India Map"
              className={`w-full max-w-2xl h-auto object-contain rounded-lg transition-all duration-500 ${
                mapMode === '3d' ? 'brightness-75 blur-sm' : 'brightness-90'
              }`}
              style={{
                filter: mapMode === '3d'
                  ? 'brightness(0.75) blur(2px) drop-shadow(0 0 30px rgba(6, 182, 212, 0.6))'
                  : 'brightness(0.9) contrast(1.1)',
              }}
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full max-w-2xl h-full">
                {locations.map((location) => (
                  <motion.div
                    key={location.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: location.id * 0.1, duration: 0.5 }}
                    className="absolute cursor-pointer group"
                    style={{
                      left: `${location.mapX}%`,
                      top: `${location.mapY}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    onClick={() => setSelectedLocation(location)}
                  >
                    {mapMode === '3d' ? (
                      <div className="relative flex flex-col items-center">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${location.hmpi}px` }}
                          transition={{ duration: 1, delay: location.id * 0.1 }}
                          className="w-4 rounded-t-lg mb-1"
                          style={{
                            backgroundColor: getMarkerColor(location.risk),
                            boxShadow: `0 0 20px ${getMarkerColor(location.risk)}`,
                            background: `linear-gradient(to top, ${getMarkerColor(location.risk)}00, ${getMarkerColor(location.risk)})`,
                            borderTop: `3px solid ${getMarkerColor(location.risk)}`,
                          }}
                        />
                        <motion.div
                          animate={{
                            scale: [1, 1.2, 1],
                            boxShadow: [
                              `0 0 10px ${getMarkerColor(location.risk)}`,
                              `0 0 25px ${getMarkerColor(location.risk)}`,
                              `0 0 10px ${getMarkerColor(location.risk)}`,
                            ],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-5 h-5 rounded-full"
                          style={{
                            backgroundColor: getMarkerColor(location.risk),
                          }}
                        />
                      </div>
                    ) : (
                      <div className="relative">
                        <motion.div
                          whileHover={{ scale: 1.3 }}
                          className="w-6 h-6 rounded-full relative z-10"
                          style={{
                            backgroundColor: getMarkerColor(location.risk),
                            boxShadow: `0 0 15px ${getMarkerColor(location.risk)}`,
                          }}
                        />

                        <motion.div
                          animate={{
                            scale: [1, 2.5],
                            opacity: [0.8, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: location.id * 0.2,
                          }}
                          className="absolute inset-0 rounded-full"
                          style={{
                            border: `2px solid ${getMarkerColor(location.risk)}`,
                          }}
                        />
                        <motion.div
                          animate={{
                            scale: [1, 2.5],
                            opacity: [0.8, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: location.id * 0.2 + 0.5,
                          }}
                          className="absolute inset-0 rounded-full"
                          style={{
                            border: `2px solid ${getMarkerColor(location.risk)}`,
                          }}
                        />
                      </div>
                    )}

                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: location.id * 0.1 + 0.3 }}
                      className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <div className="glass-effect px-3 py-1 rounded-lg text-xs font-semibold text-white shadow-lg">
                        {location.name}
                        <div className="text-[10px] text-gray-300">HMPI: {location.hmpi}</div>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 left-4 glass-effect rounded-xl p-4 z-10">
            <h3 className="text-white font-semibold mb-3 text-sm">Legend</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-green-500 glow-green"></div>
                <span className="text-gray-300 text-xs">Safe (HMPI &lt; 50)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-yellow-500 glow-yellow"></div>
                <span className="text-gray-300 text-xs">Moderate (50-100)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-red-500 glow-red"></div>
                <span className="text-gray-300 text-xs">Unsafe (&gt; 100)</span>
              </div>
            </div>
          </div>

          <div className="absolute top-4 right-4 glass-effect rounded-xl p-4 z-10">
            <div className="text-cyan-400 text-sm font-semibold">
              {locations.length} Cities Monitored
            </div>
            <div className="text-gray-300 text-xs mt-1">Real-time data</div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedLocation && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="glass-effect rounded-2xl p-8"
          >
            <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  {selectedLocation.name}
                </h2>
                <p className="text-gray-300">{selectedLocation.state}</p>
                <p className="text-gray-400 text-sm mt-1">
                  Coordinates: {selectedLocation.lat.toFixed(4)}°N, {selectedLocation.lng.toFixed(4)}°E
                </p>
              </div>
              <span
                className={`px-4 py-2 rounded-xl font-bold border-2 ${getRiskColor(
                  selectedLocation.risk
                )}`}
              >
                {selectedLocation.risk.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-4">HMPI Analysis</h3>
                <div className="bg-white/5 rounded-xl p-6 mb-4">
                  <p className="text-gray-300 mb-2">Heavy Metal Pollution Index</p>
                  <p className="text-5xl font-bold text-cyan-400">
                    {selectedLocation.hmpi.toFixed(1)}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-white font-semibold">Metal Concentrations (mg/L)</h4>
                  {Object.entries(selectedLocation.metals).map(([metal, value]) => (
                    <div key={metal} className="flex justify-between items-center bg-white/5 rounded-lg p-3">
                      <span className="text-gray-300 uppercase font-semibold">{metal}</span>
                      <span className="text-cyan-400 font-semibold">{value.toFixed(3)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-4">Metal Breakdown</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart
                    data={Object.entries(selectedLocation.metals).map(([name, value]) => ({
                      name: name.toUpperCase(),
                      value: value,
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        border: '1px solid rgba(6, 182, 212, 0.5)',
                        borderRadius: '12px',
                      }}
                    />
                    <Bar dataKey="value" fill="#06B6D4" />
                  </BarChart>
                </ResponsiveContainer>

                <div className="mt-4 bg-cyan-500/10 rounded-xl p-4 border border-cyan-400/30">
                  <p className="text-cyan-400 font-semibold mb-2">AI Analysis</p>
                  <p className="text-white text-sm">
                    {selectedLocation.risk === 'unsafe'
                      ? 'Immediate action required. High contamination levels detected. Consider alternative water sources and install advanced filtration systems.'
                      : selectedLocation.risk === 'moderate'
                      ? 'Regular monitoring recommended. Consider installing filtration systems and conducting quarterly water quality tests.'
                      : 'Water quality within safe limits. Continue routine monitoring and maintain current safety protocols.'}
                  </p>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedLocation(null)}
              className="w-full mt-6 py-3 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-colors"
            >
              Close Details
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PollutionMap;
