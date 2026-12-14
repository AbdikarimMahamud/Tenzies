import React from 'react'
import Die from './Components/Die'
import { useState,useRef } from 'react'

import {nanoid} from 'nanoid'
import Confetti from 'react-confetti'
import './App.css'

function App() {
 const [isRolled, setIsRolled] = React.useState(false)
 

  const [dice,setDie]=useState(generateAllNewDice())
  
  let gameWon;
  if(dice.every(die=>die.isHeld) && dice.every(die=>die.value===die.value)){
    console.log("winning")
   
    gameWon=true
 
  }
    const buttonRef=useRef(null)
  const buttonStatus=gameWon? "New Game":"Roll"
  const buttonClass=gameWon? "new-btn" :"roll-btn"
 

  function newGame(){
return dice.map(die=>(
  {
    ...die,isHeld:!die.isHeld
    
  }
))
generateAllNewDice()

  
  }

  function generateAllNewDice(){
  
      const newDice=[]
    for (let i=0;i<10;i++){ 
       let randomNum=Math.floor(Math.random()*6)+1

       if(newDice.length<10){
        newDice.push(
          
         {value:randomNum,isHeld:false,id:nanoid()}

        )             
       }

      
  
  
    }

    

       return newDice
     
   




  }
function DiceElements(){
  return dice.map((dieObj)=>{
    return(
    <Die
     value={dieObj.value}
     key={dieObj.id}
     isHeld={dieObj.isHeld}
     id={dieObj.id}
  hold={hold}

  
     getRandomNumber={generateAllNewDice()}
     
    />)
  })
}
    function rollNewDice(){
      // setDie(generateAllNewDice())
        if (!gameWon){
      setDie(oldDie=>oldDie.map(
        oldvalue=>
          oldvalue.isHeld? oldvalue :
        {
          ...oldvalue,value:Math.floor(Math.random()*6)+1
        }
      ))
    
    }

    else{
      setDie(generateAllNewDice)
    }

 
    }

   function hold(id) {
  setDie(oldDie =>
    oldDie.map(prevdie =>
      prevdie.id === id
        ?  {...prevdie, isHeld: !prevdie.isHeld}
        : prevdie
    )
  )
}

React.useEffect(()=>{
  if (gameWon){
    buttonRef.current.focus()
  }
},[gameWon])



  return (
    <>
  
      <main>
        <div className="title">
          {gameWon && <Confetti/>}
          <h1>Tenzies</h1>
          <p>Roll untill all die are the same, click <br/> each  die to freeze it's value between rolls</p>
        </div>
        <div className="Dies">
         
         <DiceElements/>
      
        </div>
        <button
      ref={buttonRef}
        className={buttonClass}
        onClick={rollNewDice}
        >{buttonStatus}</button>
      
      </main>
    </>
  )}


export default App
