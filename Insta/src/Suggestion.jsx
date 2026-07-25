import React from 'react'
import { useState,useEffect } from 'react';

function Suggestion() {

  const [profile,setProfile] = useState([]);
  const [suggestions,setSuggestions] = useState([]);

  useEffect(()=>{
    fetch('http://localhost:3000/profile')
    .then(((data)=>data.json()))
    .then((data => setProfile(data)))
    .catch(err => console.log(err))
  },[]);

  useEffect(()=>{
    fetch('http://localhost:3000/suggestions')
    .then(((data)=>data.json()))
    .then((data => setSuggestions(data)))
    .catch(err => console.log(err))
  },[]);

  return (
    <div >
       <div className="suggestion m-4">  
      <div className="d-flex ">
          <img className="dp rounded-circle" src={profile.profile_pic} alt={profile.username} />
          <h6 className="mt-1 p-2">{profile.username}</h6 >
          <small className="ms-auto text-primary">Switch</small>
      </div>
      
      <div className="suggestion-header d-flex justify-content-between mt-5">
        <h6 className="fw-bold">Suggestions for you</h6>
        <p className="text-primary ms-auto">See All</p>
      </div>
      <div className="suggestion-list">
        {suggestions.length > 0 ? (
          <div>
            {suggestions.map((suggestion)=>(
              <div key={suggestion.id} className="d-flex justify-content-between align-items-center mt-2">
                <div className="d-flex align-items-center">
                  <img className="dp rounded-circle" src={suggestion.profile_pic} alt={suggestion.username} />
                  <div className="ms-2">
                    <h6 className="mb-0">{suggestion.username}</h6>
                    <small className="text-muted">{suggestion.mutual}</small>
                  </div>
                </div>
                <small className="text-primary">Follow</small>
              </div>
            ))}
          </div>
        ) : (
          <p>No suggestions available.</p>
        )}
      </div>
      </div> 
    </div>
  
  )
}

export default Suggestion