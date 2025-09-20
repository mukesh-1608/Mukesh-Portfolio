import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, ExternalLink } from 'lucide-react';

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const projects = [
    {
      title: "LiveStocX – Blockchain RWA Tokenization",
      description: "Revolutionary platform for tokenizing real-world assets using blockchain technology. Built with Solidity smart contracts and modern web3 integration.",
      image: "https://images.pexels.com/photos/8369648/pexels-photo-8369648.jpeg?auto=compress&cs=tinysrgb&w=800",
      tech: ["Solidity", "Ethers.js", "React", "MetaMask"],
      gradient: "from-blue-500 to-purple-600"
    },
    {
      title: "TranquilTrackAI – AI Wildlife Drone",
      description: "AI-powered drone system for wildlife monitoring and conservation. Features real-time animal detection and tracking capabilities.",
      image: "https://images.pexels.com/photos/442587/pexels-photo-442587.jpeg?auto=compress&cs=tinysrgb&w=800",
      tech: ["Python", "TensorFlow", "OpenCV", "Drone API"],
      gradient: "from-green-500 to-teal-600"
    },
    {
      title: "Project-ZeroTrust – Secure Military Chat App",
      description: "Ultra-secure communication platform implementing Zero Trust architecture with end-to-end encryption and military-grade security protocols.",
      image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800",
      tech: ["Node.js", "WebRTC", "Encryption", "Zero Trust"],
      gradient: "from-red-500 to-pink-600"
    },
    {
      title: "CI/CD Pipeline & Kubernetes Deployment",
      description: "Automated deployment pipeline with Kubernetes orchestration, featuring rolling updates, health checks, and monitoring integration.",
      image: "https://images.pexels.com/photos/177598/pexels-photo-177598.jpeg?auto=compress&cs=tinysrgb&w=800",
      tech: ["Kubernetes", "Jenkins", "Docker", "Terraform"],
      gradient: "from-orange-500 to-red-600"
    },
    {
      title: "AWS Scalable Web Application Deployment",
      description: "Highly scalable web application deployed on AWS with auto-scaling, load balancing, and comprehensive monitoring solutions.",
      image: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800",
      tech: ["AWS", "Lambda", "CloudWatch", "Auto Scaling"],
      gradient: "from-yellow-500 to-orange-600"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const projectVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={projectVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-green-400 rounded-full mx-auto"></div>
          </motion.div>

          <div className="space-y-16">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={projectVariants}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center`}
              >
                {/* Project Image */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="lg:w-1/2"
                >
                  <div className="relative overflow-hidden rounded-2xl group">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
                  </div>
                </motion.div>

                {/* Project Details */}
                <div className="lg:w-1/2 space-y-6">
                  <motion.h3 
                    whileHover={{ x: 10 }}
                    className="text-2xl md:text-3xl font-bold text-white hover:text-blue-400 transition-colors duration-300"
                  >
                    {project.title}
                  </motion.h3>

                  <p className="text-gray-300 text-lg leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-gray-800 text-blue-400 rounded-full text-sm font-medium border border-gray-700 hover:border-blue-500 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-4">
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)" }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3 rounded-xl text-white font-semibold hover:from-blue-500 hover:to-blue-600 transition-all duration-300"
                    >
                      <Github size={20} />
                      View GitHub
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 bg-gray-800 px-6 py-3 rounded-xl text-white font-semibold hover:bg-gray-700 transition-all duration-300 border border-gray-700 hover:border-gray-600"
                    >
                      <ExternalLink size={20} />
                      Live Demo
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;