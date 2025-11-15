import React from 'react'
import { useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { login } from '../store/AuthSlice';
import { useNavigate } from 'react-router-dom';




function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {error, status } = useSelector((state) => state.auth);
   
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
   
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(login({ email, password }));
    };


  
  return (
    <div>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>

            <input 
             placeholder='Username'
             value={email}
             onChange={(e) => setEmail(e.target.value)}
             />

            <input 
            type="password"
             placeholder="Password"
                value={password}
             onChange={(e) => setPassword(e.target.value)}
             />

         <button disabled={status === 'loading'} >
         {status === 'loading' ? 'Logging in...' : 'Login'}
         </button>

<h3 className='sign-in' onClick={()=> navigate('/signin')}>Don`t have an account? Sign In</h3>
        </form>
        {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default Login