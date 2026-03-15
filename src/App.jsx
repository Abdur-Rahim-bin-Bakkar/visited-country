import { Suspense } from 'react'
import './App.css'
import Test from './Test'
import Countrys from './components/Countrys'

const dataFtechCountry = fetch("https://openapi.programming-hero.com/api/all").then(res=>res.json())

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
     <Suspense fallback={<span className="loading loading-bars loading-xl fixed top-[50%] left-[50%]"></span>}>
        <Countrys dataFtechCountry={dataFtechCountry}></Countrys>
     </Suspense>
    </>
  )
}

export default App
