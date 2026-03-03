"use client";

import React from "react";

const VideoBackground: React.FC = () => {
    return (
        <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden bg-black">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover opacity-60 mix-blend-screen"
            >
                <source src="/hero-bg.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            {/* Subtle overlay to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />
        </div>
    );
};

export default VideoBackground;
