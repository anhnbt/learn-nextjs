'use client';
import Layout from '@/components/layout';
import Posts from '@/components/posts';
import { useEffect, useState } from 'react';

export default function BlogPage() {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      const res = await fetch(
        'https://jsonplaceholder.typicode.com/posts?_limit=5'
      );
      const data = await res.json();
      setPosts(data);
    }
    fetchPosts();
  }, []);

  if (!posts) return <div>Loading...</div>;

  return (
    <>
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Welcome to the Blog</h1>
        <p className="text-gray-600">Read the latest posts below.</p>
      </header>
      <main className="space-y-4">
        <ul className="space-y-2">
          {posts.map((post) => (
            <li className="border p-4" key={post.id}>
              <h2 className="text-xl font-semibold">{post.title}</h2>
              <p className="text-gray-600">{post.body}</p>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
