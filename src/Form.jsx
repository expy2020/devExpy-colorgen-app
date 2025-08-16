import { useState } from "react"

const Form = ({addColor}) => {
    const [color, setColor] = useState("#0f9799");
    const handleSubmit = (e) => {
        e.preventDefault()
        addColor(color)
    }
  return (
    <section className="container">
      <h4>color generator</h4>
      <form className="color-form" onSubmit={handleSubmit}>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <input
          type="text"
          value={color}
          placeholder="#0f9799"
          onChange={(e) => setColor(e.target.value)}
        />
        <button className="btn" type="submit" style={{background: color}}>Submit</button>
      </form>
    </section>
  );
}
export default Form