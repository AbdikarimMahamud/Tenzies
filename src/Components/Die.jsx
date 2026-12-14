import React from 'react'

export default function Die(props){
   return(
    <div className="die">
   <button
   
   onSubmit={props.held}
   onClick={()=>props.hold(props.id)}
   className={`Die 
       ${props.isHeld ? "held":"notheld"}         
   `}
   >{props.value}</button>
    </div>
     
 
   )
}