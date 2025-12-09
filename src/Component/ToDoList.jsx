import React from 'react'
import ToDoItems from './ToDoItems'

const ToDoList = (props) => {
  return (
     
    <div className='bg-yellow-300 rounded text-lg p-5 w-100 h-80'>
    <p className='text-center font-bold text-xl'>List of Names and Emails</p>
    {props.user.map((eachUser) => {
        return <ToDoItems forEach={eachUser}/>
    })}
    
    
    </div>

  )
}

export default ToDoList