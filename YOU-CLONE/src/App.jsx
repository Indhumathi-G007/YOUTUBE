import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Recommended from "./components/Recommended/Recommended";
import Watch from "./components/Watch/Watch";
import Categories from "./components/Categories/Categories";
import SearchResults from "./components/SearchResults";
import "./App.css";


const App = () => {
  const [sidebar, setSidebar] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");


  // Open a video in Watch page
  const openVideo = (videos) => {
    setSelectedVideo(videos);
    setSearchQuery("");
  };

  // Close Watch page
  const closeVideo = () => {
    setSelectedVideo(null);
  };

  // Handle search from Navbar
  const handleSearch = (query) => {
    setSearchQuery(query);
    setSelectedVideo(null);
  };

  // Home button handler
  const goToHome = () => {
    setSelectedVideo(null);
    setSearchQuery("");
  };

  // Decide what to render
  let mainContent;
  if (selectedVideo) {
    // Watch page with recommended videos on the RIGHT
    mainContent = (
      <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
        {/* Main video on the left */}
        <div style={{ flex: 3 }}>
          <Watch
  videoId={selectedVideo.id}
  title={selectedVideo.title}
  description={selectedVideo.description}
  channel={selectedVideo.channel}
  views={selectedVideo.views}
  timestamp={selectedVideo.timestamp}
  closeVideo={closeVideo}
/>

        </div>

        {/* Recommended videos on the right */}
        <div
          style={{
            flex: 1,
            maxHeight: "80vh",
            overflowY: "auto",
            padding: "10px",
            background: "#181818",
            borderRadius: "4px",
          }}
        >
          <Recommended openVideo={openVideo} />
        </div>
      </div>
    );
  } else if (searchQuery) {
    mainContent = <SearchResults query={searchQuery} openVideo={openVideo} />;
  } else {
    mainContent = (
      <>
        <Categories />
        <Recommended openVideo={openVideo} />
      </>
    );
  }

  return (
    <div>
      {/* Navbar */}
      <Navbar toggleSidebar={() => setSidebar(!sidebar)} handleSearch={handleSearch} />

      {/* Sidebar */}
      <Sidebar sidebar={sidebar} goToHome={goToHome} />

      {/* Main content */}
      <div
        className="main-content"
        style={{
          marginLeft: sidebar ? 220 : 70,
          marginTop: 70,
          padding: 20,
          transition: "margin-left 0.3s",
        }}
      >
        {mainContent}
      </div>
    </div>
  );
};

export default App;
