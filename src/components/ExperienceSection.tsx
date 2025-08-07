'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Award, Users, TrendingUp, Zap } from 'lucide-react'

const ExperienceSection = () => {
  const experiences = [
    {
      role: "Early Believer in Bitcoin and Blockchain Tech",
      company: "Personal Journey",
      period: "2013 - Present",
      location: "Global",
      description: "Have always believed that Blockchain and Bitcoin can be used to make the world a better place.",
      achievements: [
        "Over 10 years of experience in the Bitcoin ecosystem",
        "Witnessed and participated in Bitcoin's evolution from early adoption to mainstream recognition",
        "Deep understanding of blockchain technology and its transformative potential"
      ],
      skills: ["Bitcoin Knowledge", "Blockchain Technology", "Long-term Vision"],
      color: "from-bitcoin-orange to-ocm-orange"
    },
    {
      role: "TopShot Community Rewards Creator",
    
      period: "2022 - Present",
      location: "Remote",
      description: "Created and managed community reward programs for NBA TopShot, engaging collectors and driving platform growth.",
      achievements: [
        "Designed innovative reward structures for community engagement",
        "Increased engagement of community",
        "Built strong relationships within the TopShot collector community"
      ],
      skills: ["Community Rewards", "NFT Collecting", "Program Management"],
      color: "from-ordinal-purple to-vibe-pink"
    },
    {
      role: "X Content Creator",
      company: "@RtoshiNakamoto, and @TopShotRewards",
      period: "2020 - Present, I had another X account but it got banned.",
      location: "Crypto X",
      description: "Built personal brand as crypto educator and content creator, specializing in Bitcoin, Web3 culture, and community engagement.",
      achievements: [
        "Consistent content creation focused on Bitcoin and Web3 education",
        "Engaged with crypto community through threads, memes, and commentary",
        "Developed authentic voice in the crypto X ecosystem"
      ],
      skills: ["Content Creation", "X Growth", "Crypto Education"],
      color: "from-crypto-green to-ocm-gold"
    }
  ]

  const tools = [
    { name: "Discord", icon: "💬" },
    { name: "X", icon: "𝕏" },
    { name: "Analytics", icon: "📊" },
    { name: "AI Tools", icon: "🤖" },
    { name: "Meme Creation", icon: "😂" },
    { name: "Facebook", icon: "📘" },
    { name: "YouTube", icon: "📺" },
    { name: "Instagram", icon: "📸" }
  ]

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Experience That <span className="text-ocm-orange">Speaks Volumes</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From building communities to creating viral content, my Web3 journey has been 
            focused on authentic engagement and measurable growth.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="space-y-8 mb-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-2xl hover-lift"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className={`flex-shrink-0 p-4 rounded-xl bg-gradient-to-r ${exp.color}`}>
                  <Users className="h-8 w-8 text-white" />
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                      <p className="text-ocm-orange font-semibold">{exp.company}</p>
                    </div>
                    <div className="flex flex-col md:items-end text-sm text-gray-400 mt-2 md:mt-0">
                      <div className="flex items-center gap-1 mb-1">
                        <Calendar className="h-4 w-4" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-ocm-gold mb-2 flex items-center gap-1">
                      <Award className="h-4 w-4" />
                      Key Achievements:
                    </h4>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                          <span className="text-ocm-orange mt-1">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs font-medium bg-slate-800/50 text-gray-300 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools & Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-effect p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center flex items-center justify-center gap-2">
            <Zap className="h-6 w-6 text-ocm-orange" />
            Tools & Expertise
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-3 p-4 bg-slate-800/30 rounded-xl hover-lift"
              >
                <div className="text-3xl">{tool.icon}</div>
                <span className="text-white font-medium text-center">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ExperienceSection
