'use client'

import axios from 'axios'
import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const loginHandler = async () => {
    const { data } = await axios.post(
      'http://localhost:5000/api/auth/login',
      {
        email,
        password
      }
    )

    localStorage.setItem('token', data.token)

    alert('Login Success')
  }

  return (
    <div className="h-screen flex justify-center items-center bg-black">
      <div className="bg-white p-10 rounded-lg w-96">
        <h1 className="text-3xl font-bold mb-5">Login</h1>

        <input
          placeholder="Email"
          className="border p-3 w-full mb-4"
          onChange={(e) => setEmail(e.target.value)}
        />

          <input
          placeholder="Password"
          type="password"
          className="border p-3 w-full mb-4"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={loginHandler}
          className="bg-black text-white w-full py-3 rounded"
        >
          Login
        </button>
      </div>
    </div>
  )
}