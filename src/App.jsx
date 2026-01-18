import 'bootstrap/dist/css/bootstrap.min.css'
import Header from './Components/Header'
import ListitemContext from './Store/Itemcontext'

import './App.css'
import Footer from './Components/Footer'
import Sidebar from './Components/Sidebar'
import Form from './Components/Form'
import Postlist from './Components/Postlist'
import { useState } from 'react'

function App() {

  const [activeui,setactiveui] = useState("Home")
  

  return (
    <>  
    <ListitemContext>
    <div className="container11">
        <Sidebar setui={setactiveui} activeui={activeui}></Sidebar>
        <div className="content11">

        <Header></Header>
        {activeui === "Home" ? <Postlist/> :<Form/>}
        <Footer></Footer>
        </div>
    </div>
    </ListitemContext>
    </>
  )
}

export default App
