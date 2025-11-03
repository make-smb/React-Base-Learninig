import Button from './Button/Button'
import { differences } from '../data'
import { useState } from "react"

export default function DifferencesSection(){
  let [contentType, setContentType] = useState(null)

  function HandleClick(type){
      setContentType(type)
      // content = type
  }

  // let tabContent = null

  // if(contentType){
  //   tabContent = <p>{differences[contentType]}</p>
  // } else tabContent = <p>Click the buttton</p>
    return(
        <section>
          <h3>Чем мы отличаемся от других</h3>
          <Button 
          isActive={contentType === 'way'} 
          onClick={()=> HandleClick('way')}>Podxod
          </Button>
          
          <Button 
          isActive={contentType === 'easy'} 
          onClick={()=> HandleClick('easy')}>Koncentrasiya
          </Button>

          <Button 
          isActive={contentType === 'program'} 
          onClick={()=> HandleClick('program')}>Dostupnost
          </Button>

          {/* {contentType ? <p>{ differences[contentType] }</p> : <p>Click the buttton</p>} */}

          {/* {!contentType ? <p>Click the buttton</p> : null}
          {contentType ? <p>{differences[contentType]}</p> : null} */}

          {!contentType && <p>Click the buttton</p>}
          {contentType && <p>{differences[contentType]}</p>}

          {/* {tabContent} */}
        </section>
    )
}