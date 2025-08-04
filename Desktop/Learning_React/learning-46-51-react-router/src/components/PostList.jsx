import Post from "./Post";
import { PostListData } from "../store/post-list-store";
import { useContext, useEffect, useState } from "react";
import WelcomeMessage from "./WelcomeMessage";
import LoadingSpinner from "./LoadingSpinner";
import { useLoaderData } from "react-router-dom";

const PostList = () => {
const postList=useLoaderData();


  return (
    <>{/*fetching && <LoadingSpinner></LoadingSpinner>} {/*if fetching is true then only show loading spinner*/}
      {/*!fetching && */postList.length === 0 && <WelcomeMessage ></WelcomeMessage>}
      {/*!fetching && */postList.map((post) => (<Post key={post.id} post={post}></Post>))}
    </>
    //!fetching means if fetching is done that is if fetching is false then only show welcome msg and postlist based on the number of posts fetched.
  );


};

export const postLoader = async () => {
  const response = await fetch("https://dummyjson.com/posts");
  const data = await response.json();
  return data.posts; // ✅ Make sure to return the posts array
};


export default PostList;