import Navbar from "./assets/Components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./assets/Pages/Home";
import Cart from "./assets/Pages/Cart";


const App = () => {
  return (<div> 
  
          <div className="bg-slate-700">
            <Navbar/>
          </div>
          <Routes>
            <Route path="/" element={<Home/>}/>

            <Route path="/cart" element={<Cart/>}/>
          </Routes>

   </div>);
};
export default App;