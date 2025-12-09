import React, { useState } from 'react'

const ToDoForms = (props) => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")

    const userName = (e) => {
     setName(e.target.value)
    }

    const userEmail = (e) => {
     setEmail(e.target.value)
    }

    const handleSubmit = (e) => {
     e.preventDefault()
     console.log(name)
     console.log(email)

     let newUser = {
        name: name,
        email: email,
     }

     props.addUser(newUser);
     setName("")
     setEmail("")
    }
  return (
    <section className=''>
      <form onSubmit={handleSubmit}>
        <label>Name: </label>
        <input type="text" value={name} onChange={userName} className='outline-1 rounded p-1 '/>
        <br /><br />
        <label>Email: </label>
        <input type="email" value={email} onChange={userEmail} className='outline-1 rounded p-1'/>
         <br /><br />
        <input type="submit"  className='bg-blue-600 px-3 p-2 rounded text-white ml-20'/><br />
      </form>
    </section>
  )
}

export default ToDoForms