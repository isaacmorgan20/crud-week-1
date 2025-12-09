import React from 'react'

const ToDoItems = (props) => {
  return (
    <section className=''>
      <p>{props.forEach.name}</p>
      <p>{props.forEach.email}</p>
    </section>
  )
}

export default ToDoItems