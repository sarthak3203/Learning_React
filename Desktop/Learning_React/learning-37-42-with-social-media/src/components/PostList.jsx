import Post from "./Post";
import { PostListData } from "../store/post-list-store";
import { useContext, useEffect, useState } from "react";
import WelcomeMessage from "./WelcomeMessage";
import LoadingSpinner from "./LoadingSpinner";

const PostList = () => {
  const [fetching, setFetching]=useState(false);


  const { postList, addInitialPosts } = useContext(PostListData);
  useEffect(() => {
    setFetching(true); 
    const controller= new AbortController();
    const signal = controller.signal;
    fetch("https://dummyjson.com/posts",{signal})
      .then((res) => res.json())
      .then((data) => {
        addInitialPosts(data.posts);
        setFetching(false);
      });

      return () =>{
        console.log("cleaning up useeffect")
        controller.abort(); //if someone change the tab after clicking on fetch post, then the component dies and while cleaning up useeffect, it will abort the fetch request made to the browser as there is no need to fetch anything now bcos the user went to another component or tab
      };
  }, []);

  return (
    <>{fetching && <LoadingSpinner></LoadingSpinner>} {/*if fetching is true then only show loading spinner*/}
      {!fetching && postList.length === 0 && <WelcomeMessage ></WelcomeMessage>}
      {!fetching && postList.map((post) => (<Post key={post.id} post={post}></Post>))}
    </>
    //!fetching means if fetching is done that is if fetching is false then only show welcome msg and postlist based on the number of posts fetched.
  );
}
export default PostList;