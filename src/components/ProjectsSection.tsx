'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Zap, Users, TrendingUp, MessageCircle } from 'lucide-react'

const ProjectsSection = () => {
  const projects = [
    {
      title: "Bitcoin Community Growth Campaign",
      description: "Led a 3-month community growth initiative that increased Discord engagement by 300% and Twitter followers by 150%",
      tags: ["Community Building", "Discord", "Twitter Growth"],
      icon: <Users className="h-6 w-6" />,
      metrics: "300% Discord engagement • 150% Twitter growth",
      color: "from-bitcoin-orange to-ocm-orange"
    },
    {
      title: "Ordinals Education Content Series",
      description: "Created viral educational thread series explaining Bitcoin Ordinals, reaching 500K+ impressions and 2K+ retweets",
      tags: ["Content Creation", "Education", "Viral Marketing"],
      icon: <TrendingUp className="h-6 w-6" />,
      metrics: "500K+ impressions • 2K+ retweets",
      color: "from-ordinal-purple to-ocm-purple"
    },
    {
      title: "Web3 Meme Campaign",
      description: "Developed and executed meme-driven marketing campaign that generated 1M+ organic reach across platforms",
      tags: ["Meme Marketing", "Viral Content", "Multi-platform"],
      icon: <Zap className="h-6 w-6" />,
      metrics: "1M+ organic reach • 50+ viral memes",
      color: "from-vibe-pink to-ocm-gold"
    },
    {
      title: "Cross-Community Collaborations",
      description: "Orchestrated partnerships with 5+ major NFT/Ordinals communities, resulting in successful cross-promotion campaigns",
      tags: ["Partnerships", "Cross-promotion", "Network Building"],
      icon: <MessageCircle className="h-6 w-6" />,
      metrics: "5+ community partnerships • 200% reach expansion",
      color: "from-crypto-green to-ocm-purple"
    }
  ]

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Projects That <span className="text-ocm-orange">Hit Different</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real campaigns, real results. Here's how I've helped Web3 communities grow, 
            engage, and thrive in the ever-evolving crypto landscape.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-2xl hover-lift group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${project.color}`}>
                  <div className="text-white">{project.icon}</div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg bg-slate-800/50 text-gray-400 hover:text-white transition-colors">
                    <ExternalLink className="h-4 w-4" />
                  </button>
                  <button className="p-2 rounded-lg bg-slate-800/50 text-gray-400 hover:text-white transition-colors">
                    <Github className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-ocm-orange transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-300 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-4">
                <div className="text-sm font-semibold text-ocm-gold mb-2">Key Metrics:</div>
                <div className="text-sm text-gray-300">{project.metrics}</div>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium bg-slate-800/50 text-gray-300 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass-effect p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Scale OCM's Impact? 🚀
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              These are just a few examples of how I've helped Web3 communities grow and thrive. 
              I'm excited to bring this same energy and expertise to the OCM ecosystem.
            </p>
            <motion.a
              href="#contact"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-ocm-orange to-ocm-purple text-white font-semibold rounded-full hover-lift"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Build Together
              <ExternalLink className="ml-2 h-4 w-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectsSection
