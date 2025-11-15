import React, { useState }from 'react'
import { useDispatch, useSelector} from 'react-redux';
import { register } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';

function SingIn() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState('');
    const [password, setPassword] = useState('');
    const [isAdmin, setIsAdmin] = useState(false);

    const dispatch = useDispatch();
    const {error, status } = useSelector((state) => state.auth);

    const handleSubmit = (e) => {
        e.preventDefault();
       
        if (!name || !email || !age || !password) {
            alert('Please fill in all fields');
            return;
        }

        dispatch(register({ name, email, age: Number(age), password, isAdmin }));
    };

  return (
    <div>
        <h1>Sign In</h1>
        <form onSubmit={handleSubmit}>

            <input 
             placeholder='Name'
             value={name}
             onChange={(e) => setName(e.target.value)}
             />

            <input 
             placeholder='Email'
             value={email}
             onChange={(e) => setEmail(e.target.value)}
             />

            <input 
             placeholder='Age'
             type="number"
             value={age}
             onChange={(e) => setAge(e.target.value)}
             />

            <input 
            type="password"
             placeholder="Password"
                value={password}
             onChange={(e) => setPassword(e.target.value)}
             />

             <label>
                <input 
                 type="checkbox"
                 checked={isAdmin}
                 onChange={(e) => setIsAdmin(e.target.checked)}
                />

              is  Admin
             </label>

         <button type="submit" disabled={status === 'loading'} >
         {status === 'loading' ? 'Signing in...' : 'Sign In'}
         </button>
        </form>
<h3 className='sign-in' onClick={()=> navigate('/')}>Already have an account? Login</h3>
      
        {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default SingIn