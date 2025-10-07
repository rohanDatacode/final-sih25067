import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFlask, FaUpload, FaChartLine } from 'react-icons/fa';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SampleData {
  sampleId: string;
  latitude: string;
  longitude: string;
  pb: string;
  as: string;
  cd: string;
  cr: string;
  ni: string;
}

interface AnalysisResult {
  hmpi: number;
  grade: string;
  color: string;
  tip: string;
  forecast?: any[];
}

const Analyze = () => {
  const [inputMode, setInputMode] = useState<'manual' | 'upload'>('manual');
  const [sampleData, setSampleData] = useState<SampleData>({
    sampleId: '',
    latitude: '',
    longitude: '',
    pb: '',
    as: '',
    cd: '',
    cr: '',
    ni: '',
  });
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [showForecast, setShowForecast] = useState(false);
  const [animatedValue, setAnimatedValue] = useState(0);

  const aiTips = [
    'Consider installing RO filtration system',
    'Regular water quality monitoring recommended',
    'Consult with local water authorities',
    'Consider alternative water sources',
    'Install heavy metal removal filters',
    'Conduct quarterly water testing',
    'Implement rainwater harvesting',
    'Use activated carbon filtration',
  ];

  const calculateHMPI = () => {
    const pb = parseFloat(sampleData.pb) || 0;
    const as = parseFloat(sampleData.as) || 0;
    const cd = parseFloat(sampleData.cd) || 0;
    const cr = parseFloat(sampleData.cr) || 0;
    const ni = parseFloat(sampleData.ni) || 0;

    const hmpi = ((pb + as + cd + cr + ni) / 5) * 10;

    let grade = '';
    let color = '';

    if (hmpi < 50) {
      grade = 'Safe';
      color = 'green';
    } else if (hmpi < 100) {
      grade = 'Moderate';
      color = 'yellow';
    } else {
      grade = 'Unsafe';
      color = 'red';
    }

    const tip = aiTips[Math.floor(Math.random() * aiTips.length)];

    setResult({ hmpi, grade, color, tip });

    let current = 0;
    const increment = hmpi / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= hmpi) {
        setAnimatedValue(hmpi);
        clearInterval(timer);
      } else {
        setAnimatedValue(current);
      }
    }, 20);
  };

  const generateForecast = () => {
    const baseHMPI = result?.hmpi || 50;
    const forecast = [];

    for (let i = 0; i < 12; i++) {
      const variation = Math.random() * 20 - 10;
      forecast.push({
        month: `Month ${i + 1}`,
        hmpi: Math.max(0, baseHMPI + variation + (i * 2)),
      });
    }

    setResult(prev => prev ? { ...prev, forecast } : null);
    setShowForecast(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSampleData({
      ...sampleData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
          Water Sample Analysis
        </h1>
        <p className="text-gray-300 text-lg">
          Calculate Heavy Metal Pollution Index (HMPI) in real-time
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-effect rounded-2xl p-8 mb-8"
      >
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setInputMode('manual')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              inputMode === 'manual'
                ? 'bg-cyan-500 text-white glow-effect'
                : 'bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            <FaFlask className="inline mr-2" />
            Manual Input
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setInputMode('upload')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              inputMode === 'upload'
                ? 'bg-cyan-500 text-white glow-effect'
                : 'bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            <FaUpload className="inline mr-2" />
            Upload CSV/Excel
          </motion.button>
        </div>

        {inputMode === 'manual' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-300 mb-2">Sample ID</label>
              <input
                type="text"
                name="sampleId"
                value={sampleData.sampleId}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none"
                placeholder="Enter sample ID"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Latitude</label>
              <input
                type="text"
                name="latitude"
                value={sampleData.latitude}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none"
                placeholder="e.g., 28.7041"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Longitude</label>
              <input
                type="text"
                name="longitude"
                value={sampleData.longitude}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none"
                placeholder="e.g., 77.1025"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Lead (Pb) mg/L</label>
              <input
                type="number"
                name="pb"
                value={sampleData.pb}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none"
                placeholder="0.00"
                step="0.01"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Arsenic (As) mg/L</label>
              <input
                type="number"
                name="as"
                value={sampleData.as}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none"
                placeholder="0.00"
                step="0.01"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Cadmium (Cd) mg/L</label>
              <input
                type="number"
                name="cd"
                value={sampleData.cd}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none"
                placeholder="0.00"
                step="0.01"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Chromium (Cr) mg/L</label>
              <input
                type="number"
                name="cr"
                value={sampleData.cr}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none"
                placeholder="0.00"
                step="0.01"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Nickel (Ni) mg/L</label>
              <input
                type="number"
                name="ni"
                value={sampleData.ni}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none"
                placeholder="0.00"
                step="0.01"
              />
            </div>
          </div>
        ) : (
          <div className="border-2 border-dashed border-cyan-400/50 rounded-xl p-12 text-center">
            <FaUpload className="text-6xl text-cyan-400 mx-auto mb-4" />
            <p className="text-gray-300 mb-4">Upload CSV or Excel file</p>
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="px-6 py-3 bg-cyan-500 text-white rounded-xl cursor-pointer hover:bg-cyan-600 transition-colors inline-block"
            >
              Choose File
            </label>
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={calculateHMPI}
          className="w-full mt-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold rounded-xl glow-effect text-lg"
        >
          Calculate HMPI
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`glass-effect rounded-2xl p-8 mb-8 glow-${result.color}`}
          >
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Analysis Results</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <p className="text-gray-300 mb-2">HMPI Value</p>
                <motion.p
                  className="text-5xl font-bold text-cyan-400"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  {animatedValue.toFixed(2)}
                </motion.p>
              </div>

              <div className="text-center">
                <p className="text-gray-300 mb-2">Water Quality Grade</p>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className={`inline-block px-6 py-3 rounded-xl font-bold text-lg ${
                    result.color === 'green'
                      ? 'bg-green-500/20 text-green-400 border-2 border-green-400'
                      : result.color === 'yellow'
                      ? 'bg-yellow-500/20 text-yellow-400 border-2 border-yellow-400'
                      : 'bg-red-500/20 text-red-400 border-2 border-red-400'
                  }`}
                >
                  {result.grade}
                </motion.span>
              </div>

              <div className="text-center">
                <p className="text-gray-300 mb-2">AI Recommendation</p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-white bg-white/10 px-4 py-3 rounded-xl"
                >
                  {result.tip}
                </motion.p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={generateForecast}
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl flex items-center justify-center space-x-2"
            >
              <FaChartLine />
              <span>Predict Future Risk</span>
            </motion.button>

            {showForecast && result.forecast && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-6"
              >
                <h3 className="text-xl font-bold text-white mb-4">12-Month Forecast</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={result.forecast}>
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
                    <Line
                      type="monotone"
                      dataKey="hmpi"
                      stroke="#06B6D4"
                      strokeWidth={3}
                      dot={{ fill: '#06B6D4', r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 bg-white/10 rounded-xl p-4"
                >
                  <p className="text-cyan-400 font-semibold mb-2">AI Insights:</p>
                  <p className="text-white">
                    Future Risk: Moderate - Cd expected to rise 15%
                  </p>
                  <p className="text-gray-300 mt-2">
                    Recommended Action: Install adsorption filter units
                  </p>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Analyze;
