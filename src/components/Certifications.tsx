import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Certifications = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const certifications = [
    { name: "AWS Solutions Architect", provider: "Amazon Web Services", color: "from-orange-500 to-yellow-500" },
    { name: "Google Cybersecurity", provider: "Google", color: "from-blue-500 to-green-500" },
    { name: "DevOps Professional", provider: "DevOps Institute", color: "from-purple-500 to-pink-500" },
    { name: "Blockchain Developer", provider: "Blockchain Council", color: "from-indigo-500 to-purple-500" },
    { name: "AWS Cloud Practitioner", provider: "Amazon Web Services", color: "from-red-500 to-orange-500" },
    { name: "Security+", provider: "CompTIA", color: "from-green-500 to-teal-500" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Certifications
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-green-400 rounded-full mx-auto"></div>
          </motion.div>

          {/* Scrolling Carousel */}
          <div className="relative overflow-hidden">
            <motion.div
              animate={{
                x: [0, -1920]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 20,
                  ease: "linear",
                },
              }}
              className="flex gap-8 w-max"
            >
              {[...certifications, ...certifications].map((cert, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
                  }}
                  className="flex-shrink-0 w-80 bg-black rounded-2xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300 group"
                >
                  <div className={`w-full h-32 bg-gradient-to-br ${cert.color} rounded-xl mb-6 flex items-center justify-center text-white text-2xl font-bold`}>
                    🏆
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                    {cert.name}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    {cert.provider}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;