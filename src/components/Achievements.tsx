import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Trophy, Award, Target, Star } from 'lucide-react';

const Achievements = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const achievements = [
    {
      icon: <Trophy className="text-yellow-400" size={32} />,
      title: "Finalist (Top 10/600)",
      subtitle: "Operation Trinetra",
      description: "Selected as one of the top 10 finalists among 600+ participants in this prestigious national hackathon.",
      color: "from-yellow-400 to-orange-500"
    },
    {
      icon: <Star className="text-purple-400" size={32} />,
      title: "Top 100",
      subtitle: "BlockDAG Hackathon",
      description: "Achieved top 100 ranking in the BlockDAG blockchain development hackathon competition.",
      color: "from-purple-400 to-pink-500"
    },
    {
      icon: <Award className="text-green-400" size={32} />,
      title: "Guinness World Record",
      subtitle: "Contributor",
      description: "Contributed to a Guinness World Record achievement in technology innovation.",
      color: "from-green-400 to-teal-500"
    },
    {
      icon: <Target className="text-blue-400" size={32} />,
      title: "Top 25",
      subtitle: "aOS Buildathon",
      description: "Secured position in top 25 participants in the aOS blockchain buildathon event.",
      color: "from-blue-400 to-cyan-500"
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
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Achievements
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-green-400 rounded-full mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Recognition and awards that showcase dedication to innovation and excellence in technology.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-8"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
                }}
                className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-blue-500/50 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.8 }}
                    className="mb-6"
                  >
                    {achievement.icon}
                  </motion.div>

                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                    {achievement.title}
                  </h3>

                  <p className={`text-lg font-semibold mb-4 bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent`}>
                    {achievement.subtitle}
                  </p>

                  <p className="text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                    {achievement.description}
                  </p>

                  {/* Decorative Line */}
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: "100%" } : { width: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    className={`h-1 bg-gradient-to-r ${achievement.color} rounded-full mt-6`}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;