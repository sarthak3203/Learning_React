import { useCallback, useEffect, useState } from "react";
import { createContext, useReducer } from "react";

export const PostListData = createContext({
  postList: [], //tells that postList is array
  addPost: () => { }, //tells that addPost is a method
  deletePost: () => { },
})



const postListReducer = (currPostList, action) => {
  let newPostList = currPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currPostList.filter((post) => post.id !== action.payload.postId);
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...currPostList]
  } else if (action.type === "ADD_INITIAL_POSTS") {
    newPostList = action.payload.posts;
  }
  return newPostList;

};



const PostListProvider = ({ children }) => {



  const [postList, dispatchPostList] = useReducer(postListReducer, []);

  const [fetching, setFetching]=useState(false);


  const addPost = (post) => {
    dispatchPostList({
      type: "ADD_POST",
      payload: post,

    },)

  };


  const addInitialPosts = (posts) => {
    dispatchPostList({
      type: "ADD_INITIAL_POSTS",
      payload: {
        posts: posts,
      },

    },)

  };

  const deletePost = useCallback((postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: {
        postId,
      },
    });

  },[dispatchPostList]);

  /*useEffect(() => {
    setFetching(true); 
    const controller= new AbortController();
    const signal = controller.signal;
    

      return () =>{
        controller.abort(); //if someone change the tab after clicking on fetch post, then the component dies and while cleaning up useeffect, it will abort the fetch request made to the browser as there is no need to fetch anything now bcos the user went to another component or tab
      };
  }, []); */



  return <PostListData.Provider value={{
    postList: postList,
    addPost: addPost,
    deletePost: deletePost,
  }}>
    {children}
  </PostListData.Provider>

}




export default PostListProvider;

