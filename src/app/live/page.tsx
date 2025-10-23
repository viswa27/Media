import { motion } from 'framer-motion';
import VideoPlayer from '@/components/VideoPlayer';

// Mock data for live streams
const mockLiveStreams = [
  {
    id: '1',
    title: 'Tech Conference Live',
    src: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4', // Sample video URL
    thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
    isLive: true,
    viewers: 1247,
  },
  {
    id: '2',
    title: 'Cooking Show Live',
    src: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
    isLive: true,
    viewers: 892,
  },
  {
    id: '3',
    title: 'Music Concert Live',
    src: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
    isLive: true,
    viewers: 2156,
  },
];

export default function LivePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[400px] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent 40%), url("https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3")'
          }}
        />
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-4xl font-bold text-white md:text-6xl mb-6">
                Live Streams
              </h1>
              <p className="text-xl text-slate-200 max-w-2xl">
                Watch live events and streams happening right now. Experience real-time content 
                with our premium streaming quality.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold text-slate-800 mb-8">Currently Live</h2>
          
          <div className="space-y-8">
            {mockLiveStreams.map((stream, index) => (
              <motion.div
                key={stream.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="aspect-video">
                  <VideoPlayer
                    src={stream.src}
                    poster={stream.thumbnail}
                    title={stream.title}
                    isLive={stream.isLive}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-slate-800">{stream.title}</h3>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-red-600">
                        <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
                        <span className="font-semibold">LIVE</span>
                      </div>
                      <div className="text-slate-600">
                        {stream.viewers?.toLocaleString()} viewers
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600">
                    Join thousands of viewers watching this live stream right now. 
                    Don't miss out on this exclusive content.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
