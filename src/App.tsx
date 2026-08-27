import { useState } from 'react'
import './App.css'

function App() {
  const Titre = "To Do List";
  let [tab, setTab] = useState(["Abeille", "Baleine", "Corbeau"]);


  function addTask(){
    setTab([...tab, document.getElementsByName("nexTask")[0].value]);
  }

  function deleteTask(id:number){
    setTab(tab.filter((e, index) => index != id));
    
  }

  function updateTask(id:number){
    document.getElementsByName("texte")[id].placeholder = document.getElementsByName("texte")[id].value;
    document.getElementsByName("texte")[id].value = "";
  }

  function checkTask(id:number){
    document.getElementsByClassName("checkbox")[id].checked ? document.getElementsByName("texte")[id].disabled = true : document.getElementsByName("texte")[id].disabled = false;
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
                <input type="checkbox" className="checkbox" onChange={()=>{checkTask(index)}}/>
                <input type="text" name="texte" placeholder={element}/>
                <button onClick={()=>{updateTask(index)}}>Modifier</button>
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
