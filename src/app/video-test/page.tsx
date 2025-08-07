export default function VideoTest() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <h1 className="text-white text-2xl mb-4">Video Test Page</h1>
        
        {/* Simple video test */}
        <video
          className="w-full border border-white"
          controls
          preload="auto"
          onError={(e) => console.error('Video error:', e)}
          onLoadStart={() => console.log('Video loading started')}
          onCanPlay={() => console.log('Video can play')}
        >
          <source src="/ocm-demo-video.mp4" type="video/mp4" />
          Video not supported
        </video>
        
        {/* Direct link test */}
        <div className="mt-4">
          <a 
            href="/ocm-demo-video.mp4" 
            target="_blank"
            className="text-blue-400 underline"
          >
            Direct link to video file
          </a>
        </div>
        
        {/* File info */}
        <div className="text-white mt-4">
          <p>Expected file path: /public/ocm-demo-video.mp4</p>
          <p>Expected URL: http://localhost:3000/ocm-demo-video.mp4</p>
        </div>
      </div>
    </div>
  )
}
