import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Cloud, Shield, Activity, Code, Coins } from 'lucide-react';

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const skillCategories = [
    {
      title: "Cloud & DevOps",
      icon: <Cloud size={40} />,
      skills: ["AWS", "Azure", "Jenkins", "Terraform", "Kubernetes", "Docker"],
      color: "from-blue-500 to-blue-700"
    },
    {
      title: "Cybersecurity",
      icon: <Shield size={40} />,
      skills: ["Zero Trust", "MFA", "IAM", "Incident Response", "Vulnerability Assessment"],
      color: "from-red-500 to-red-700"
    },
    {
      title: "Monitoring",
      icon: <Activity size={40} />,
      skills: ["Prometheus", "Grafana", "CloudWatch"],
      color: "from-green-500 to-green-700"
    },
    {
      title: "Programming",
      icon: <Code size={40} />,
      skills: ["Python", "Bash", "SQL", "HTML", "CSS"],
      color: "from-purple-500 to-purple-700"
    },
    {
      title: "Blockchain",
      icon: <Coins size={40} />,
      skills: ["Solidity", "Smart Contracts", "Ethers.js", "MetaMask"],
      color: "from-yellow-500 to-yellow-700"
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

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="skills" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={cardVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Technical Skills
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-green-400 rounded-full mx-auto"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
                }}
                className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-blue-500/50 transition-all duration-300 group"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white mb-6 group-hover:shadow-lg`}
                >
                  {category.icon}
                </motion.div>

                <h3 className="text-xl font-bold text-white mb-6 group-hover:text-blue-400 transition-colors duration-300">
                  {category.title}
                </h3>

                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;