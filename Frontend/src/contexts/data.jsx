import React from 'react'

const data =async () => {
    const info= await fetch('http://localhost:3000/',{
        credentials : "include"
    }).then((res)=>{
        console.log(res)
    })
  return (
    <div>{info}</div>
  )
}

export default data