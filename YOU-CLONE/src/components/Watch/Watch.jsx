// src/components/Watch/Watch.jsx
import React from 'react';
import './Watch.css';

const Watch = ({videoId, title, description, channel, views, timestamp, closeVideo }) => {
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;

  return (
    <div className="watch-page">
      <button onClick={closeVideo} className="back-button">← Back</button>

      <div className="video-player-container">
        <iframe
          src={embedUrl}
          title="YouTube Player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

       <div className="video-details">
        <h2>{title}</h2>
        <p style={{ color: 'gray' }}>Channel: {channel}</p>
        <p style={{ color: 'gray' }}>{views} • {timestamp}</p>
        <p>{description}</p>
        <p style={{color:"#aaa"}}>Video ID: {videoId}</p>
      </div>
    </div> 
  );
};

export default Watch;
