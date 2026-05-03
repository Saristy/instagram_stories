import React, { useEffect, useState } from "react";

function StoryViewer({ stories, currentIndex, setCurrentIndex, onClose }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const img = new Image();
    img.src = stories[currentIndex].image;
    img.onload = () => setLoading(false);

    const timer = setTimeout(() => {
      handleNext();
    }, 5000);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div style={styles.viewer}>
      {loading && <div style={styles.loader}>Loading...</div>}

      <img src={stories[currentIndex].image} alt="" style={styles.image} />

      {/* Tap Zones */}
      <div style={styles.left} onClick={handlePrev}></div>
      <div style={styles.right} onClick={handleNext}></div>

      {/* Close */}
      <button style={styles.close} onClick={onClose}>
        X
      </button>
    </div>
  );
}

const styles = {
  viewer: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "black",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  left: {
    position: "absolute",
    left: 0,
    top: 0,
    width: "50%",
    height: "100%",
  },
  right: {
    position: "absolute",
    right: 0,
    top: 0,
    width: "50%",
    height: "100%",
  },
  loader: {
    position: "absolute",
    top: "50%",
    left: "50%",
    color: "white",
  },
  close: {
    position: "absolute",
    top: "20px",
    right: "20px",
    fontSize: "18px",
  },
};

export default StoryViewer;
