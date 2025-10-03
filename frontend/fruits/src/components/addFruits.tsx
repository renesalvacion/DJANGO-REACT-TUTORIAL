import React, {useState} from 'react'

import axios from 'axios'


export default function addFruits() {

    const [formData, setFormData] = useState({
        name:"",
        family:"",
        category:"",
        scientific:""
    })

    const [image, setImage] = useState<File | null>(null)
    const [message, setMessage] = useState("")
    

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if(e.target.files && e.target.files.length>0){
            setImage(e.target.files[0])
        }
    }

    const handleSubmit = async(e: React.FormEvent) => {
        const data = new FormData()

        data.append("name", formData.name),
        data.append("family", formData.family),
        data.append("category", formData.category),
        data.append("scientific", formData.scientific)

        if(image){
            data.append("image", image)
        }

        try {
            const response = await axios.post("http://127.0.0.1:8000/fruits/", data,{
                headers:{
                    "Content-Type":"multipart/form-data"
                }
            })
            console.log(response.data);
            setMessage("Successfully Submitted")
            

        } catch (error) {
            setMessage("theres an error")
        }
    }


  return (
    <div>
        <h1 className='text-fuchsia-600 font-bold text-center'>ADD FRUITS</h1>

        <form onSubmit={handleSubmit}>

            <div className="div">
                <label htmlFor="">Image Fruits:</label>
                <input type="file" onChange={handleFileChange} name='image'/>
            </div>


            <div className="div">
                <label htmlFor="">Name Fruits:</label>
                <input type="text" name='name' onChange={handleChange}/>
            </div>


            <div className="div">
                <label htmlFor="">Family</label>
                <input type="text" name='family' onChange={handleChange}/>
            </div>


            <div className="div">
                <label htmlFor="">Category</label>
                <input type="text" name='category' onChange={handleChange}/>
            </div>


             <div className="div">
                <label htmlFor="">Scientific</label>
                <input type="text" name='scientific' onChange={handleChange}/>
            </div>

            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}
