export default function Posts({ post }) {
  return (
    <div className=" bg-white rounded shadow border border-2 p-3 flex flex-col">
      <h1 className="text-black">{post.content}</h1>
      <p  className="text-black"> Likes: {post.likes}</p>
    </div>
  );
}
