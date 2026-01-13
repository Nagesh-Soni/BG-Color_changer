import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState()

  const colors = [
    "white", "black", "red", "green", "blue",
    "yellow", "purple", "orange", "pink",
    "gray", "cyan", "lime"  , "olive","beige", "ivory", "lavender", "mintcream",
  "aliceblue", "coral", "salmon", "khaki",
  "navy", "teal", "maroon", "indigo"
  ]

  return (
    <div
      className="w-full h-screen transition-colors duration-300"
      style={{ backgroundColor: color }}
    >
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 flex flex-wrap flex-col justify-center  gap-2 bg-indigo-400 p-3 rounded-4xl shadow-lg">
              <h5 className='text-center  text-black font-bold'>Background Color</h5>

        <div>{colors.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            
            style={{ backgroundColor: c }}
  className={`
    px-4 py-2
    ${c === "black" ? "text-white" : " text-black"   }
    border border-black/20
    m-1
    transition-all duration-300
    hover:scale-110
    hover:shadow-2xl
    rounded-4xl shadow-lg
  `}
            
          >
            {c}
          </button>     ))}
      
          </div>
   
      </div>
    </div>
  )
}

export default App
