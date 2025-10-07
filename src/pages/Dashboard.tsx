import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaIndustry } from 'react-icons/fa';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const Dashboard = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [showTriangulation, setShowTriangulation] = useState(false);

  const forecastData = [
    { month: 'Jan', hmpi: 65, pb: 0.03, as: 0.02, cd: 0.02, cr: 0.03, ni: 0.02 },
    { month: 'Feb', hmpi: 68, pb: 0.03, as: 0.03, cd: 0.02, cr: 0.03, ni: 0.02 },
    { month: 'Mar', hmpi: 72, pb: 0.04, as: 0.03, cd: 0.02, cr: 0.03, ni: 0.02 },
    { month: 'Apr', hmpi: 75, pb: 0.04, as: 0.03, cd: 0.03, cr: 0.04, ni: 0.03 },
    { month: 'May', hmpi: 78, pb: 0.04, as: 0.03, cd: 0.03, cr: 0.04, ni: 0.03 },
    { month: 'Jun', hmpi: 82, pb: 0.05, as: 0.04, cd: 0.03, cr: 0.04, ni: 0.03 },
    { month: 'Jul', hmpi: 85, pb: 0.05, as: 0.04, cd: 0.03, cr: 0.04, ni: 0.03 },
    { month: 'Aug', hmpi: 88, pb: 0.05, as: 0.04, cd: 0.04, cr: 0.05, ni: 0.04 },
    { month: 'Sep', hmpi: 90, pb: 0.05, as: 0.04, cd: 0.04, cr: 0.05, ni: 0.04 },
    { month: 'Oct', hmpi: 92, pb: 0.06, as: 0.05, cd: 0.04, cr: 0.05, ni: 0.04 },
    { month: 'Nov', hmpi: 94, pb: 0.06, as: 0.05, cd: 0.04, cr: 0.05, ni: 0.04 },
    { month: 'Dec', hmpi: 96, pb: 0.06, as: 0.05, cd: 0.05, cr: 0.05, ni: 0.04 },
  ];

  const metalComparison = [
    { metal: 'Pb', current: 0.05, safe: 0.01, limit: 0.1 },
    { metal: 'As', current: 0.04, safe: 0.01, limit: 0.05 },
    { metal: 'Cd', current: 0.03, safe: 0.003, limit: 0.01 },
    { metal: 'Cr', current: 0.04, safe: 0.05, limit: 0.1 },
    { metal: 'Ni', current: 0.03, safe: 0.02, limit: 0.07 },
  ];

  const industries = [
    'Textile Manufacturing Plant',
    'Chemical Processing Unit',
    'Mining Operations',
    'Battery Factory',
    'Metal Plating Facility',
  ];

  const handleTriangulation = () => {
    if (selectedIndustry) {
      setShowTriangulation(true);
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
          Predictive Risk Forecasting
        </h1>
        <p className="text-gray-300 text-lg">
          AI-powered insights and contamination source analysis
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-effect rounded-2xl p-6 glow-effect"
        >
          <p className="text-gray-300 mb-2">Current HMPI</p>
          <p className="text-4xl font-bold text-cyan-400">65.2</p>
          <p className="text-green-400 text-sm mt-2">Within safe range</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-effect rounded-2xl p-6 glow-effect"
        >
          <p className="text-gray-300 mb-2">Predicted HMPI (12M)</p>
          <p className="text-4xl font-bold text-yellow-400">96.0</p>
          <p className="text-yellow-400 text-sm mt-2">+47% increase trend</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-effect rounded-2xl p-6 glow-effect"
        >
          <p className="text-gray-300 mb-2">Risk Level</p>
          <p className="text-4xl font-bold text-orange-400">Moderate</p>
          <p className="text-orange-400 text-sm mt-2">Action required soon</p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-effect rounded-2xl p-8 mb-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6">12-Month HMPI Forecast</h2>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(6, 182, 212, 0.5)',
                borderRadius: '12px',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="hmpi"
              stroke="#06B6D4"
              strokeWidth={3}
              dot={{ fill: '#06B6D4', r: 5 }}
              name="HMPI"
            />
          </LineChart>
        </ResponsiveContainer>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl p-6 border border-cyan-400/30"
        >
          <div className="flex items-start space-x-3">
            <FaBrain className="text-3xl text-cyan-400 mt-1" />
            <div>
              <p className="text-cyan-400 font-semibold mb-2">AI Insights</p>
              <p className="text-white mb-2">
                Future Risk: Moderate - Cd expected to rise 15% over next 12 months
              </p>
              <p className="text-gray-300">
                Recommended Action: Install adsorption filter units and conduct quarterly monitoring
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-effect rounded-2xl p-8 mb-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6">Metal Concentration Comparison</h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={metalComparison}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="metal" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(6, 182, 212, 0.5)',
                borderRadius: '12px',
              }}
            />
            <Legend />
            <Bar dataKey="current" fill="#06B6D4" name="Current Level" />
            <Bar dataKey="safe" fill="#22C55E" name="Safe Level" />
            <Bar dataKey="limit" fill="#EF4444" name="Max Limit" />
          </BarChart>
        </ResponsiveContainer>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
          {metalComparison.map((metal) => (
            <div
              key={metal.metal}
              className={`bg-white/5 rounded-xl p-4 border-2 ${
                metal.current > metal.safe
                  ? metal.current > metal.limit
                    ? 'border-red-400'
                    : 'border-yellow-400'
                  : 'border-green-400'
              }`}
            >
              <p className="text-gray-300 text-sm mb-1">{metal.metal}</p>
              <p className="text-2xl font-bold text-white">{metal.current}</p>
              <p className="text-xs text-gray-400 mt-1">mg/L</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-effect rounded-2xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <FaIndustry className="mr-3 text-cyan-400" />
          AI-Powered Source Triangulation
        </h2>

        <div className="mb-6">
          <label className="block text-gray-300 mb-3">
            Select Nearby Industrial Sources
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {industries.map((industry) => (
              <motion.button
                key={industry}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedIndustry(industry)}
                className={`p-4 rounded-xl text-left transition-all ${
                  selectedIndustry === industry
                    ? 'bg-cyan-500/30 border-2 border-cyan-400 text-white'
                    : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10'
                }`}
              >
                <FaIndustry className="inline mr-2" />
                {industry}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleTriangulation}
          disabled={!selectedIndustry}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
            selectedIndustry
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white glow-effect'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
        >
          Run AI Triangulation Analysis
        </motion.button>

        {showTriangulation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6"
          >
            <div className="relative bg-slate-800/50 rounded-xl p-8 mb-4">
              <svg viewBox="0 0 600 400" className="w-full h-full">
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <motion.circle
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  cx="300"
                  cy="200"
                  r="15"
                  fill="#EF4444"
                  filter="url(#glow)"
                />
                <text x="300" y="240" textAnchor="middle" fill="#EF4444" fontSize="12">
                  Contamination Site
                </text>

                <motion.circle
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  cx="150"
                  cy="100"
                  r="12"
                  fill="#06B6D4"
                  filter="url(#glow)"
                />
                <text x="150" y="85" textAnchor="middle" fill="#06B6D4" fontSize="11">
                  Industry A
                </text>

                <motion.circle
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                  cx="450"
                  cy="120"
                  r="12"
                  fill="#06B6D4"
                  filter="url(#glow)"
                />
                <text x="450" y="105" textAnchor="middle" fill="#06B6D4" fontSize="11">
                  Industry B
                </text>

                <motion.circle
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 }}
                  cx="300"
                  cy="350"
                  r="12"
                  fill="#06B6D4"
                  filter="url(#glow)"
                />
                <text x="300" y="375" textAnchor="middle" fill="#06B6D4" fontSize="11">
                  Industry C
                </text>

                <motion.line
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  x1="150"
                  y1="100"
                  x2="300"
                  y2="200"
                  stroke="#06B6D4"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  filter="url(#glow)"
                />

                <motion.line
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.6, duration: 1 }}
                  x1="450"
                  y1="120"
                  x2="300"
                  y2="200"
                  stroke="#06B6D4"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  filter="url(#glow)"
                />

                <motion.line
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.7, duration: 1 }}
                  x1="300"
                  y1="350"
                  x2="300"
                  y2="200"
                  stroke="#06B6D4"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  filter="url(#glow)"
                />
              </svg>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-400/30"
            >
              <div className="flex items-start space-x-3">
                <FaBrain className="text-3xl text-purple-400 mt-1" />
                <div>
                  <p className="text-purple-400 font-semibold mb-2">AI Analysis Result</p>
                  <p className="text-white font-bold text-lg mb-2">
                    Probable contamination origin: Industrial effluent near Zone B (80% confidence)
                  </p>
                  <p className="text-gray-300 mb-3">
                    Pattern analysis suggests {selectedIndustry} as primary pollution source based
                    on metal signature matching and geographical proximity.
                  </p>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="bg-white/5 rounded-lg p-3">
                      <p className="text-gray-400 text-sm">Confidence Level</p>
                      <p className="text-cyan-400 font-bold text-xl">80%</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <p className="text-gray-400 text-sm">Distance</p>
                      <p className="text-cyan-400 font-bold text-xl">2.3 km</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;
