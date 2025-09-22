import { useState } from "react"
import './TodolistApp.css'
export default function TodolistApp(){
    const [name,setname]=useState({namet:"",done:false})
    const [names,setnames]=useState([])
    const [count,setcount]=useState(0)
    
    function handle(e){
      e.preventDefault();
      if (!name.namet.trim()) {
               alert("The Task is empty!");
               return;
         }

      setnames([...names,name])
      setname({namet:"",done:false})
      setcount(count+1)
      
    
    }
    function handledelete(todo){
      setnames(names.filter((name)=>name!==todo));
      setcount(count-1)
      
    }
   
   

    return <div>
      <div className="footer">
      <h1>Total Task :{count} </h1>
    </div>
    <form className="formpage" onSubmit={handle}>
         <input 
         id="input1"
         className="Forminput" onChange={(e)=>setname({ namet: e.target.value, done:false})} type="text" placeholder="Enter the Task..." value={name.namet}/>
         <button className="formbutton" type="submit">Add</button>
    </form>
    <div className="todos">
    {names.map((todo) => (
      
      <div  key={todo.namet} className="todo">
        <div className="todoname"> <span >{todo.namet} </span><span onClick={() =>handledelete(todo)}><button className="delete">x</button></span></div>
        
        <hr className="line"/>
      </div>))}
    </div>
    </div>
}