import { useContext, useRef } from "react";
import { PostListData } from "../store/post-list-store";

const CreatePost = () => {

  const { addPost } = useContext(PostListData);

  const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const likesElement = useRef();
  const dislikesElement = useRef();
  const tagsElement = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const likes = Number(likesElement.current.value);
    const dislikes = Number(dislikesElement.current.value);
    const tags = tagsElement.current.value.split(" ");

    const newPost = {
      userId,
      title: postTitle,
      body: postBody,
      reactions: { likes, dislikes },
      tags,
    };
  
    addPost(newPost);


    userIdElement.current.value = "";
    postTitleElement.current.value = "";
    postBodyElement.current.value = "";
    likesElement.current.value = "";
    dislikesElement.current.value = "";
    tagsElement.current.value = "";

  }

  return (
    <form className="create-post" onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="title" className="form-label">Post Title</label>
        <input ref={postTitleElement} type="text" className="form-control" placeholder="What are you feeling" />
      </div>

      <div className="mb-3">
        <label htmlFor="title" className="form-label">Post Body</label>
        <textarea ref={postBodyElement} rows="4" type="text" className="form-control" placeholder="Tell me more" />
      </div>
      <div className="mb-3">
        <label htmlFor="userId" className="form-label">User Id</label>
        <input ref={userIdElement} type="text" className="form-control" placeholder="Enter your user id" />
      </div>
      <div className="mb-3">
        <label htmlFor="likes" className="form-label">Likes</label>
        <input ref={likesElement} type="text" className="form-control" placeholder="Enter no. of likes" />
      </div>
      <div className="mb-3">
        <label htmlFor="dislikes" className="form-label">Dislikes</label>
        <input ref={dislikesElement} type="text" className="form-control" placeholder="Enter no. of dislikes" />
      </div>
      <div className="mb-3">
        <label htmlFor="tags" className="form-label">Tags</label>
        <input ref={tagsElement} type="text" className="form-control" placeholder="Enter tags seperated by space" />
      </div>

      <button type="submit" className="btn btn-primary">Post</button>
    </form>
  );
}

export default CreatePost;
