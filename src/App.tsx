import { useState } from 'react'
import './App.css'

function App() {
  const Titre = "To Do List";
  let tab = ["Abeille", "Baleine", "Corbeau"];

  return (
    <>
      <header>
        <h1>{Titre}</h1>
        <button>+</button>
      </header>
      <main>
        <ul>
          {
            tab.map((element) => (
              <li key={element}> Animal : {element}</li>
            ))
          }
          
        </ul>
        
      </main>
      
      
    </>
  )
}

export default App
