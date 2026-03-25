import { useState } from "react"

function LightSwitch() {
  const [isOn, setIsOn] = useState(false)

  return (
    <div style={{ backgroundColor: isOn ? "BLUE" : "RED", padding: "20px" }}>
      <p>Light is {isOn ? "ON" : "OFF"}</p>
      <button onClick={() => setIsOn(!isOn)}>Toggle</button>
    </div>
  )
}
export default LightSwitch
