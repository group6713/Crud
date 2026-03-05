import React, { useEffect, useState } from 'react'
import Navbar from '@/Components/Navbar'
import axios from 'axios'

const Product = () => {

    const [data,setData] = useState([])

    useEffect(()=>{
        axios.get("https://69972d897d17864365768d70.mockapi.io/product")
         .then((r)=> setData(r.data))
    },[])

    const deletePrd = (id)=>{
        axios.delete(`https://69972d897d17864365768d70.mockapi.io/product/${id}`)
            .then(()=>{
                setData(data.filter((x)=> x.id !== id))
            })
    }

  return (
    <div>
        <Navbar />
        
        <div className='mt-20 flex flex-wrap justify-center gap-4'>
            {data.map((x)=>{
                return(
                    <div key={x.id} className='size-[200px] bg-amber-500 flex flex-col items-center justify-center'>
                        <p>{x.title}</p>
                        <p>{x.price}</p>
                        <p className='font-extrabold text-[20px]'>{x.id}</p>
                        <button onClick={()=> deletePrd(x.id)} className='p-[6px] rounded-[8px] bg-black text-white'>Delete ❌</button>
                    </div>
                )
            })}
        </div>

    </div>
  )
}

export default Product