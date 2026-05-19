import React, { useEffect, useState } from 'react'
import "../styles/view.css";

function View() {

  const [students, setStudents] = useState([]);

  
  // Get Students
  const getStudents = () => {

    fetch("http://localhost:5000/students")
    .then((response) => response.json())
    .then((data) => setStudents(data));

  };


  useEffect(() => {

    getStudents();

  }, []);


  // Delete Student
  const deleteStudent = async (id) => {

    await fetch(
      `http://localhost:5000/deletestudent/${id}`,
      {
        method: "DELETE"
      }
    );

    alert("Student Deleted");

    getStudents();

  };


  return (

    <div className='viewcss'>

      <h1>Student Details</h1>
      

      <table className='table' border="1" >

        <thead>

          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Department</th>
            <th>Year</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {
            students.map((student) => (

              <tr key={student._id}>

                <td>{student.name}</td>

                <td>{student.rollNo}</td>

                <td>{student.department}</td>

                <td>{student.year}</td>

                <td>

                  <button
                    onClick={() => deleteStudent(student._id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>

  )
}

export default View