import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(1)
  const [step, setStep] = useState(1)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      

      <h1>Vite + React</h1>
      <div className="card">
       
        <p>
        <button onClick={() => setCount(count + step)}>
          Press this to increase the count! {count}
        </button>
        </p>
        
          <p>
          <button onClick={() => setCount(count - step)}
            disabled={count- step  < 0}>
        Press this to decrease the count! {count}
        </button>
        </p>
        
        <p>
        <button onClick={() => setCount(0)}>
  Reset Count
</button>
</p>
          Edit <code>src/App.jsx</code> and save to test HMR
        
        <p aria-live="polite">Count: {count}</p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
