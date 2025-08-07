'use client'

import { motion } from 'framer-motion'
import { MessageSquare, Image, Video, TrendingUp, Heart } from 'lucide-react'
import VideoPlayer from './VideoPlayer'

const ContentSection = () => {
  const contentSamples = [
    {
      type: "X Post",
      title: "Real Content from @RtoshiNakamoto",
      preview: "Check out my actual content on X - authentic engagement with the crypto community and Web3 culture.",
      metrics: { link: "View Post", platform: "X.com", engagement: "Live" },
      icon: <span className="text-lg font-bold">𝕏</span>,
      color: "from-blue-500 to-blue-600",
      link: "https://x.com/RtoshiNakamoto/status/1948548995217064352",
      videoFile: "DogisKing.mp4",
      youtubeId: "2XwcZTQHgEU" // Replace with your YouTube video ID
    },
    {
      type: "X Post",
      title: "DOG Meme Content from @RtoshiNakamoto",
      preview: "Another example of my authentic X content - engaging with crypto meme culture and community trends.",
      metrics: { link: "View Post", platform: "X.com", engagement: "Live" },
      icon: <span className="text-lg font-bold">𝕏</span>,
      color: "from-pink-500 to-purple-600",
      link: "https://x.com/RtoshiNakamoto/status/1947019510768173565",
      videoFile: "DOGmeme.mp4",
      youtubeId: "32bpdf0CXWE" // Replace with your YouTube video ID
    },
    {
      type: "X Post",
      title: "Scroll of DOG Content from @RtoshiNakamoto",
      preview: "Third example of my authentic X content - showcasing creative video content and community engagement with crypto culture.",
      metrics: { link: "View Post", platform: "X.com", engagement: "Live" },
      icon: <span className="text-lg font-bold">𝕏</span>,
      color: "from-green-500 to-teal-600",
      link: "https://x.com/RtoshiNakamoto/status/1946989310923571647",
      videoFile: "Scrollofdog.mp4",
      youtubeId: "mq3y5fqxl_U" // Replace with your YouTube video ID
    },
    {
      type: "X Post",
      title: "Visual Content from @RtoshiNakamoto",
      preview: "Fourth example of my authentic X content - showcasing visual content creation and community engagement.",
      metrics: { link: "View Post", platform: "X.com", engagement: "Live" },
      icon: <span className="text-lg font-bold">𝕏</span>,
      color: "from-emerald-500 to-teal-600",
      link: "https://x.com/RtoshiNakamoto/status/1947676890178724063",
      imageFile: "post.jpg"
    },
    {
      type: "OCM Edit",
      title: "OCM Demo Video 1",
      preview: "Professional video edit showcasing OCM culture and community vibes - demonstrating my video editing skills for the OCM brand.",
      metrics: { type: "Video Edit", software: "VEO 3", style: "OCM Vibes" },
      icon: <Video className="h-5 w-5" />,
      color: "from-green-500 to-emerald-600",
      videoFile: "Demo1.mp4",
      youtubeId: "FSqn7JC7DiE" // Replace with your YouTube video ID
    },
    {
      type: "OCM Edit",
      title: "OCM Demo Video 2",
      preview: "Another example of my OCM-focused content creation - capturing the essence of the OnChainMonkey community and culture.",
      metrics: { type: "Video Edit", software: "VEO 3", style: "OCM Vibes" },
      icon: <Video className="h-5 w-5" />,
      color: "from-orange-500 to-red-600",
      videoFile: "Demo2.mp4",
      youtubeId: "H_ijc92mPLQ" // Replace with your YouTube video ID
    },
    {
      type: "OCM Edit",
      title: "OCM Demo Video 3",
      preview: "Third showcase of my OCM video editing capabilities - demonstrating versatility and deep understanding of the OCM brand aesthetic.",
      metrics: { type: "Video Edit", software: "VEO 3", style: "OCM Vibes" },
      icon: <Video className="h-5 w-5" />,
      color: "from-purple-500 to-pink-600",
      videoFile: "Demo3.mp4",
      youtubeId: "kGORixwO2l8" // Replace with your YouTube video ID
    },
    {
      type: "OCM Edit",
      title: "OCM Demo Video 4",
      preview: "Ultimate showcase of my OCM video editing mastery - comprehensive demonstration of brand alignment and creative execution.",
      metrics: { type: "Video Edit", software: "VEO 3", style: "OCM Vibes" },
      icon: <Video className="h-5 w-5" />,
      color: "from-cyan-500 to-blue-600",
      videoFile: "Demo4.mp4",
      youtubeId: "sXeKkPOhgRw" // Replace with your YouTube video ID
    },
    {
      type: "Music Creation",
      title: "Original Music Production",
      preview: "Custom music track showcasing my audio production skills and creative versatility beyond video content.",
      metrics: { type: "Audio", format: "MP3", style: "Original" },
      icon: <Video className="h-5 w-5" />,
      color: "from-rose-500 to-pink-600",
      audioFile: "song.mp3"
    }
  ]



  return (
    <section id="content" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-ocm-orange">Content Examples</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From educational threads to meme-able moments, I create content that resonates 
            with the Web3 community and drives real engagement.
          </p>
        </motion.div>



        {/* Content Samples */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {contentSamples.map((content, index) => (
            <motion.div
              key={content.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`glass-effect p-6 rounded-2xl hover-lift group ${content.link ? 'cursor-pointer' : ''}`}
              onClick={content.link ? () => window.open(content.link, '_blank') : undefined}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${content.color}`}>
                  <div className="text-white">{content.icon}</div>
                </div>
                <div className="flex-grow">
                  <div className="text-sm text-gray-400">{content.type}</div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-ocm-orange transition-colors">
                    {content.title}
                  </h3>
                </div>
                {content.link && (
                  <div className="text-ocm-orange text-sm font-medium">
                    Click to View →
                  </div>
                )}
              </div>

              <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                {content.preview}
              </p>

              {/* Media Content Display */}
              {(content.videoFile || content.audioFile || content.imageFile || (content.link && content.type === "X Post")) && (
                <div className="mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 p-4">
                  {content.type === "X Post" && (
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">RT</span>
                      </div>
                      <div>
                        <div className="text-white font-semibold">@RtoshiNakamoto</div>
                        <div className="text-gray-400 text-sm">Live on X</div>
                      </div>
                    </div>
                  )}
                  
                  {content.type === "OCM Edit" && (
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-ocm-orange to-ocm-purple rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">OCM</span>
                      </div>
                      <div>
                        <div className="text-white font-semibold">OCM Content Creation</div>
                        <div className="text-gray-400 text-sm">Professional Edit</div>
                      </div>
                    </div>
                  )}
                  
                  {content.type === "Music Creation" && (
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-rose-500 to-pink-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">🎵</span>
                      </div>
                      <div>
                        <div className="text-white font-semibold">Music Production</div>
                        <div className="text-gray-400 text-sm">Original Track</div>
                      </div>
                    </div>
                  )}
                  
                  {/* Video Player */}
                  {content.videoFile && (
                    <div className="mb-4 rounded-lg overflow-hidden">
                      <VideoPlayer
                        src={content.youtubeId || "YOUTUBE_ID_NEEDED"} /* Replace with actual YouTube IDs */
                        className="w-full h-auto rounded-lg"
                        controls={true}
                        muted={false}
                      />
                    </div>
                  )}
                  
                  {/* Audio Player */}
                  {content.audioFile && (
                    <div className="mb-4 rounded-lg overflow-hidden bg-slate-700/50 p-4">
                      <audio 
                        controls 
                        className="w-full"
                        preload="metadata"
                      >
                        <source src={`/${content.audioFile}`} type="audio/mpeg" />
                        Your browser does not support the audio tag.
                      </audio>
                    </div>
                  )}
                  
                  {/* Image Display */}
                  {content.imageFile && (
                    <div className="mb-4 rounded-lg overflow-hidden">
                      <img 
                        src={`/${content.imageFile}`}
                        alt={content.title}
                        className="w-full h-auto rounded-lg"
                      />
                    </div>
                  )}
                  
                  <div className="text-gray-300 mb-4">
                    {content.type === "Music Creation" && (
                      <>
                        🎵 <strong>Original Music Production</strong><br/>
                        Custom music track showcasing audio production skills and creative versatility beyond video content.
                      </>
                    )}
                    {content.type === "OCM Edit" && (
                      <>
                        🎬 <strong>OCM Brand Content</strong><br/>
                        Video creation using VEO 3.
                      </>
                    )}
                    {content.type === "X Post" && (
                      <>
                        🎬 <strong>Original Video Content</strong><br/>
                        This video showcases my content creation style and engagement with Web3 culture and meme trends.
                      </>
                    )}
                  </div>
                  
                  {content.link && (
                    <a 
                      href={content.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300"
                    >
                      🔗 View Original Post on X
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                {Object.entries(content.metrics).map(([key, value]) => (
                  <span key={key} className="flex items-center gap-1">
                    <span className="capitalize">{key}:</span>
                    <span className="text-ocm-gold font-semibold">{value}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Content Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-effect p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">My Content Philosophy</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h4 className="text-lg font-semibold text-ocm-orange mb-2">Authentic Voice</h4>
              <p className="text-gray-300 text-sm">
                Every piece of content reflects genuine passion for the Web3 space and OCM's mission
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🔥</div>
              <h4 className="text-lg font-semibold text-ocm-purple mb-2">Viral Potential</h4>
              <p className="text-gray-300 text-sm">
                Crafted with shareability in mind, designed to spark conversation and engagement
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">📈</div>
              <h4 className="text-lg font-semibold text-ocm-gold mb-2">Data-Driven</h4>
              <p className="text-gray-300 text-sm">
                Every campaign is measured, analyzed, and optimized for maximum community impact
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContentSection
