import { useState } from "react"
import { Calculator, RotateCw, Plus, Minus } from 'lucide-react';

const App = () => {

  const [num, setNum] = useState(0)

  const increase = () => {
    setNum((prev) => prev + 1)
  }

  const decrease = () => {
    setNum((prev) => (prev > 0 ? prev - 1 : 0))
  }

  const reset = () => {
    setNum(0)
  }

  return (
    <div className='h-screen max-sm:h-auto max-sm:min-h-[100svh] w-full flex items-center justify-center bg-[#0D0E14] text-white inset-shadow-sm inset-shadow-blue-400/50 pr-5 pl-5'>

      <div className='h-full max-sm:h-auto max-sm:min-h-[calc(100svh-2rem)] w-full flex flex-col items-center justify-between p-5 max-sm:p-3 max-sm:gap-10'>

        {/* Header */}
        <div className='h-20 w-full flex items-center justify-between gap-2'>

          <div className='p-3 max-sm:p-2 shrink-0 shadow-md shadow-blue-400/50 rounded-2xl'>
            <Calculator className='text-[#2860bb]' size={30}/>
          </div>

          <h1 className='w-full p-3 max-sm:p-1 text-4xl max-sm:text-2xl font-medium whitespace-nowrap'>
            Counter <span className='text-[#386ec4]'>Plus</span>
          </h1>

          <button
            type="button"
            onClick={reset}
            aria-label="Reset counter"
            className="p-3 max-sm:p-2 shrink-0 shadow-md shadow-blue-400/50 rounded-2xl hover:text-blue-400 hover:scale-105 active:scale-95 transition duration-200"
          >
            <RotateCw size={30} />
          </button>

        </div>

        {/* Count Card */}
        <div className='flex flex-col items-center justify-between p-10 max-sm:p-5 h-80 max-sm:h-72 w-3/5 max-sm:w-full max-sm:max-w-[420px] rounded-4xl inset-shadow-sm inset-shadow-blue-500/50'>

          <h1 className='p-5 max-sm:p-3 whitespace-nowrap rounded-4xl shadow-md shadow-blue-400/50 text-blue-300 text-2xl max-sm:text-base font-medium uppercase text-shadow-sm text-shadow-blue-300'>
            current count
          </h1>

          <h1 className='text-9xl max-sm:text-7xl font-bold text-shadow-md text-shadow-white'>
            {num}
          </h1>

        </div>

        {/* Counter Buttons */}
        <div className='flex flex-row gap-40 max-sm:gap-4 max-sm:w-full max-sm:max-w-[420px] max-sm:justify-center'>

          <button
            className='text-3xl max-sm:text-xl font-light h-30 max-sm:h-28 w-40 max-sm:w-1/2 flex items-center justify-center flex-col rounded-4xl shadow-md shadow-green-400'
            onClick={increase}
          >
            <Plus className='shadow-green-400 shadow-md rounded-full text-green-400' size={40}/>
            <span className='text-green-300'>increase</span>
          </button>

          <button
            className='text-3xl max-sm:text-xl font-light h-30 max-sm:h-28 w-40 max-sm:w-1/2 flex items-center justify-center flex-col rounded-4xl shadow-md shadow-red-400'
            onClick={decrease}
          >
            <Minus className='shadow-red-400 shadow-md rounded-full text-red-400' size={40}/>
            <span className='text-red-300'>decrease</span>
          </button>

        </div>

      </div>
    </div>
  )
}

export default App
