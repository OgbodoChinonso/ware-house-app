import { useState } from 'react'
// type Status = {
//   isOnline: boolean
// }
// const UserStatus = ( { isOnline }: Status) =>
//     {return 
//       (
//         <p>{isOnline ? 'User is online ': 'User is offline'}</p>
//       )}


// export default UserStatus



// import UserStatus from "./UserStatus"

// function App() {
//   return (
//     <div>
//       <UserStatus isOnline= {true} />
//     </div>
//   )
// }

// export default App


// const Counter = () => {
//   const [count, setCount] = useState<number>(0)
//   return (
//   <div>
//     <button onClick={() => setCount(prevCount => prevCount + 1)}>+</button>
//   <p>{count}</p>
//   <button onClick={() => setCount(preCount => preCount - 1)}>-</button>
//   </div>
//   )
// }

// export default Counter
//11:39 9%

const SongList = ({songs: string[]}) => {
  return (
    <li>
      {songs}
    </li>
  )
}

export default SongList



import  SongList  from './SongList'


<SongList songs={['Humble, DNA']}