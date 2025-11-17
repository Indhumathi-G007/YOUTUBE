import React from "react";
import { videoData } from "../data/videos";
import "./SearchResults.css";



const SearchResults = ({ query, openVideo }) => {
  const filteredVideos = videoData.filter(
    (video) =>
      video.title.toLowerCase().includes(query.toLowerCase()) ||
      video.channel.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ color: "white" }}>
      <h2>Search Results for: "{query}"</h2>

      {filteredVideos.length === 0 ? (
        <p>No results found.</p>
      ) : (
        <div className="recommended-container">
          {filteredVideos.map((video, index) => (
            <div
              key={index}
              className="video-card"
              onClick={() => openVideo(video.videoId)}
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="thumbnail"
              />
              <div className="video-info">
                <h3>{video.title}</h3>
                <p className="channel-name">{video.channel}</p>
                <p className="views-time">
                  {video.views} • {video.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
