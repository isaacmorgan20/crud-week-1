import React, { useState } from 'react'
import ToDoForms from './Component/ToDoForms'
// import {v4 as uuidv4} from `uuid`
import './app.css'
import ToDoList from './Component/ToDoList';


const App = () => {
  const [user, setUser] = useState([]);

  // add new user
  const addNewUser = (newUser) => {
   setUser([...user, newUser])
  }

  return (
    <section className='flex justify-center space-x-20'>
    <ToDoForms addUser={addNewUser} />
    <ToDoList user={user}/>
    </section>
  )
}

export default App