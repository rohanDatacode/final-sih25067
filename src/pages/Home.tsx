import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaBrain, FaMap, FaUsers, FaChartLine, FaBell } from 'react-icons/fa';
import { FaDroplet } from 'react-icons/fa6';

const Home = () => {
  const features = [
    {
      icon: <FaBrain className="text-4xl" />,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning algorithms detect and predict contamination patterns',
    },
    {
      icon: <FaMap className="text-4xl" />,
      title: 'Smart Pollution Map',
      description: 'Interactive visualization with AR/VR simulation capabilities',
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: 'Community Vigilance',
      description: 'Citizen-powered reporting system for real-time water safety monitoring',
    },
    {
      icon: <FaChartLine className="text-4xl" />,
      title: 'Predictive Analytics',
      description: 'Forecast future contamination risks with 12-month projections',
    },
    {
      icon: <FaBell className="text-4xl" />,
      title: 'Smart Alerts',
      description: 'Personalized notifications when water quality exceeds safe limits',
    },
    {
      icon: <FaDroplet className="text-4xl" />,
      title: 'HMPI Calculator',
      description: 'Automated Heavy Metal Pollution Index computation in real-time',
    },
  ];

  const floatingIcons = [
    { icon: <FaBrain />, delay: 0, position: 'top-20 left-10' },
    { icon: <FaMap />, delay: 0.5, position: 'top-40 right-20' },
    { icon: <FaUsers />, delay: 1, position: 'bottom-40 left-20' },
  ];

  return (
    <div className="relative overflow-hidden">
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 0.2, y: 0 }}
          transition={{ delay: item.delay, duration: 1 }}
          className={`absolute ${item.position} text-cyan-400 text-6xl animate-float hidden lg:block`}
          style={{ animationDelay: `${item.delay}s` }}
        >
          {item.icon}
        </motion.div>
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-gradient"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            AquaGuard 2.0
          </motion.h1>
          <motion.p
            className="text-2xl sm:text-3xl text-cyan-300 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            AI-Powered Water Safety Intelligence
          </motion.p>
          <motion.p
            className="text-lg text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            From Pollution Detection to Predictive Prevention
          </motion.p>

          <motion.div
            className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-cyan-500/10 to-transparent pointer-events-none"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20"
        >
          <Link to="/analyze">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(6, 182, 212, 0.8)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold rounded-2xl glow-effect text-lg shadow-xl"
            >
              Analyze Water Samples
            </motion.button>
          </Link>
          <Link to="/map">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(34, 197, 94, 0.8)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass-effect text-white font-bold rounded-2xl border-2 border-cyan-400 text-lg"
            >
              View Smart Pollution Map
            </motion.button>
          </Link>
          <Link to="/community">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(234, 179, 8, 0.8)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass-effect text-white font-bold rounded-2xl border-2 border-teal-400 text-lg"
            >
              Community Vigilance Portal
            </motion.button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect rounded-2xl p-6 hover:glow-effect transition-all cursor-pointer"
            >
              <motion.div
                className="text-cyan-400 mb-4"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="mt-20 text-center glass-effect rounded-2xl p-8"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Join India's Smart Water Guardians Network
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Be part of a revolutionary movement ensuring safe drinking water for every citizen.
            Monitor, report, and protect our most precious resource.
          </p>
          <div className="flex items-center justify-center space-x-2 text-cyan-400">
            <FaDroplet className="text-2xl animate-wave" />
            <span className="text-lg font-semibold">Powered by AI & Community Intelligence</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
