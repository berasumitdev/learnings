import {useDispatch} from "react-redux"
import { addItem } from "../utils/cartSlice";
export default function ItemList({ items }) {

  // for that we need a hook
  const dispatch=useDispatch();


  const handleAddItem=(item)=>{

    // dispatch an action -> addItme
// what ever the data we pass that will go as action.payload
    dispatch(addItem(item))


    /* basically internally rdux convert this lsike an object like this  

    {
      actions:"pizza"
    }

    this use in slice reducer fn =>action.payload
    */

  }

  return (
    <div className="border-t border-gray-200">
      {items.map((item) => (
        <div
          key={item.card.info.id}
          className="flex justify-between gap-6 px-6 py-8 border-b border-gray-100 hover:bg-gray-50"
        >
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">
              {item.card.info.name}
            </h3>

            <p className="mt-2 text-base font-medium text-gray-800">
              ₹ {(item.card.info.price || item.card.info.defaultPrice) / 100}
            </p>

            <p className="mt-3 text-sm text-gray-500 leading-6">
              {item.card.info.description}
            </p>
          </div>

          <button className="bg-white text-green-600 font-bold px-8 py-2 rounded-lg shadow-md border" onClick={()=>handleAddItem(item)}>
            ADD +
          </button>
        </div>
      ))}
    </div>
  );
}
