import { useState } from 'react'
import Form from './Form'
import Values from 'values.js'
import { ToastContainer, toast } from 'react-toastify'
import ColorList from './ColorList'



function App() {
  const [colors, setColors] = useState(new Values("#0f9799").all(10));
  const addColor = (color) => {
    try {
      const newColors= new Values(color).all(10)
      setColors(newColors)
    } catch (error) {
      toast.error(error.message)
    }
  }
 

  return (
    <>
      <Form addColor={addColor}/>
      <ColorList colors={colors}/>
      <ToastContainer position='top-center'/>
    </>
  )
}

export default App
