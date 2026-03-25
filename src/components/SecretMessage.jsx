import { useState } from "react"

function SecretMessage() {
  const [isChecked, setIsChecked] = useState(false)

  return (
    <div>
      <label>
        <input
          type="checkbox"
          onChange={(e) => setIsChecked(e.target.checked)}
        />
        Show Secret
      </label>
      {isChecked && <p>🎉 This is the secret message!</p>}
    </div>
  )
}
export default SecretMessage
