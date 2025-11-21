import { GetStaticPaths, GetStaticProps } from 'next';
import Layout from '../../components/Layout';
import { api } from '../../lib/api';

export default function Post({ post }: { post: any }){
  if(!post) return <Layout><p>Post not found</p></Layout>;
  return (
    <Layout title={post.title.rendered}>
      <article className="wrap post-single">
        <h1 dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
        <div dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
      </article>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  try{
    const res = await api.get('/wp/v2/posts?per_page=10');
    const paths = res.data.map((p: any) => ({ params: { slug: p.slug } }));
    return { paths, fallback: 'blocking' };
  }catch(e){
    return { paths: [], fallback: 'blocking' };
  }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  try{
    const slug = params?.slug;
    const res = await api.get(`/wp/v2/posts?slug=${slug}`);
    const post = res.data[0] || null;
    return { props: { post }, revalidate: 60 };
  }catch(e){
    return { props: { post: null } };
  }
}