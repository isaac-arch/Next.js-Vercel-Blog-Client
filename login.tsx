import { useState, useContext } from 'react';
import Layout from '../components/Layout';
import { AuthContext } from '../context/AuthContext';

export default function Login(){
  const auth = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e:any) => {
    e.preventDefault();
    try{
      await auth?.login(username, password);
      window.location.href = '/dashboard';
    }catch(e:any){ setErr(e?.response?.data?.message || 'Login failed'); }
  }

  return (
    <Layout title="Login">
      <div className="wrap auth-card">
        <h2>Login</h2>
        <form onSubmit={submit}>
          <label>Username<input value={username} onChange={e=>setUsername(e.target.value)} /></label>
          <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></label>
          <button className="btn-gold">Login</button>
          {err && <p className="error">{err}</p>}
        </form>
      </div>
    </Layout>
  );
}