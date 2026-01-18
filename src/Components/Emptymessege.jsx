import { useContext } from "react";
import { PostContext } from "../Store/Itemcontext";

function Emptymessege() {
  const { Addserverpost } = useContext(PostContext);

  return (
    <>
      <center>
        <h1> no item is here</h1>
  
      </center>
    </>
  );
}
export default Emptymessege;
