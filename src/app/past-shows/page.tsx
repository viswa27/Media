'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Play } from 'lucide-react';

// Mock data for past shows grouped by months
const mockPastShows = [
  {
    id: '1',
    title: 'Tech Conference Highlights',
    thumbnail: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
    duration: '2:34',
    uploadDate: '2024-10-01',
    month: 'October 2024',
    customTitle: 'Tech Talks Series',
  },
  {
    id: '2',
    title: 'Cooking Show Episode 1',
    thumbnail: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
    duration: '15:42',
    uploadDate: '2024-10-02',
    month: 'October 2024',
    customTitle: 'Culinary Adventures',
  },
  {
    id: '3',
    title: 'Music Concert Encore',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
    duration: '8:21',
    uploadDate: '2024-09-28',
    month: 'September 2024',
    customTitle: 'Live Music Events',
  },
  {
    id: '4',
    title: 'Business Workshop',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
    duration: '45:12',
    uploadDate: '2024-09-25',
    month: 'September 2024',
    customTitle: 'Business Masterclass',
  },
  {
    id: '5',
    title: 'Art Exhibition Tour',
    thumbnail: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
    duration: '12:08',
    uploadDate: '2024-09-20',
    month: 'September 2024',
    customTitle: 'Cultural Events',
  },
  {
    id: '6',
    title: 'Science Seminar',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
    duration: '32:45',
    uploadDate: '2024-08-15',
    month: 'August 2024',
    customTitle: 'Science & Innovation',
  },
];

// Get unique months for filter
const uniqueMonths = Array.from(new Set(mockPastShows.map(show => show.month))).sort().reverse();

export default function PastShowsPage() {
  const [selectedMonth, setSelectedMonth] = useState<string>('All');

  // Filter shows based on selected month
  const filteredShows = selectedMonth === 'All' 
    ? mockPastShows 
    : mockPastShows.filter(show => show.month === selectedMonth);

  // Group filtered shows by custom title
  const groupedShows = filteredShows.reduce((acc, show) => {
    if (!acc[show.customTitle]) {
      acc[show.customTitle] = [];
    }
    acc[show.customTitle].push(show);
    return acc;
  }, {} as Record<string, typeof mockPastShows>);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[300px] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent 40%), url("https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3")'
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
                Past Shows
              </h1>
              <p className="text-xl text-slate-200 max-w-2xl">
                Explore our archive of past live streams and video content. 
                Watch at your own pace with our premium video library.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-6">
            <Calendar className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold text-slate-800">Filter by Month</h2>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedMonth('All')}
              className={`px-6 py-3 rounded-full font-medium transition-colors ${
                selectedMonth === 'All'
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All
            </button>
            {uniqueMonths.map((month) => (
              <button
                key={month}
                onClick={() => setSelectedMonth(month)}
                className={`px-6 py-3 rounded-full font-medium transition-colors ${
                  selectedMonth === month
                    ? 'bg-primary text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {month}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Shows Grid */}
        <div className="space-y-12">
          {Object.entries(groupedShows).map(([customTitle, shows], groupIndex) => (
            <motion.section
              key={customTitle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
            >
              <h3 className="text-2xl font-bold text-slate-800 mb-6">{customTitle}</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {shows.map((show, index) => (
                  <motion.div
                    key={show.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: (groupIndex * 0.1) + (index * 0.05) }}
                    className="group flex flex-col gap-3 cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="relative w-full overflow-hidden rounded-lg aspect-video bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                         style={{ backgroundImage: `url(${show.thumbnail})` }}>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      
                      {/* Duration Badge */}
                      <div className="absolute bottom-3 right-3">
                        <div className="bg-black/80 text-white px-2 py-1 rounded text-sm font-medium backdrop-blur-sm flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {show.duration}
                        </div>
                      </div>

                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <motion.div
                          className="bg-black/50 rounded-full p-4 backdrop-blur-sm"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Play className="h-12 w-12 text-white ml-1" />
                        </motion.div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-slate-800 group-hover:text-primary transition-colors mb-2">
                        {show.title}
                      </h4>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Calendar className="h-4 w-4" />
                        {new Date(show.uploadDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        {/* Empty State */}
        {filteredShows.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <Calendar className="h-16 w-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-600 mb-2">No shows found</h3>
            <p className="text-slate-500">Try selecting a different month or check back later for new content.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
