import { useState } from 'react'
import './App.css'

function App() {
  const Titre = "To Do List";
  let [tab, setTab] = useState(["Abeille", "Baleine", "Corbeau"]);

  function addTask(){
    setTab([...tab, "Vache"])
  }

  return (
    <>

      <header>
        <h1>{Titre}</h1>
        <button onClick={addTask}>+</button>
      </header>
      <main>
        <ul>
          {
            tab.map((element) => (
              <li key={element}>
                <input type="checkbox"/>
                <label htmlFor="texte">Animal: </label>
                <input type="text" name="texte" value={element} disabled/>
                <button>Modifier</button>
                <button>Supprimer</button>

              </li>
            ))
          }
        </ul>
        
      </main>
      
    </>
  )
}

export default App
