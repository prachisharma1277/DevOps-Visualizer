// src/LoginPage.jsx
import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './LoginPage.css';

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI || 'http://localhost:5000';

// --- 3D BACKGROUND COMPONENT ---
const Stars = (props) => {
  const ref = useRef();
  // Generate 5000 random points inside a sphere
  const [sphere] = useState(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }));
  
  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial transparent color="#00ffff" size={0.005} sizeAttenuation={true} depthWrite={false} />
      </Points>
    </group>
  );
};

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isLogin ? '/api/login' : '/api/signup';
    
    try {
      const res = await axios.post(`${BACKEND_URI}${endpoint}`, { email, password });
      // Save Token and User Info to LocalStorage
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userEmail', res.data.email);
      // Go to Dashboard
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="login-container">
      {/* 3D Background Layer */}
      <div className="canvas-bg">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <Stars />
        </Canvas>
      </div>

      {/* Form Layer */}
      <div className="auth-box">
        <h2 className="glitch-text">{isLogin ? 'SYSTEM LOGIN' : 'NEW USER REGISTRY'}</h2>
        
        {error && <div className="error-msg">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>OPERATOR ID (EMAIL)</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          
          <div className="input-group">
            <label>ACCESS CODE (PASSWORD)</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>

          <button type="submit" className="cyber-btn">
            {isLogin ? 'INITIALIZE SESSION' : 'REGISTER ID'}
          </button>
        </form>

        <p className="switch-mode" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Need Access? Register Here" : "Already have ID? Login"}
        </p>
      </div>
    </div>
  );
}