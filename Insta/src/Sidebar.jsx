import React from 'react'

function Sidebar() {
  return (
    <div className="m-3 fw-medium ">
     <div className="d-flex flex-column gap-3 position-fixed top-0">
        <img className = "logo-txt" src="src/assets/insta-text.webp" alt="Instagram Text" />
        <div><i className="bi bi-house-door"></i>Home</div>
        <div ><i className="bi bi-search-heart"></i>Search</div>
        <div><i className="bi bi-compass"></i>Explore</div> 
        <div><i className="bi bi-play-circle"></i>Reels</div>
        <div><i className="bi bi-chat-right-heart"></i>Messages</div>
        <div><i className="bi bi-bell"></i>Notification</div>
        <div><i className="bi bi-file-plus"></i>Create</div>
        <div><i className="bi bi-person"></i>Profile</div>
    </div>
    <div className="position-fixed bottom-0 d-flex flex-column gap-3 mb-3">
        <div><i className="bi bi-threads"></i>Threds</div>
        <div><i className="bi bi-list"></i>More</div>
    </div>
    </div>
   

  )
}

export default Sidebar