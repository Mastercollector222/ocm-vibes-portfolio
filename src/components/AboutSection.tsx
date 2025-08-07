'use client'

import { motion } from 'framer-motion'
import { Brain, Zap, Users, TrendingUp } from 'lucide-react'

const AboutSection = () => {
  const skills = [
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Strategic Thinking",
      description: "Craft content that meets each segment of the Web3 community where they are — whether it’s the meme-loving degens, the protocol-obsessed devs, or the long-term digital art collectors seeking value and vision"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Content Creation",
      description: "Create content that blends viral energy with strategic storytelling — delivering culturally sharp posts and meme-worthy moments that drive shares, quote posts, and conversation"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community Building",
      description: "Cultivate a culture where every member becomes a strategic amplifier — not just liking content, but echoing, reshaping, and extending it across Web3 circles"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Growth Hacking",
      description: "Approach content like a growth lab: deploy experiments, monitor key signals (engagement, shareability, sentiment), and double down on the formats and narratives that drive momentum"
    }
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why I'm Perfect for <span className="text-ocm-orange">OCM</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            I don't just understand Web3 marketing - I live and breathe the culture. 
            Crypto X is my first home, and I speak fluent meme, thread, and vibe.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect p-6 rounded-xl hover-lift"
            >
              <div className="text-ocm-orange mb-4">{skill.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{skill.title}</h3>
              <p className="text-gray-300 text-sm">{skill.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-effect p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">My OCM Alignment</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🎨</div>
              <h4 className="text-lg font-semibold text-ocm-orange mb-2">Art on Bitcoin</h4>
              <p className="text-gray-300 text-sm">
                I understand the cultural significance of inscriptions and the artistic revolution happening on Bitcoin L1
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🔧</div>
              <h4 className="text-lg font-semibold text-ocm-purple mb-2">Tech Innovation</h4>
              <p className="text-gray-300 text-sm">
                Deep knowledge of Ordinals, inscriptions, and the technical foundations that make OCM special
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🌍</div>
              <h4 className="text-lg font-semibold text-ocm-gold mb-2">Real Impact</h4>
              <p className="text-gray-300 text-sm">
                Committed to building long-term value and expanding the OCM orbit with authentic community engagement
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
