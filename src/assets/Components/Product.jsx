import {useSelector, useDispatch} from "react-redux";
import {toast} from "react-hot-toast";
import {add,remove} from "../redux/Slices/CartSlices";
import CartItem from "./CartItem";


const Product = ({post}) => { 

  const { cart } = useSelector((state) => state.cart);
     const dispatch = useDispatch();
     

     const addToCart = () => {
          dispatch(add(post));
          toast.success("Item added to cart")
     }

     const removeFromCart = () => {
          dispatch(remove(post.id));
          toast.error("Item removed from cart")
     }
     return (
          <div className="flex flex-col items-center justify-between 
                       hover:shadow-lg transition duration-300 ease-in gap-3 p-4 mt-10 rounded-xl outline outline-gray-200">

               <div>
                    <p className="text-gray-700 font-semibold text-lg text-left truncate w-40 mt-1 ">{post.title}</p>
               </div>
               <div>
                   <p className="w-40 text-gray-400 font-normal text-sm text-left line-clamp-2">
                              {post.description}
                    </p>
               </div>
               <div className="h-[180px]">
                    <img src={post.image}  alt={post.title} 
                    className="h-full w-full"/>
               </div>
                  <div className="flex justify-between gap-12 items-center w-full mt-5">
                     <div>
                    <p className="text-green-600 font-semibold">${post.price}</p>
               </div>
               <div>
                    {
                          cart.some((p) => p.id === post.id) ? 
                          (<button 
                              className="text-gray-700 border-2 border-gray-700 rounded-full font-semibold
                              text-[12px] p-1 px-3 uppercase
                              hover:bg-gray-700 
                              hover:text-white transition duration-300 ease-in"
                          onClick={removeFromCart}>
                              Remove Items
                          </button>) :
                          (<button 
                               className="text-gray-700 border-2 border-gray-700 rounded-full font-semibold
                              text-[12px] p-1 px-3 uppercase
                              hover:bg-gray-700 
                              hover:text-white transition duration-300 ease-in"
                          onClick={addToCart}>
                              Add to Cart
                          </button>)
                    }
                  
               </div>
             

               </div>
               

          </div>
     );
    
};


export default Product;