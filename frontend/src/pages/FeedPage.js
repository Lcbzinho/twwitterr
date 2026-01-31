import React, { useState, useEffect } from 'react';
import { postService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import CreatePost from '../components/CreatePost';

const FeedPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchFeed();
  }, [page]);

  const fetchFeed = async () => {
    setLoading(true);
    try {
      const response = await postService.getFeed(page);
      if (page === 1) {
        setPosts(response.data.results || response.data);
      } else {
        setPosts(prev => [...prev, ...(response.data.results || response.data)]);
      }
      setHasMore(!!response.data.next);
    } catch (error) {
      console.error('Erro ao carregar feed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handlePostDeleted = (postId) => {
    setPosts(posts.filter(post => post.id !== postId));
  };

  return (
    <div className="bg-white border-r border-gray-200 min-h-screen max-w-2xl">
      {/* Header */}
      <div className="sticky top-0 bg-white bg-opacity-80 backdrop-blur border-b border-gray-200 p-4 z-10">
        <h2 className="text-xl font-bold">Início</h2>
      </div>

      {/* Criar Post */}
      <CreatePost onPostCreated={handlePostCreated} />

      {/* Posts */}
      <div>
        {posts.length === 0 && !loading && (
          <div className="p-8 text-center text-gray-500">
            {user ? 'Siga usuários para ver suas postagens' : 'Não há postagens'}
          </div>
        )}

        {posts.map(post => (
          <PostCard 
            key={post.id} 
            post={post}
            onPostDeleted={handlePostDeleted}
          />
        ))}

        {loading && (
          <div className="p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
          </div>
        )}

        {hasMore && !loading && posts.length > 0 && (
          <button
            onClick={() => setPage(page + 1)}
            className="w-full p-4 text-center text-blue-400 hover:bg-gray-50 font-bold"
          >
            Carregar mais
          </button>
        )}
      </div>
    </div>
  );
};

export default FeedPage;
