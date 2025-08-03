
import './App.css'
import EnhancedComponent from './HOC/Hoc'
import { HOC } from './HOC/Hoc'
import HighOrderComponent from './HOC-2/Hoc2'
function App() {

  return (
    <>
      {/* <EnhancedComponent age={12} place={'wandoor'}/> */}
      <HighOrderComponent/>
    </>
  )
}

export default App
