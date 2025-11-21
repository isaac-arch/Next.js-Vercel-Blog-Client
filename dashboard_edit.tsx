import { useRouter } from 'next/router';
import Layout from '../../../components/Layout';
import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';

export default function EditPost(){
  const router = useRouter();
  const { id } = router.query;
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(()=>{
    if(!id) return;
    const load = async () => {
      try{
        const res = await api.get(`/wp/v2/posts/${id}`);
        setTitle(res.data.title.rendered);
        setContent(res.data.content.rendered);
      }catch(e){ }
    }
    load();
  },[id]);

  const submit = async (e:any) => {
    e.preventDefault();
    try{
      await api.post(`/wp/v2/posts/${id}`, { title, content, status: 'publish' });
      window.location.href = '/dashboard';
    }catch(e){ }
  }

  return (
    <Layout title="Edit Post">
      <div className="wrap">
        <h2>Edit Post</h2>
        <form onSubmit={submit}>
          <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} /></label>
          <label>Content<textarea value={content} onChange={e=>setContent(e.target.value)} /></label>
          <button className="btn-gold">Save</button>
        </form>
      </div>
    </Layout>
  );
}