import { useContext, useRef } from "react";
import { PostContext } from "../Store/Itemcontext";

function Form() {
  const { Addpost } = useContext(PostContext);

  const PosttitleElement = useRef();
  const DiscriptionElement = useRef();
  const hashtagelement = useRef();
  const imageElement = useRef();

  function handleadditem(e) {
    e.preventDefault();
    const posttitle = PosttitleElement.current.value;
    const discription = DiscriptionElement.current.value;
    const hashtags = hashtagelement.current.value
      .split(" ")
      .filter((tag) => tag.trim() !== "")
      .map(tag => tag.startsWith("#") ? tag : `#${tag}`)


    const imageFile = imageElement.current.files[0];
    const imageUrl = imageFile ? URL.createObjectURL(imageFile) : null;

    Addpost(imageUrl,posttitle, discription, hashtags);

    PosttitleElement.current.value = "";
    DiscriptionElement.current.value = "";
    hashtagelement.current.value = "";
    imageElement.current.value = "";
  }

  return (
    <>
      <form action="" className="form" onSubmit={handleadditem}>
        <div className="mb-3">
          <label htmlFor="Image" className="form-label">
            Upload Image
          </label>
          <input
            type="file"
            className="form-control"
            id="Image"
            accept="image/*"
            ref={imageElement}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="Posttitle" className="form-label">
            Enter Post Title
          </label>
          <input
            type="text"
            className="form-control"
            id="Posttitle"
            ref={PosttitleElement}
            placeholder="Enter Post Title"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="AboutPost" className="form-label">
            Enter More about Post
          </label>
          <textarea
            className="form-control"
            id="AboutPost"
            rows="2"
            ref={DiscriptionElement}
          ></textarea>
        </div>
        <div className="mb-3">
          <label htmlFor="Hashtag" className="form-label">
            Enter Hashtags
          </label>
          <input
            type="text"
            className="form-control"
            id="Hashtag"
            placeholder="Enter Hashtags"
            ref={hashtagelement}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </>
  );
}
export default Form;
