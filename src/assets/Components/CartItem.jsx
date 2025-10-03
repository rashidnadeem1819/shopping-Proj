import { FcDeleteDatabase } from "react-icons/fc";
import { useDispatch } from "react-redux";
import { remove } from "../redux/Slices/CartSlices";
import { toast } from "react-hot-toast";

const CartItem = ({ item, itemIndex }) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.success("Item Removed");
  };

  return (
    <div className="flex items-center justify-between bg-white p-4 mb-6 rounded-xl shadow-lg w-[60%] mx-auto hover:shadow-xl transition-all duration-300 ease-in-out">
      
      {/* Left: Image and Text */}
      <div className="flex items-center gap-5">
        <img
          src={item.image}
          alt={item.title}
          className="w-28 h-28 object-contain rounded-lg bg-gray-100"
        />
        <div className="flex flex-col gap-2">
          <h1 className="text-lg font-bold text-gray-800 line-clamp-1">{item.title}</h1>
          <p className="text-gray-600 text-sm line-clamp-2">{item.description}</p>
        </div>
      </div>

      {/* Right: Price and Delete */}
      <div className="flex flex-col items-end justify-between gap-3">
        <p className="text-green-600 font-bold text-lg">${item.price}</p>
        <button
          onClick={removeFromCart}
          className="text-red-600 hover:text-red-500 transition duration-200"
          title="Remove from Cart"
        >
          <FcDeleteDatabase size={26} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
