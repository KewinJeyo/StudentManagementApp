import { useState } from "react";

import "../styles/add.css";

function Add(){

const [formData, setFormData] = useState({

    name:"",
    rollNo:"",
    department:"",
    year:""

 });


// Handle Input
function handleChange(e) {

 setFormData({

   ...formData,

   [e.target.name]: e.target.value

 });

}


// Submit Form
async function handleSubmit(e){

 e.preventDefault();

 const response = await fetch(
   "http://localhost:5000/addstudent",
   {

     method: "POST",

     headers: {

       "Content-Type": "application/json"

     },

     body: JSON.stringify(formData)

   }
 );

 const data = await response.json();

 alert(data.message);

 console.log(data);


}


return(

<>
<section className="inp">
<h1>Add Students</h1>
<form onSubmit={handleSubmit}>

      <input
        type="text"
        name="name"
        placeholder="Student Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="number"
        name="rollNo"
        min={1}
        placeholder="Roll Number"
        value={formData.rollNo}
        onChange={handleChange}
      />

      <input
        type="text"
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
      />

      <input
        type="number"
        name="year"
        placeholder="Year"
        min="2020"
        max="2030"
        value={formData.year}
        onChange={handleChange}
      />

      <button type="submit">
        Add Student
      </button>

</form>

</section>
</>

);

}

export default Add;