import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUsers, FaCamera, FaTrophy, FaCheckCircle } from 'react-icons/fa';

const Community = () => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    complaintType: '',
    description: '',
  });
  const [showToast, setShowToast] = useState(false);

  const complaintTypes = [
    'Contaminated Water Supply',
    'Industrial Discharge',
    'Sewage Leak',
    'Water Color Change',
    'Unusual Odor',
    'Other',
  ];

  const leaderboard = [
    { city: 'Mumbai', reports: 1247, resolved: 89, score: 94 },
    { city: 'Delhi', reports: 1156, resolved: 85, score: 91 },
    { city: 'Bangalore', reports: 1089, resolved: 92, score: 95 },
    { city: 'Chennai', reports: 987, resolved: 88, score: 93 },
    { city: 'Hyderabad', reports: 865, resolved: 86, score: 90 },
    { city: 'Kolkata', reports: 823, resolved: 83, score: 88 },
    { city: 'Pune', reports: 756, resolved: 91, score: 94 },
    { city: 'Ahmedabad', reports: 698, resolved: 87, score: 92 },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
    setFormData({
      name: '',
      location: '',
      complaintType: '',
      description: '',
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
          Community Vigilance Portal
        </h1>
        <p className="text-gray-300 text-lg">
          Report water quality issues and help protect your community
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-effect rounded-2xl p-8 mb-8 border-2 border-cyan-400/30"
      >
        <div className="flex items-center justify-center space-x-3 mb-6">
          <FaUsers className="text-3xl text-cyan-400" />
          <h2 className="text-2xl font-bold text-white">
            You are part of India's Smart Water Guardians Network
          </h2>
        </div>
        <p className="text-center text-gray-300">
          Together we monitor, protect, and ensure safe drinking water for every citizen
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-effect rounded-2xl p-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Submit Water Quality Report</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none"
                placeholder="City, State or Pin Code"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Complaint Type</label>
              <select
                name="complaintType"
                value={formData.complaintType}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="" className="bg-slate-900">
                  Select complaint type
                </option>
                {complaintTypes.map((type) => (
                  <option key={type} value={type} className="bg-slate-900">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none resize-none"
                placeholder="Describe the issue in detail..."
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Upload Photo (Optional)</label>
              <div className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center hover:border-cyan-400 transition-colors cursor-pointer">
                <FaCamera className="text-4xl text-cyan-400 mx-auto mb-2" />
                <p className="text-gray-300 text-sm">Click to upload photo evidence</p>
                <input type="file" accept="image/*" className="hidden" id="photo-upload" />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold rounded-xl glow-effect text-lg"
            >
              Submit Report
            </motion.button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-effect rounded-2xl p-8"
        >
          <div className="flex items-center space-x-3 mb-6">
            <FaTrophy className="text-3xl text-yellow-400" />
            <h2 className="text-2xl font-bold text-white">City Leaderboard</h2>
          </div>

          <div className="space-y-4">
            {leaderboard.map((city, index) => (
              <motion.div
                key={city.city}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        index === 0
                          ? 'bg-yellow-500 text-slate-900'
                          : index === 1
                          ? 'bg-gray-400 text-slate-900'
                          : index === 2
                          ? 'bg-amber-600 text-white'
                          : 'bg-white/10 text-gray-300'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{city.city}</p>
                      <p className="text-gray-400 text-sm">{city.reports} reports</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-cyan-400 font-bold text-xl">{city.score}</p>
                    <p className="text-gray-400 text-xs">Score</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Resolution Rate</span>
                    <span className="text-green-400 font-semibold">{city.resolved}%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${city.resolved}%` }}
                      transition={{ delay: 0.5 + index * 0.05, duration: 1 }}
                      className="bg-gradient-to-r from-cyan-500 to-green-500 h-2 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-6 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 rounded-xl p-6 border border-cyan-400/30"
          >
            <p className="text-cyan-400 font-semibold mb-2">Community Impact</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-3xl font-bold text-white">8,621</p>
                <p className="text-gray-300 text-sm">Total Reports</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-green-400">88%</p>
                <p className="text-gray-300 text-sm">Avg. Resolution</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 glass-effect rounded-2xl p-6 glow-green max-w-md shadow-2xl z-50"
          >
            <div className="flex items-start space-x-4">
              <FaCheckCircle className="text-3xl text-green-400 flex-shrink-0" />
              <div>
                <p className="text-white font-bold text-lg mb-1">Report Received!</p>
                <p className="text-gray-300 text-sm">
                  AI will verify & notify authorities. Thank you for keeping our water safe!
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Community;
