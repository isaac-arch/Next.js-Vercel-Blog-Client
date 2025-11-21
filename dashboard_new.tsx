import Layout from '../../components/Layout';
import { useState } from 'react';
import { api } from '../../lib/api';

export default function NewPost(){
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [msg, setMsg] = useState('');

  const submit = async (e:any) => {
    e.preventDefault();
    try{
      const res = await api.post('/wp/v2/posts', { title, content, status: 'publish' });
      setMsg('Post created');
      window.location.href = '/dashboard';
    }catch(e:any){ setMsg('Create failed'); }
  }

  return (
    <Layout title="New Post">
      <div className="wrap">
        <h2>New Post</h2>
        <form onSubmit={submit}>
          <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} /></label>
          <label>Content<textarea value={content} onChange={e=>setContent(e.target.value)} /></label>
          <button className="btn-gold">Create</button>
          {msg && <p>{msg}</p>}
        </form>
      </div>
    </Layout>
  );
}