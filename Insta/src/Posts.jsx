import React from 'react'
import { useState,useEffect } from 'react';

function Posts() {

    const [posts,setPosts] = useState([]);

    useEffect(()=>{
        fetch('http://localhost:3000/posts')
        .then(((data)=>data.json()))
        .then((data => setPosts(data)))
        .catch(err => console.log(err))
    },[]);

  return (
    <div className="d-flex justify-content-center ">
        {posts.length > 0 ? (
            <div>
            {posts.map((post)=>(
                <div key={post.id} className="post-container d-flex flex-column gap-2 m-3 p-3 border rounded ">
                    <div className="d-flex">
                        <img className="dp rounded-circle" src={post.user.profile_pic} alt={post.user.username} />
                        <h5 className="mt-1 p-2">{post.user.username}</h5 >
                    </div>
                    <div className="d-flex flex-column">
                        
                        <img className="post" src={post.image} alt={post.user.username} />
                    </div>
                    <h6>{post.caption}</h6>
                    <div className="d-flex ">
                        <i className="bi bi-suit-heart"></i>
                        <h6 className="count">{post.likes}</h6>
                        <i className="bi bi-chat"></i>
                        <h6 className="count">{post.comments.length}</h6>
                        <i className="bi bi-send"></i>
                        <div className="save">
                            <i className="bi bi-bookmark"></i>
                            <b>{post.saved}</b>
                        </div>
                        
                        

                    </div>
                    
                </div>
            ))}</div>):(
                <div>Posts loading..</div>
            )
            }
    </div>
  )
}

export default Posts