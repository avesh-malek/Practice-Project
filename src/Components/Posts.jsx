import { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { PostContext } from "../Store/Itemcontext";

function Posts({ listsitem }) {
  const { Deleteitem } = useContext(PostContext);
  return (
    <>
      <div className="card posts">
        {listsitem.image && (
          <img
            src={listsitem.image}
            className="card-img-top"
            alt={listsitem.title}
          />
        )}
        <div className="card-body carditemcenter">
          <h5 className="card-title">
            {listsitem.title}
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              <MdDelete onClick={() => Deleteitem(listsitem.id)} />
              {/* <span class="visually-hidden">unread messages</span> */}
            </span>
          </h5>
          <p className="card-text">{listsitem.body}</p>

          <div className="hashtags">
            {listsitem.tags.map((tag) => (
              <span key={tag} className="badge text-bg-primary">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
export default Posts;
