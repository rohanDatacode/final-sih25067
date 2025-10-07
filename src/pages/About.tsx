import { motion } from 'framer-motion';
import { FaBrain, FaCube, FaUsers, FaShieldAlt, FaChartLine } from 'react-icons/fa';
import { FaWater } from 'react-icons/fa6';

const About = () => {
  const features = [
    {
      icon: <FaBrain />,
      title: 'AI-Driven Intelligence',
      description:
        'Advanced machine learning algorithms analyze water quality patterns, predict contamination risks, and provide actionable insights for preventive measures.',
    },
    {
      icon: <FaCube />,
      title: 'AR/VR Visualization',
      description:
        'Immersive 3D mapping technology brings pollution data to life, enabling intuitive understanding of contamination hotspots and severity levels.',
    },
    {
      icon: <FaUsers />,
      title: 'Citizen Participation',
      description:
        'Empowering communities through vigilance reporting, creating a nationwide network of water guardians working together for safety.',
    },
    {
      icon: <FaChartLine />,
      title: 'Predictive Analytics',
      description:
        'Forecasting future contamination trends up to 12 months in advance, enabling proactive intervention before issues become critical.',
    },
    {
      icon: <FaShieldAlt />,
      title: 'Real-Time Monitoring',
      description:
        'Continuous surveillance of water quality parameters with instant alerts when pollution indices exceed safe thresholds.',
    },
    {
      icon: <FaWater />,
      title: 'HMPI Calculation',
      description:
        'Automated Heavy Metal Pollution Index computation using internationally recognized standards for accurate risk assessment.',
    },
  ];

  const stats = [
    { value: '100+', label: 'Cities Monitored' },
    { value: '50K+', label: 'Water Samples Analyzed' },
    { value: '10K+', label: 'Community Reports' },
    { value: '95%', label: 'Prediction Accuracy' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="text-7xl mb-6"
        >
          <FaWater className="text-cyan-400 mx-auto animate-wave" />
        </motion.div>
        <h1 className="text-4xl sm:text-5xl font-bold text-gradient mb-6">
          About AquaGuard 2.0
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          A revolutionary AI-powered platform transforming water safety monitoring across India
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-effect rounded-2xl p-8 md:p-12 mb-12"
      >
        <h2 className="text-3xl font-bold text-white mb-6">Our Vision</h2>
        <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
          <p>
            AquaGuard 2.0 represents a paradigm shift in water quality management, aligning with the{' '}
            <span className="text-cyan-400 font-semibold">Ministry of Jal Shakti's</span> vision
            of ensuring safe drinking water for every Indian citizen.
          </p>
          <p>
            By combining cutting-edge artificial intelligence, immersive visualization
            technologies, and the collective power of citizen participation, we've created an
            ecosystem that doesn't just monitor water quality—it predicts, prevents, and protects.
          </p>
          <p>
            Our platform processes millions of data points daily, transforming complex scientific
            measurements into actionable intelligence that empowers communities, informs policy
            makers, and drives systematic change in water safety management.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-10">Impact by Numbers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass-effect rounded-2xl p-6 text-center glow-effect"
            >
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1, type: 'spring', stiffness: 200 }}
                className="text-4xl font-bold text-cyan-400 mb-2"
              >
                {stat.value}
              </motion.p>
              <p className="text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-10">Core Capabilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect rounded-2xl p-6 hover:glow-effect transition-all"
            >
              <motion.div
                className="text-4xl text-cyan-400 mb-4"
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="glass-effect rounded-2xl p-8 md:p-12 mb-12"
      >
        <h2 className="text-3xl font-bold text-white mb-6">How It Works</h2>
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold">
              1
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Data Collection</h3>
              <p className="text-gray-300">
                Water samples are collected and analyzed for heavy metals (Pb, As, Cd, Cr, Ni).
                Citizens can also report quality issues through our vigilance portal.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold">
              2
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">AI Analysis</h3>
              <p className="text-gray-300">
                Our machine learning models calculate HMPI, identify contamination patterns, and
                triangulate probable pollution sources with up to 95% accuracy.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold">
              3
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Predictive Forecasting</h3>
              <p className="text-gray-300">
                Advanced algorithms project contamination trends 12 months ahead, enabling
                preventive measures before issues escalate.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold">
              4
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Action & Alerts</h3>
              <p className="text-gray-300">
                Stakeholders receive real-time notifications, visualizations, and actionable
                recommendations to ensure rapid response and long-term solutions.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="glass-effect rounded-2xl p-8 md:p-12 text-center border-2 border-cyan-400/30"
      >
        <FaUsers className="text-5xl text-cyan-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-white mb-4">Join the Movement</h2>
        <p className="text-gray-300 text-lg mb-6 max-w-2xl mx-auto">
          Be part of India's Smart Water Guardians Network. Together, we can ensure safe drinking
          water for every citizen, leveraging technology and community power to protect our most
          precious resource.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold rounded-xl glow-effect"
          >
            Start Contributing
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 glass-effect text-white font-bold rounded-xl border-2 border-cyan-400"
          >
            Learn More
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 text-center text-gray-400 text-sm"
      >
        <p>An initiative supporting the Ministry of Jal Shakti's vision for water safety</p>
        <p className="mt-2">Powered by AI, Community, and Innovation</p>
      </motion.div>
    </div>
  );
};

export default About;
