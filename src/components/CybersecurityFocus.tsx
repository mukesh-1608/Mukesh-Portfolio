import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Lock, Eye, AlertTriangle } from 'lucide-react';

const CybersecurityFocus = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const securityAreas = [
    {
      icon: <Shield size={32} />,
      title: "Zero Trust Architectures",
      description: "Implementing never trust, always verify security models"
    },
    {
      icon: <Lock size={32} />,
      title: "MFA & Continuous Verification",
      description: "Multi-factor authentication and ongoing security validation"
    },
    {
      icon: <Eye size={32} />,
      title: "Secure IAM Policies",
      description: "Identity and Access Management with principle of least privilege"
    },
    {
      icon: <AlertTriangle size={32} />,
      title: "Threat Detection & Response",
      description: "Proactive monitoring and incident response capabilities"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8 }
    }
  };

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-500 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            {/* Animated Shield Icon */}
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }}
              className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center mb-8"
            >
              <Shield size={40} className="text-white" />
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Security-First Engineering
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-green-400 rounded-full mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Bringing a cybersecurity mindset to every aspect of development and deployment
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {securityAreas.map((area, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
                }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-blue-500/50 transition-all duration-300 group text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                  className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center text-white mx-auto mb-6 group-hover:shadow-lg"
                >
                  {area.icon}
                </motion.div>

                <h3 className="text-lg font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                  {area.title}
                </h3>

                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {area.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="text-center mt-16"
          >
            <motion.p
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-white bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-2xl p-8 border border-gray-800 max-w-4xl mx-auto"
            >
              "Security is not a product, but a process. Every line of code, every deployment, every architecture decision is made with security as the foundation."
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CybersecurityFocus;