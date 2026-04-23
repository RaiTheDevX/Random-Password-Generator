import React, { useCallback } from "react";
import { useState, useEffect } from "react";

function PasswordGenerator() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(5);
  const [num, setNum] = useState(false);
  const [char, setChar] = useState(false);

  const generatePassword = useCallback(() => {
    let str = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

    if (num) {
      str += '0123456789';
    }

    if (char) {
      str += '[]!@#$%^&*(){}|/;:~`';
    }

    let pass = '';

    for (let i=0; i<length; i++) {
      pass += str[Math.floor(Math.random()*str.length)];
    }

    setPassword(pass);
  },[length, num, char])

  useEffect(() => {
    generatePassword();
  },[generatePassword])

  return (
    <>
    <h1>Random Password Generator</h1>

    <div className="center">
      <h2>Password: {password}</h2>
      <input type="range" min={5} max={25} value={length} onChange={(e) => setLength(Number(e.target.value))}/>
      <label>Length: {length}</label>

      <input type="checkbox" defaultChecked={num} onClick={() => (setNum(!num))}/>
      <label>Include Number</label>

      <input type="checkbox" defaultChecked={char} onClick={() => (setChar(!char))}/>
      <label>Include Character</label>
    </div>
    </>
  )
}

export default PasswordGenerator;