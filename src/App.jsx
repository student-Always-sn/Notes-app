import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])

const submitHandler = (e) =>{
  e.preventDefault()
  
  const copyTask = [...task];

  copyTask.push({title, detail})

  setTask(copyTask)
  console.log(copyTask);

  console.log(task);

  setTitle('')
  setDetail('') 
}


const deleteNote = (idx)=>{
  const copyTask = [...task]
  
  copyTask.splice(idx,1)

  setTask(copyTask)
  
  }



  return (
    <div className='h-screen lg:flex bg-black text-white p-10'>
      <h1 className='text-4xl font-bold'>ADD NOTES</h1>
     
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex p-10 lg:w-1/2 items-start flex-col gap-4  '> 

        {/*Pehla input for heading*/}

         <input
         type="text" 
          placeholder='Enter Notes Heading'
          className='px-5 w-full py-2 border-2 outline-none font-medium rounded'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)          
          }}
          />

          {/* detailed vala input */}
        <textarea 
        type="text"
         placeholder='Write Details' 
         className='px-5 w-full h-32  py-2 flex items-start flex-row font-medium border-2 rounded'   
         value={detail}
         onChange={(e)=>{
         setDetail(e.target.value)
         }}
         />

         <button
          className='bg-white w-full active:scale-95 outline text-black px-5  py-2 font-medium rounded'
          >
          Add Note
          </button>
     
      </form>      
      <div className=' lg:w-1/2 lg:border-l-2 flex-wrap p-10'>
      <h1 className='text-4xl font-bold'>RECENT NOTES</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
          {task.map(function(elem ,idx) {
           return <div key={idx} className=" relative  h-52 w-40 bottom-2 bg-cover rounded-xl text-black flex flex-col justify-between py-6  px-4 bg-[url('https://imgs.search.brave.com/0URcI9QeB20KSXJcNsLG9ZSyWOYKDXMQXWO0HwVINbY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjQv/NTg0LzQ2Mi9zbWFs/bC9ibGFuay1zcGFj/ZS13aGl0ZS1zdGlj/a3ktbm90ZS1wbmcu/cG5n')]">
           <div>
             <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
            <p className='mt-4 leading-tight text-sm font-medium text-gray-500'>{elem.detail}</p>
            </div>
            <button onClick={()=>{
              deleteNote(idx)
            }} className=' absolute left-1/2-translate-x-1/2 w-[80%] bottom-4 cursor-pointer active:scale-95 bg-red-500 py-1 text-sm rounded font-bold text-white'>Delete</button>
           </div>
          })} 
        </div>
        </div>
    </div>
  )
}

export default App
