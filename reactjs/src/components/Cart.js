import React from 'react'
import {useDispatch, useSelector} from "react-redux"
import { clearCart } from '../utils/cartSlice';
export default function Cart() {

  const dispatch=useDispatch();

  // from wholw store we only want cart items
  const cartItems = useSelector((store) => store.cart.items);

  const removeCart=()=>{
    dispatch(clearCart())
  }


  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div className="text-8xl">🛒</div>

        <h2 className="text-3xl font-bold mt-4">Your cart is empty</h2>

        <p className="text-gray-500 mt-2">
          Add some delicious food to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">
        🛒 Your Cart ({cartItems.length})
      </h1>

      <div className="space-y-4">
        {cartItems.map((item, index) => {
          const info = item.card.info;

          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-5 flex gap-5"
            >
              {/* Image */}
              <img
                src={`https://media-assets.swiggy.com/swiggy/image/upload/${info.imageId}`}
                alt={info.name}
                className="w-32 h-32 rounded-xl object-cover"
              />

              {/* Content */}
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800">{info.name}</h2>

                <p className="text-sm text-orange-500 font-medium mt-1">
                  {info.category}
                </p>

                <p className="text-gray-500 mt-2 line-clamp-2">
                  {info.description}
                </p>

                <div className="mt-4 flex justify-between items-center">
                  <span className="text-xl font-bold text-green-600">
                    ₹{(info.price || info.defaultPrice) / 100}
                  </span>

                  <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg" onClick={removeCart}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
