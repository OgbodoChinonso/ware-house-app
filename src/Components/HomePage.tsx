import ProductEntry from './ProductsEntry'
import Login from './Login'
import PracticeComponent from './Hooks'

function HomePage(){
  return(
    <>
    <div className='bg-yellow-900 min-h-screen flex justify-center items-center '>
      <div className='bg-yellow-500 w-[300px] p-7 rounded-md m-8'>
        <h2 className='text-center font-bold'>Flake's Warehouse
        </h2>
        <ProductEntry /> 
        <button className='bg-yellow-300 mt-5 hover:bg-yellow-100 p-2 rounded-md text'>Login your Account</button>
      </div>
       <Login />
      < PracticeComponent />
    </div>    
    </>
  )
};

export default HomePage


