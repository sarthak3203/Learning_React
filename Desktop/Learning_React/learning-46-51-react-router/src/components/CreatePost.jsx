import { useContext, useRef } from "react";
import { PostListData } from "../store/post-list-store";
import { Form, redirect, useNavigate } from "react-router-dom";

const CreatePost = () => {

 /* const { addPost } = useContext(PostListData);
  const navigate = useNavigate();*/

  /*const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();*/

  /*const handleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags = tagsElement.current.value.split(" ");


    userIdElement.current.value = "";
    postTitleElement.current.value = "";
    postBodyElement.current.value = "";
    reactionsElement.current.value = "";
    tagsElement.current.value = "";



  
  }*/ //we dont need all this code now becos we are using action of react-router-dom which handles all these things internally

  return (
    <Form method="POST" className="create-post">
      <div className="mb-3">
        <label htmlFor="title" className="form-label">Post Title</label>
        <input name="title" type="text" className="form-control" placeholder="What are you feeling" />
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">Post Body</label>
        <textarea name="body" rows="4" type="text" className="form-control" placeholder="Tell me more" />
      </div>
      <div className="mb-3">
        <label htmlFor="userId" className="form-label">User Id</label>
        <input name="userId" type="text" className="form-control" placeholder="Enter your user id" />
      </div>
      <div className="mb-3">
        <label htmlFor="reactions" className="form-label">Reactions</label>
        <input name="reactions" type="text" className="form-control" placeholder="Enter no. of reactions" />
      </div>
     
      <div className="mb-3">
        <label htmlFor="tags" className="form-label">Tags</label>
        <input name="tags" type="text" className="form-control" placeholder="Enter tags seperated by space" />
      </div>

      <button type="submit" className="btn btn-primary">Post</button>
    </Form>
  );
}

export async function createPostAction(data) {
  const formData= await data.request.formData();
  const postData= Object.fromEntries(formData);
  postData.tags=postData.tags.split(" ");
  console.log(postData);
  fetch('https://dummyjson.com/posts/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body:JSON.stringify(postData),
  })
  .then(res => res.json())
  .then(post=>{console.log(post);
    //navigate("/");after performing handle onSubmit and adding post, goes directly to "/" path i.e., home tab
  }
);

return redirect("/");
};

export default CreatePost;
