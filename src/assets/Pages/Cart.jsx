import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../Components/CartItem";
import { useEffect, useState } from "react";

const Cart = () => {
  const { cart } = useSelector(state => state.cart);

  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    setTotalAmount(cart.reduce((acc, curr) => acc + curr.price, 0));
  }, [cart]);

  return (
    <div className="flex w-full h-full flex-col md:flex-row gap-10 p-8">
      {cart.length > 0 ? (
        <>
          {/* 🛒 Cart Items List */}
          <div className="flex flex-col gap-6 flex-1">
            {cart.map((item, index) => (
              <CartItem key={item.id} item={item} itemIndex={index} />
            ))}
          </div>

          {/* ✅ Checkout Summary Box */}
          <div className="w-80 h-120 md:w-[30%] bg-white p-6 mr-20 shadow-lg rounded-xl border border-gray-200">
            <h2 className="text-2xl font-semibold text-green-700 mb-2">Your Cart</h2>
            <p className="text-lg text-gray-600 mb-4">Summary</p>
            <p className="text-sm text-gray-500 mb-6 ">Total Items: {cart.length}</p>

            <div className="mt-auto space-y-5 ">
              <p className="text-lg font-bold text-gray-800 mt-60">
                Total Amount: <span className="text-green-600">${totalAmount.toFixed(2)}</span>
              </p>
              <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition duration-300  ">
                Checkout Now
              </button>
            </div>
          </div>
        </>
      ) : (
        // 🛒 Empty Cart Message
        <div className="flex flex-col items-center justify-center mx-auto mt-20 space-y-4">
          <h1 className="text-2xl font-semibold text-gray-600">Your Cart is Empty</h1>
          <Link to={"/"}>
            <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-300">
              Shop Now
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
