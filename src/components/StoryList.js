import React from "react";

function StoryList({ stories, onSelect }) {
  return (
    <div style={styles.container}>
      {stories.map((story, index) => (
        <img
          key={story.id}
          src={story.image}
          alt=""
          style={styles.story}
          onClick={() => onSelect(index)}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    overflowX: "auto",
    padding: "10px",
  },
  story: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    marginRight: "10px",
    objectFit: "cover",
    cursor: "pointer",
  },
};

export default StoryList;
