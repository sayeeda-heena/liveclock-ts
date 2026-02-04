import { useState,useEffect } from 'react'
import './index.css'

function App() {
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    },1000);

    return () => clearInterval(timer);
  },[]);

  const formatTime = time.toLocaleTimeString(
    [], {hour: "2-digit", minute: "2-digit", second: "2-digit",}
  );

  const formatDate = time.toLocaleDateString(
    [], {weekday: "long", month: "long", day: "numeric", year: "numeric", }
  );

  return (
    <div className='min-h-screen w-full flex justify-center items-center p-4  bg-linear-to-br from-indigo-400 via-pink-400 to-purple-400'>
      <div className='bg-black/30 backdrop-blur-lg p-8 rounded-2xl shadow-2xl text-center border border-white/90 min-w-xl '>
      <h1 className='text-5xl font-extrabold mb-4 tracking-widest drop-shadow-lg bg-linear-to-r from-green-500 to-blue-500 bg-clip-text text-transparent'>Live Clock</h1>
      <div className='text-7xl font-extrabold tracking-wider mb-3 text-gray-800'>{formatTime}</div>
      <p className='text-lg opacity-90'>{formatDate}</p>
      </div>

    </div>
  )

}

export default App;