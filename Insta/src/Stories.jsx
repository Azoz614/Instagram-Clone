import React from "react";


function Stories() {
  const stories = [
    {
      id: 1,
      username: "your_story",
      profile_pic: "src/assets/profile1.jpeg",
    },
    {
      id: 2,
      username: "john_doe",
      profile_pic: "src/assets/profile2.jpeg",
    },
    {
      id: 3,
      username: "emma",
      profile_pic: "src/assets/profile3.jpeg",
    },
    
  ];

  return (
    <div className="stories-container">
      {stories.map((story) => (
        <div key={story.id} className="story">
          <div className="story-border">
            <img
              src={story.profile_pic}
              alt={story.username}
              className="story-img"
            />
          </div>
          <span className="story-name">{story.username}</span>
        </div>
      ))}
    </div>
  );
}

export default Stories;