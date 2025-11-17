import React from 'react';
import './Recommended.css';
import { videoData } from "../../data/videos"; // Keep the import

const Recommended = ({ openVideo }) => {
    return (
        <div className='recommended-container'>
            {videoData.map((item, index) => (
                <div
                    className='video-card'
                    key={index}
                    onClick={() =>  openVideo({
            id: item.videoId,
            title: item.title,
            channel: item.channel,
            thumbnail: item.thumbnail,
            views: item.views,
            timestamp: item.timestamp,
            description: item.description
          })}
                >
                    <img src={item.thumbnail} alt={item.title} className='thumbnail' />
                    <div className='video-info'>
                        <h3 style={{ color: 'white' }}>{item.title}</h3>
                        <p className='channel-name' style={{ color: 'gray' }}>{item.channel}</p>
                        <p className='views-time' style={{ color: 'gray' }}>
                            {item.views} • {item.timestamp}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Recommended;
