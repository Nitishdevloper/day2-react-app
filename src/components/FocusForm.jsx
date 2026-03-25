import { useRef, useEffect } from "react"

function FocusForm() {
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current.focus()
  }, [])

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Auto-focused input" />
      <button onClick={() => inputRef.current.focus()}>Focus Again</button>
    </div>
  )
}
export default FocusForm
