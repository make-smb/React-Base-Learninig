import { useState, useRef } from "react"
import Button from "./Button/Button"

function StateVsRef(){
    const input = useRef()
    const [show, setShow] = useState(false)

    function handleKeyDown(event){
    if(event.key === 'Enter'){
        setShow(true)
    }
    }

    return(
        <div>
            <br />
            <h3>Input Value: {show && input.current.value}</h3>
            <input 
            ref={input}
            type="text" 
            className="control" 
            onKeyDown={handleKeyDown} />
        </div>
    )
}

export default function FeedbackSection(){
    const [form, setForm] = useState({
        name: '',
        hasError: false,
        reason: 'error'
    })

    // const [name, setName] = useState('')
    // const [reason, setReason] = useState('error')
    // const [hasError, setHasError] = useState(true)

    function HandleNameChange(event){
        // setName(event.target.value)
        // setHasError(event.target.value.trim().length === 0)

        setForm((prev) => ({
            ...prev,
            name: event.target.value,
            hasError: event.target.value.trim().length === 0,
        }))
    }

    // function toggleError(){
    //     // setHasError((prev) => !prev)
    // }
    return (
        <section>
            <h3>Feedback</h3>

            {/* <Button onClick={toggleError}>Toggle Error</Button> */}

            <form>
                <label htmlFor="name">Your Name</label>
                <input 
                type="text" 
                id="name" 
                className="control" 
                value={form.name} 
                style={{border: form.hasError ? '1px solid red' : null }}
                onChange={HandleNameChange}
                />

                <label htmlFor="reason">Contact Reason</label>
                <select 
                id="reason" 
                className="control" 
                value={form.reason} 
                onChange={(event) => 
                    setForm((prev) => ({ ...prev, reason: event.target.value }))
                }
                >
                    <option value="error">Error</option>
                    <option value="help">Need Help</option>
                    <option value="suggest">Suggestion</option>
                </select>

                {/* <pre>
                    {JSON.stringify(form, null, 2)}
                </pre> */}

                <Button disabled={form.hasError} isActive={!form.hasError}>Send</Button>

                <br />
                <br />
                <hr />
                <StateVsRef />
            </form>
        </section>
    )
}