import Layout from '../../components/Layout';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { api } from '../../lib/api';
import Link from 'next/link';

export default function Dashboard(){
  const auth = useContext(AuthContext);
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(()=>{
    const load = async () => {
      try{
        const res = await api.get('/mytheme/v1/user-posts');
        setPosts(res.data);
      }catch(e){ console.error(e); }
    }
    load();
  },[]);

  return (
    <Layout title="Dashboard">
      <div className="wrap">
        <h2>Your Posts</h2>
        <Link href="/dashboard/new"><a className="btn-gold">New Post</a></Link>
        <section className="posts-grid">
          {posts.map(p => (
            <div key={p.ID} className="dash-post">
              <h3 dangerouslySetInnerHTML={{ __html: p.post_title }} />
              <div className="actions">
                <Link href={`/dashboard/edit/${p.ID}`}><a>Edit</a></Link>
              </div>
            </div>
          ))}
        </section>
      </div>
    </Layout>
  );
}