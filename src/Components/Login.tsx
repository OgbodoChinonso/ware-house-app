function Login(){
  return(
    <>
    <div className='flex justify-center p-4 bg-slate-100 rounded-md mt-5 w-[400px] h-[500px] '>
      <div className='mt-15'>
        <h2 className='font-bold mt-5'>Username</h2>
      <input type='text' className='bg-slate-300 rounded-md mt-1' placeholder='Input username' />
      <h2 className='font-bold mt-3'>Password</h2>
      <input type='password' className='bg-slate-300 rounded-md mt-1' placeholder='Password' /> 
      <button className='text-slate-200 hover:bg-slate-700 bg-slate-500 rounded-md ml-3 w-[55px]'>Login</button>
      </div>
    </div>
    
    </>
  )
};

export default  Login;