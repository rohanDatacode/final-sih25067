import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell, FaEnvelope, FaSms, FaCheckCircle } from 'react-icons/fa';

const Alerts = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
  });
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailEnabled || smsEnabled) {
      setShowConfirmation(true);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <FaBell className="text-6xl text-cyan-400 mx-auto mb-4 animate-wave" />
        <h1 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
          Personalized Water Safety Alerts
        </h1>
        <p className="text-gray-300 text-lg">
          Stay informed when water quality exceeds safe limits in your area
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-effect rounded-2xl p-8 mb-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6">Configure Your Alerts</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-300 mb-2">Full Name</label>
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
                placeholder="City or Pin Code"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required={emailEnabled}
                disabled={!emailEnabled}
                className={`w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none ${
                  !emailEnabled ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required={smsEnabled}
                disabled={!smsEnabled}
                className={`w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400 focus:outline-none ${
                  !smsEnabled ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-white font-semibold">Alert Delivery Methods</p>

            <motion.div
              whileHover={{ scale: 1.02 }}
              onClick={() => setEmailEnabled(!emailEnabled)}
              className={`p-6 rounded-xl cursor-pointer transition-all ${
                emailEnabled
                  ? 'bg-cyan-500/20 border-2 border-cyan-400'
                  : 'bg-white/5 border border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div
                  className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${
                    emailEnabled
                      ? 'bg-cyan-500 border-cyan-500'
                      : 'border-white/30 bg-transparent'
                  }`}
                >
                  {emailEnabled && <FaCheckCircle className="text-white text-sm" />}
                </div>
                <FaEnvelope className="text-3xl text-cyan-400" />
                <div className="flex-1">
                  <p className="text-white font-semibold text-lg">Email Alerts</p>
                  <p className="text-gray-300 text-sm">
                    Receive detailed reports and analysis via email
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              onClick={() => setSmsEnabled(!smsEnabled)}
              className={`p-6 rounded-xl cursor-pointer transition-all ${
                smsEnabled
                  ? 'bg-teal-500/20 border-2 border-teal-400'
                  : 'bg-white/5 border border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div
                  className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${
                    smsEnabled ? 'bg-teal-500 border-teal-500' : 'border-white/30 bg-transparent'
                  }`}
                >
                  {smsEnabled && <FaCheckCircle className="text-white text-sm" />}
                </div>
                <FaSms className="text-3xl text-teal-400" />
                <div className="flex-1">
                  <p className="text-white font-semibold text-lg">SMS Alerts</p>
                  <p className="text-gray-300 text-sm">
                    Instant notifications for critical water quality issues
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={!emailEnabled && !smsEnabled}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
              emailEnabled || smsEnabled
                ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white glow-effect'
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
            }`}
          >
            Activate Alerts
          </motion.button>
        </form>
      </motion.div>

      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass-effect rounded-2xl p-8 glow-green"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <FaCheckCircle className="text-6xl text-green-400 mx-auto mb-4" />
              </motion.div>

              <h2 className="text-3xl font-bold text-white mb-4">Alerts Activated!</h2>

              <div className="max-w-2xl mx-auto space-y-4">
                <div className="bg-white/5 rounded-xl p-6">
                  <p className="text-cyan-400 font-semibold mb-2">
                    You'll be notified when HMPI exceeds safe limits
                  </p>
                  <p className="text-gray-300">
                    Our AI monitors water quality 24/7 and will send you personalized alerts based
                    on your location.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {emailEnabled && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-cyan-500/10 rounded-xl p-4 border border-cyan-400/30"
                    >
                      <FaEnvelope className="text-2xl text-cyan-400 mb-2" />
                      <p className="text-white font-semibold">Email Alerts Active</p>
                      <p className="text-gray-300 text-sm">{formData.email}</p>
                    </motion.div>
                  )}

                  {smsEnabled && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-teal-500/10 rounded-xl p-4 border border-teal-400/30"
                    >
                      <FaSms className="text-2xl text-teal-400 mb-2" />
                      <p className="text-white font-semibold">SMS Alerts Active</p>
                      <p className="text-gray-300 text-sm">{formData.phone}</p>
                    </motion.div>
                  )}
                </div>

                <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-400/30">
                  <p className="text-purple-400 font-semibold mb-2">What to Expect</p>
                  <ul className="text-left text-gray-300 space-y-2">
                    <li className="flex items-start">
                      <span className="text-cyan-400 mr-2">•</span>
                      Real-time notifications when contamination levels rise
                    </li>
                    <li className="flex items-start">
                      <span className="text-cyan-400 mr-2">•</span>
                      Weekly water quality summaries for your area
                    </li>
                    <li className="flex items-start">
                      <span className="text-cyan-400 mr-2">•</span>
                      Actionable recommendations from AI analysis
                    </li>
                    <li className="flex items-start">
                      <span className="text-cyan-400 mr-2">•</span>
                      Early warnings about predicted contamination risks
                    </li>
                  </ul>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowConfirmation(false)}
                  className="px-8 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors"
                >
                  Configure More Settings
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!showConfirmation && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="glass-effect rounded-2xl p-6">
            <div className="text-cyan-400 text-3xl mb-3">⚡</div>
            <h3 className="text-white font-bold mb-2">Instant Notifications</h3>
            <p className="text-gray-300 text-sm">
              Get alerted within minutes of contamination detection
            </p>
          </div>

          <div className="glass-effect rounded-2xl p-6">
            <div className="text-teal-400 text-3xl mb-3">🎯</div>
            <h3 className="text-white font-bold mb-2">Location-Specific</h3>
            <p className="text-gray-300 text-sm">
              Only receive alerts relevant to your area
            </p>
          </div>

          <div className="glass-effect rounded-2xl p-6">
            <div className="text-purple-400 text-3xl mb-3">🤖</div>
            <h3 className="text-white font-bold mb-2">AI-Powered</h3>
            <p className="text-gray-300 text-sm">
              Smart filtering reduces false alarms by 95%
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Alerts;
