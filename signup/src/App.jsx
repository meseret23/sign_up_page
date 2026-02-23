import React from 'react'
import { useState } from 'react'

function UserInput() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm_password, setConfirm] = useState('');

  function handleSubmit() {

    if (name === "" || email === "" || password === "" || confirm_password === "") {
      alert("Fill all inputs");
      return;
    }

    if (password !== confirm_password) {
      alert("Confirm password is not matching with password");
      return;
    }

    // Save user data to localStorage
    const user = {
      name: name,
      email: email,
      password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("User registered successfully!");

    // Clear inputs after signup
    setName('');
    setEmail('');
    setPassword('');
    setConfirm('');
  }

  return (
    <div className='signup-container'>
      <h2>Sign Up</h2>
      <input
        placeholder='Enter your name'
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder='Enter your Email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder='Enter your password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        type="password"
        placeholder='Enter your confirm password'
        value={confirm_password}
        onChange={(e) => setConfirm(e.target.value)}
      />

      <button onClick={handleSubmit}>Sign Up</button>
    </div>
  );
}

function App() {
  return (
    <>
      <UserInput />
    </>
  );
}

export default App;