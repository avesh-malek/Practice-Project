import Posts from "./Posts";
import { PostContext } from "../Store/Itemcontext";
import { useContext, useEffect, useState } from "react";
import Emptymessege from "./Emptymessege";
import Spinner from "./Spinner";

function Postlist() {
  const { Listitem, Addserverpost } = useContext(PostContext);
  const [fetching, setfetching] = useState(false);

  useEffect(() => {
    const abort = new AbortController();
    const signal = abort.signal;

    setfetching(true);
    fetch("https://dummyjson.com/posts", { signal })
      .then((res) => res.json())
      .then((data) => {
        Addserverpost(data.posts);
        setfetching(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.log(err);
        }
      });

    return () => {
      abort.abort();
      console.log("canceled");
    };
  }, []);

  return (
    <>
      {fetching && <Spinner />}
      {!fetching && Listitem.length === 0 && <Emptymessege />}
      {!fetching && (
        <div className="mycards">
          {Listitem.map((item) => (
            <Posts listsitem={item} key={item.id} />
          ))}
        </div>
      )}
    </>
  );
}
export default Postlist;
