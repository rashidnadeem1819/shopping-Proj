import { BsFillCartCheckFill } from "react-icons/bs";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const { cart } = useSelector((state) => state.cart);

    return (
    <div className="">
            <nav className="flex justify-between items-center h-20 mx-auto">

                <NavLink to="/">
                    <div className="ml-5">
                        <img src="./logo.svg" className="h-14 "/>
                    </div>
                </NavLink>

                <div className="flex items-center font-slate-100 mr-6 space-x6">
                    <NavLink to="/">
                         <p className="text-gray-200 mr-5">Home</p>
                    </NavLink>

                    <NavLink to="/cart">
                        <div className="relative  bg-gray-400">
                             <BsFillCartCheckFill className="text-2xl"/>
                             {
                                cart.length > 0 &&
                                 <span
                                 className="absolute -top-1 -right-2 bg-green-600 text-xs w-5 h-5 flex
                                 justify-center items-center animate-bounce rounded-full text-white"
                                 >{cart.length} </span>
                             }
                            
                        </div>
                    </NavLink>
                                     
                </div>
            </nav>
    </div>
    )
};

export default Navbar;