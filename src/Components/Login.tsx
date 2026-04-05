function Login(){
  return(
    <>
    <div className='flex justify-center  p-4 bg-slate-100 rounded-md mt-5 w-[400px] h-[500px]  '>
      <div className=' mt-15'>
        <h2 className='font-bold mt-5'>Username</h2>
      <input type='text' className=' p-4 bg-slate-300 rounded-md mt-1' placeholder='Input username' />
      <h2 className='font-bold mt-3'>Password</h2>
      <input type='password' className='p-4 bg-slate-300 rounded-md mt-1' placeholder='Password' /> 
        <button className='block text-slate-300 hover:bg-slate-800 bg-slate-600 rounded-md mt-3 w-[55px]'>Login</button>
        <div className='mt-35 flex justify-center gap-1'>
          <p>Don't have an account?</p>
        <button className='text-slate-300 hover:bg-slate-800 bg-slate-600 rounded-md ml-3 w-[65px]'>Sign up</button>
        </div>
      </div>
    </div>
    
    </>
  )
};

export default  Login;