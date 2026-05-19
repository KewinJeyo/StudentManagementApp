import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../styles/home.css"
import bg from "../assets/logo.jpeg"

function Home() {

    const navigate = useNavigate()

    return (
        <>
            <section className='home'>
                <div className='title'>
                    <h1>Smart Student Management <br /> System</h1>
                    <p>Track, manage, and organize students effortlessly.</p>

                    <div className='bgimg'>

                        <img src={bg} alt="" />

                    </div>

                </div>

                <div className='buttons'>
                    <div className='add'>
                        <button type='button' onClick={() => navigate('/add')}> Add Students</button>
                    </div>

                    <div className='view'>
                        <button type='button' onClick={() => navigate('/view')}> View Students</button>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Home
