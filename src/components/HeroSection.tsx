'use client'

import { motion } from 'framer-motion'
import { ArrowDown, MessageCircle, Zap } from 'lucide-react'

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-ocm-orange/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-ocm-purple/20 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-ocm-gold/20 rounded-full blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            <span className="text-3xl md:text-4xl block mb-2">MasterCollector</span>
            <span className="bg-gradient-to-r from-ocm-orange via-ocm-purple to-ocm-gold bg-clip-text text-transparent">
              OCM Vibes
            </span>
            <br />
            <span className="text-4xl md:text-5xl">Marketer</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Web3 Marketing • Content Creation • Community Building
            <br />
            <span className="text-ocm-orange font-semibold">Ready to amplify the OCM orbit 🚀</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-gray-300">
              <span className="text-lg font-bold text-blue-400">𝕏</span>
              <span>Crypto X Native</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <MessageCircle className="h-5 w-5 text-purple-400" />
              <span>Discord Community Builder</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Zap className="h-5 w-5 text-ocm-orange" />
              <span>Meme & Content Creator</span>
            </div>
          </div>

          {/* Video Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-12"
          >
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4 text-center">
                🎬 <span className="text-ocm-orange">See My Work in Action</span>
              </h3>
              <div className="relative rounded-2xl overflow-hidden glass-effect p-4 hover-lift">
                <video
                  className="w-full h-auto rounded-xl shadow-2xl"
                  controls
                  preload="auto"
                  muted
                  playsInline
                  onError={(e) => console.error('Video error:', e)}
                  onLoadStart={() => console.log('Video loading started')}
                  onCanPlay={() => console.log('Video can play')}
                >
                  <source src="/ocm-demo-video.mp4" type="video/mp4" />
                  <p className="text-white p-4">
                    Your browser does not support the video tag. 
                    <a href="/ocm-demo-video.mp4" className="text-ocm-orange underline" download>
                      Download the video instead
                    </a>
                  </p>
                </video>
                <div className="absolute inset-0 rounded-xl ring-1 ring-white/10 pointer-events-none"></div>
              </div>

            </div>
          </motion.div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#content"
              className="px-8 py-4 bg-gradient-to-r from-ocm-orange to-ocm-purple text-white font-semibold rounded-full hover-lift neon-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.a>
            <motion.a
              href="#contact"
              className="px-8 py-4 border-2 border-ocm-gold text-ocm-gold font-semibold rounded-full hover:bg-ocm-gold hover:text-slate-900 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Connect
            </motion.a>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="h-6 w-6 text-gray-400" />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
