import { useCallback } from "react";
import { createContext, useReducer } from "react";

export const PostContext = createContext();

function setListitems(currentitem, action) {
  let listtval = currentitem;
  if (action.type === "Delete_item") {
    listtval = listtval.filter((item) => item.id !== action.payload.id);
  } else if (action.type === "AddPost") {

    listtval = [
    { id: `local-${Date.now()}`, ...action.payload },
    ...listtval,
  ];

  } else if (action.type === "Addserverpost") {
    // listtval = [...action.payload.posts, ...currentitem]

    // listtval = action.payload.posts.map((post) => ({
    //   ...post,
    //   id: `server-${post.id}`,

    // }));

    const localPosts = currentitem.filter(
      (item) => !item.id.startsWith("server-")
    );

    const serverPosts = action.payload.posts.map((post) => ({
      ...post,
      id: `server-${post.id}`,
    }));

    listtval = [...localPosts, ...serverPosts];
  }

  return listtval;
}

function ListitemContext({ children }) {
  const [Listitem, dispachlistitem] = useReducer(setListitems, [
    // {
    //   id: "1",
    //   image: "",
    //   title: "traveling",
    //   body: "im traveling and exploring world",
    //   tags: ["traveling", "exploring", "toure"],
    // },
    // {
    //   id: "2",
    //   image: "",
    //   title: "diving",
    //   body: "im traveling and exploring world",
    //   tags: ["traveling", "exploring", "toure"],
    // },
  ]);

  const Deleteitem = (id) => {
    dispachlistitem({
      type: "Delete_item",
      payload: {
        id,
      },
    });
  };
  function Addpost(image, title, body, tags) {
    dispachlistitem({
      type: "AddPost",
      payload: {
        image,
        title,
        body,
        tags,
      },
    });
  }
  const Addserverpost = useCallback((posts) => {
    dispachlistitem({
      type: "Addserverpost",
      payload: {
        posts,
      },
    });
  }, []);

  return (
    <>
      <PostContext.Provider
        value={{
          Listitem,
          Deleteitem,
          Addpost,
          Addserverpost,
        }}
      >
        {children}
      </PostContext.Provider>
    </>
  );
}
export default ListitemContext;
