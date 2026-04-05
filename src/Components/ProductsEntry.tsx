import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import { FaMinus } from 'react-icons/fa'

function ProductEntry(){
  // const addProducts= (list<string>) => {list.map()};
  const [count, setCount]=useState(0);
  function addCount(){
    return setCount((prevCount)=> prevCount +1);
  };
  function subCount(){
    return setCount((prevCount) => prevCount -1); 
  }

  return(
    <>
    <div className=''>
      <input type='text' className='bg-slate-300 p-2 rounded-md mt-3' placeholder='Add a product...' />
    
    <div className='flex gap-3'>
      <p className=''>Amount</p>
      <FaPlus onClick={addCount} className= 'hover:text-green-500'/>
      <p>{count}</p>
       <FaMinus onClick={subCount} className='hover:text-red-500'/> 
    </div>
    <button className='w-30 mt-5 bg-green-200 rounded-md hover:bg-green-500'>Add Products</button> 
    </div>
    </>
  )
};

export default ProductEntry