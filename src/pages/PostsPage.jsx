import { useState } from "react";
import Posts from "../components/Posts";

export default function PostsPage() {
  const [posts, setPosts] = useState([
    { content: "post1", likes: 5 },
    { content: "post2", likes: 8 },
    { content: "post3", likes: 9 },
    { content: "post4", likes: 10 },
  ]);
  return (
    <div className="container flex flex-col gap-3">
      {posts.map((el, index) => {
        return <Posts key={index} post={el}/>
         
        
      })}
    </div>
  );
}
