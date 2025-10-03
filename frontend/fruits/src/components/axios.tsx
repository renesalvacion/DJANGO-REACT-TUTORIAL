import React, { useState } from 'react'
import axios from 'axios'


export default function axioss() {

    const [formData, setFormData] = useState({
        name:"",
        family:"",
        category:"",
        scientific:""

    })

    const [image, setImage] = useState<File | null> (null)

    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }

    const handleFileChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        if(e.target.files && e.target.files.length > 0){
            setImage(e.target.files[0])
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const data = new FormData()
        data.append("name", formData.name)
        data.append("family", formData.family)
        data.append("category", formData.category)
        data.append("scientific", formData.scientific)

        if(image){
            data.append("image", image)
        }

        try {
            
            const response = await axios.post("http://127.0.0.1:8000/fruits/", data, {
                headers:{
                    "Content-Type":"multipart/form-data"
                }
            })
            setMessage("Successfully Added")
            setLoading(true)

            
        } catch (error) {
            console.debug(error)
            setMessage("Theres an error")
        }
    }
  return (
    <div>
        {message}
        <form onSubmit={handleSubmit}>
            <input type="file" onChange={handleFileChange}/>
            <input type="text" name='name' onChange={handleChange} placeholder='name'/>
            <input type="text" name='family' onChange={handleChange} placeholder='family'/>
            <input type="text" name='category' onChange={handleChange} placeholder='category'/>
            <input type="text" name='scientific' onChange={handleChange} placeholder='scientific'/>

            <button type='submit' disabled={loading}>{loading? 'submitingg...' : 'submit'}</button>
        </form>
    </div>
  )
}
