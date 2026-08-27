import { useState } from 'react'
import './App.css'

function App() {
  const Titre = "To Do List";
  let [tab, setTab] = useState(["Abeille", "Baleine", "Corbeau"]);

  console.log(tab);

  function addTask(){
    setTab([...tab, document.getElementsByName("nexTask")[0].value]);
  }

  function deleteTask(id:number){
    setTab(tab.filter((e, index) => index != id));
    
  }


  return (
    <>

      <header>
        <h1>{Titre}</h1>
        <label htmlFor="newTask">Tâche à ajouter: </label>
        <input type="text" name="nexTask"/>
        <button onClick={addTask}>+</button>
      </header>
      <main>
        <ul>
          {
            tab.map((element, index) => (
              <li key={index}>
                <input type="checkbox"/>
                <label htmlFor="texte">Animal: </label>
                <input type="text" name="texte" value={element} disabled/>
                <button>Modifier</button>
                <button onClick={()=>{deleteTask(index)}}>Supprimer</button>

              </li>
            ))
          }
        </ul>
        
      </main>
      
    </>
  )
}

export default App
