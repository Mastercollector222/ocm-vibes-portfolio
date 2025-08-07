'use client'

import { motion } from 'framer-motion'
import { Mail, MessageCircle, ExternalLink, Send, Zap, Copy } from 'lucide-react'
import { useState } from 'react'
import YouTubeEmbed from './YouTubeEmbed'

const ContactSection = () => {
  const [copied, setCopied] = useState(false)
  
  // YouTube video IDs for the featured videos
  const youtubeVideos = [
    {
      id: "yzryIh9iC-E", // Replace with your first YouTube video ID
      title: "OCM Featured Video 1"
    },
    {
      id: "nIjsiTx_58A", // Replace with your second YouTube video ID
      title: "OCM Featured Video 2"
    }
  ]

  const copyDiscordId = () => {
    navigator.clipboard.writeText('396783138057224192')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const contactMethods = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      description: "ryanmiller2417@gmail.com",
      action: "Send Email",
      href: "mailto:ryanmiller2417@gmail.com",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: <span className="text-2xl font-bold">𝕏</span>,
      title: "X",
      description: "@RtoshiNakamoto",
      action: "Follow & DM",
      href: "https://x.com/RtoshiNakamoto",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Discord",
      description: "ID: 396783138057224192",
      action: copied ? "Copied!" : "Copy ID",
      href: "javascript:void(0)",
      onClick: copyDiscordId,
      color: "from-indigo-500 to-purple-600"
    }
  ]

  const highlights = [
    "🎯 Ready to start immediately",
    "🚀 Passionate about OCM's mission",
    "💡 Full of fresh ideas and strategies",
    "🔥 Proven track record in Web3 marketing",
    "🌟 Deep understanding of Bitcoin Ordinals culture",
    "⚡ Fluent in memes, threads, and viral content"
  ]

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's Build the <span className="text-ocm-orange">OCM Future</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Ready to amplify the OCM orbit and take the community to new heights? 
            Let's connect and discuss how I can contribute to OCM's mission.
          </p>
          
          {/* Featured YouTube Videos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
            {youtubeVideos.map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="glass-effect p-4 rounded-xl overflow-hidden"
              >
                <h4 className="text-lg font-semibold text-white mb-3">{video.title}</h4>
                <YouTubeEmbed videoId={video.id} className="rounded-lg overflow-hidden" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <Zap className="h-6 w-6 text-ocm-orange" />
              Get In Touch
            </h3>
            
            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-6 glass-effect rounded-xl hover-lift group cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  onClick={method.onClick || (() => window.open(method.href, '_blank'))}
                >
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${method.color}`}>
                    <div className="text-white">{method.icon}</div>
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-lg font-semibold text-white group-hover:text-ocm-orange transition-colors">
                      {method.title}
                    </h4>
                    <p className="text-gray-300 text-sm">{method.description}</p>
                  </div>
                  <div className="flex items-center gap-2 text-ocm-gold text-sm font-medium">
                    {method.action}
                    {method.title === 'Discord' ? (
                      <Copy className="h-4 w-4" />
                    ) : (
                      <ExternalLink className="h-4 w-4" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Why Choose Me */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <Send className="h-6 w-6 text-ocm-purple" />
              Why I'm Your Perfect Fit
            </h3>
            
            <div className="glass-effect p-8 rounded-2xl">
              <div className="grid grid-cols-1 gap-4">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={highlight}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg"
                  >
                    <div className="text-lg">{highlight.split(' ')[0]}</div>
                    <div className="text-gray-300">{highlight.substring(2)}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="glass-effect p-8 rounded-2xl">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Ignite the OCM Community? 🔥
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              I'm not just looking for a job - I'm looking to join a mission. 
              OCM represents the future of art on Bitcoin, and I want to help write that story.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="https://x.com/RtoshiNakamoto"
                className="px-8 py-4 border-2 border-ocm-gold text-ocm-gold font-semibold rounded-full hover:bg-ocm-gold hover:text-slate-900 transition-all duration-300 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-lg font-bold">𝕏</span>
                Follow on X
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection
