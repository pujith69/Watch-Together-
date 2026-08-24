"use client";

import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const socketRef = useRef<ReturnType<typeof io> | null>(null);

  // Connect to Socket.IO server
  useEffect(() => {
    const socket = io("http://127.0.0.1:3001");

    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("Connected to Socket.IO:", socket.id);
    });

    // Receive PLAY event from another user
    socket.on("video-play", (position) => {
      console.log("Another user pressed play at:", position);

      if (videoRef.current) {
        videoRef.current.currentTime = position;
        videoRef.current.play();
      }
    });

    socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error);
    });

    // Disconnect when component is removed
    return () => {
      socket.disconnect();
    };
  }, []);

  // Play video + tell other users
  const playVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();

      const position = videoRef.current.currentTime;

      socketRef.current?.emit("video-play", position);

      console.log("Sent video-play:", position);
    }
  };

  // Pause video locally
  const pauseVideo = () => {
    videoRef.current?.pause();
  };

  // Skip forward 10 seconds
  const skipForward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime += 10;
    }
  };

  // Skip backward 10 seconds
  const skipBackward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime -= 10;
    }
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-full max-w-5xl px-6">

        <h1 className="text-white text-3xl font-bold mb-6">
          Watch Together
        </h1>

        <video
          ref={videoRef}
          controls
          className="w-full rounded-lg"
          src="/movie.mp4"
          onPlay={() => console.log("VIDEO PLAYED")}
          onPause={() => console.log("VIDEO PAUSED")}
          onSeeked={() =>
            console.log(
              "VIDEO SEEKED:",
              videoRef.current?.currentTime
            )
          }
        />

        <div className="flex gap-3 mt-4">

          <button
            onClick={playVideo}
            className="bg-white text-black px-4 py-2 rounded"
          >
            ▶ Play
          </button>

          <button
            onClick={pauseVideo}
            className="bg-white text-black px-4 py-2 rounded"
          >
            ⏸ Pause
          </button>

          <button
            onClick={skipBackward}
            className="bg-white text-black px-4 py-2 rounded"
          >
            ↩ -10s
          </button>

          <button
            onClick={skipForward}
            className="bg-white text-black px-4 py-2 rounded"
          >
            +10s ↪
          </button>

        </div>
      </div>
    </main>
  );
}