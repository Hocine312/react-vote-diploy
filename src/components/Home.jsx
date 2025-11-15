import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';


function Home({token, user}) {
    const dispatch = useDispatch();
    const [users, setUsers] = useState([])
    const  [errors, setErrors] = useState(null);
    //fetch users when componenet mounts//
    useEffect(() => {
      const fetchUsers = async () => {
        try {
          const response = await fetch('https://login-api-ivory.vercel.app/api/users', {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });
          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch users');
          }
          const data = await response.json();
          setUsers(data);
        } catch (error) {
          setErrors(error.message);
        }
      };
      if (token) fetchUsers();
    }, [token]);
  return (
    <div>
        <h1>Home {user.name}</h1>
        <button onClick={() => dispatch(logout())}>Logout</button>
        <h2>Users List</h2>
        {errors && <p style={{ color: 'red' }}>{errors}</p>}
        {!errors && users.length === 0 && <p>Loading users...</p>}
        <ul>
          {users.map((u) => (
            <li key={u.id}>
              {u.name} ({u.email}) - Age {u.age}
            </li>
          ))}
        </ul>
    </div>
  )
}

export default Home