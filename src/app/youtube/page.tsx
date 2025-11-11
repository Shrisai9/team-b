'use client'

import { useState, useEffect } from 'react'

interface Video {
  id: { videoId: string }
  snippet: {
    title: string
    description: string
    thumbnails: { medium: { url: string } }
    publishedAt: string
  }
}

export default function YouTube() {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        // Replace with your YouTube channel ID
        const channelId = 'YOUR_CHANNEL_ID'
        const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY

        if (!apiKey) {
          console.error('YouTube API key not found')
          setLoading(false)
          return
        }

        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${channelId}&part=snippet,id&order=date&maxResults=10`
        )
        const data = await response.json()
        setVideos(data.items || [])
      } catch (error) {
        console.error('Error fetching videos:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVideos()
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold text-neon-green mb-8">Latest YouTube Videos</h1>
      {loading ? (
        <p className="text-gray-400">Loading videos...</p>
      ) : videos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div key={video.id.videoId} className="bg-gray-800 p-4 rounded-lg border border-neon-green">
              <a
                href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <img
                  src={video.snippet.thumbnails.medium.url}
                  alt={video.snippet.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg font-bold text-neon-green mb-2 line-clamp-2">
                  {video.snippet.title}
                </h3>
                <p className="text-sm text-gray-400">
                  {new Date(video.snippet.publishedAt).toLocaleDateString()}
                </p>
              </a>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No videos found. Please check your YouTube API configuration.</p>
      )}
    </div>
  )
}
