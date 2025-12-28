/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useMemo } from 'react';
import useFetch from '../hooks/useFetch';


const STORY_DURATION = 5000;

const StoriesApp = () => {
 // const [stories, setStories] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);
  //const [isLoading, setIsLoading] = useState(true);
  const fetchOptions = useMemo(() => ({
    method: 'GET',
    headers: { 'Accept': 'application/json' }
  }), []);
  const { data: stories, loading:isLoading, error } = useFetch('/data/stories.json' , fetchOptions);

  // // 1. Fetch JSON 
  // useEffect(() => {
  //   fetch('/data/stories.json') 
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setStories(data);
  //       setIsLoading(false);
  //     })
  //     .catch((err) => console.error("Error loading stories:", err));
  // }, []);

  
//console.log("stories",stories);

  // 2. Navigation logic
  const handleNext = () => {
    setCurrentIndex((prev) => (prev < stories.length - 1 ? prev + 1 : null));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  // 3. Auto-advance timer
  useEffect(() => {
    if (currentIndex === null) return;

    const timer = setTimeout(handleNext, STORY_DURATION);
    
    return () => clearTimeout(timer);
  }, [currentIndex, stories.length]);

  console.log("currentIndex",currentIndex);
  
  if (isLoading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="mobile-container">
      {/* Horizontal Thumbnail List */}
      <div className="story-bar">
        {stories.map((story, index) => (
          <div key={story.id} className="story-thumb" onClick={() => setCurrentIndex(index)}>
            <img src={story.imageUrl} alt={story.username} />
          </div>
        ))}
      </div>

      {/* Full Screen Story Viewer */}
      {currentIndex !== null && (
        <div className="story-viewer">
          
          {/* Progress Bar Container */}
          <div className="progress-container">
            {stories.map((_, index) => (
              <div key={index} className="progress-bg">
                <div 
                  key={index === currentIndex ? `active-${index}` : `inactive-${index}`}
                  className={`progress-fill ${index === currentIndex ? 'animating' : ''}`}
                  style={{ width: index < currentIndex ? '100%' : '0%' }}
                />
              </div>
            ))}
          </div>

          <button 
            className="close-btn" 
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex(null);
            }}
          >
            ✕
          </button>

          {/* Invisible Tap Zones */}
          <div className="tap-zones">
            <div className="zone-left" onClick={(e) => { e.stopPropagation(); handlePrev(); }} />
            <div className="zone-right" onClick={(e) => { e.stopPropagation(); handleNext(); }} />
          </div>

          <div className="story-content">
            <img 
              key={stories[currentIndex].id} 
              src={stories[currentIndex].imageUrl} 
              className="active-image" 
              alt="story content" 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default StoriesApp;