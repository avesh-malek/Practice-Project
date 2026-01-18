import Posts from "./Posts"
import { PostContext } from "../Store/Itemcontext"
import { useContext } from "react"
import Emptymessege from "./Emptymessege"

function Postlist(){

    const {Listitem} = useContext(PostContext)

    return(
        <>
        {Listitem.length === "" && <Emptymessege/>}
        <div className="mycards">
            {Listitem.map((item)=> <Posts listsitem = {item} key={item.id}/>)}
        </div>
        </>
    )
}
export default Postlist