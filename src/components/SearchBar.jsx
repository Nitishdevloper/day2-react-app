import { useState } from "react"

function SearchBar() {
  const [text, setText] = useState("")

  return (
    <div>
      <input
        type="text"
        placeholder="Type here..."
        onChange={(e) => setText(e.target.value)}
      />
      <p>Real-time: {text}</p>
      <label>Uppercase: {text.toUpperCase()}</label>
    </div>
  )
}
export default SearchBar
