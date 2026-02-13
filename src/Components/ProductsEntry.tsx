import { useState } from 'react'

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
       <button className='w-30 mt-5 bg-green-200 rounded-md hover:bg-green-500'>Add Products</button> 
    </div>
    <div className=''>
      <button onClick={addCount} className='cursur-pointer border-1 rounded-md'>+</button>
      <p>{count}</p>
      <button onClick={subCount} className='border-1 cursor-pointer bg-ember-300 rounded-md'>-</button>
    </div>
    
    </>
  )
};

export default ProductEntry