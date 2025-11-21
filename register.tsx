import Layout from '../components/Layout';
import { useState } from 'react';
import { api } from '../lib/api';

export default function Register(){
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const submit = async (e:any) => {
    e.preventDefault();
    try{
      const res = await api.post('/wp/v2/users', { username, email, password });
      setMsg('Registration successful. Please login.');
    }catch(e:any){ setMsg(e?.response?.data?.message || 'Registration failed'); }
  }

  return (
    <Layout title="Register">
      <div className="wrap auth-card">
        <h2>Register</h2>
        <form onSubmit={submit}>
          <label>Username<input value={username} onChange={e=>setUsername(e.target.value)} /></label>
          <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} /></label>
          <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></label>
          <button className="btn-gold">Register</button>
          {msg && <p className="info">{msg}</p>}
        </form>
      </div>
    </Layout>
  );
}