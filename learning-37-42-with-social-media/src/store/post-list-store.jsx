import { useCallback } from "react";
import { createContext, useReducer } from "react";

export const PostListData = createContext({
  postList: [], //tells that postList is array
  addPost: () => { }, //tells that addPost is a method
  deletePost: () => { },
  addInitialPosts: () => { }, //add the posts fetched from server using Get Posts from Server button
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

  const addPost = (userId, postTitle, postBody, likes, dislikes, tags) => {
    dispatchPostList({
      type: "ADD_POST",
      payload: {
        id: Date.now(),
        title: postTitle,
        body: postBody,
        likes: likes,
        dislikes: dislikes,
        userId: userId,
        tags: tags,
      },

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



  return <PostListData.Provider value={{
    postList: postList,
    addPost: addPost,
    deletePost: deletePost,
    addInitialPosts: addInitialPosts,
  }}>
    {children}
  </PostListData.Provider>

}




export default PostListProvider;

