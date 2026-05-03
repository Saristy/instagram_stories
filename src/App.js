import React, { useState } from "react";
import StoryList from "./components/StoryList";
import StoryViewer from "./components/StoryViewer";
import storiesData from "./data/stories.json";

function App() {
  const [currentIndex, setCurrentIndex] = useState(null);

  return (
    <div>
      <StoryList stories={storiesData} onSelect={setCurrentIndex} />

      {currentIndex !== null && (
        <StoryViewer
          stories={storiesData}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          onClose={() => setCurrentIndex(null)}
        />
      )}
    </div>
  );
}

export default App;
