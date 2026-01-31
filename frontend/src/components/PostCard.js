import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import CommentSection from './CommentSection';

const PostCard = ({ post, onPostDeleted }) => {
  const [isLiked, setIsLiked] = useState(post.is_liked);
  const [likesCount, setLikesCount] = useState(post.likes_count);
  const [showComments, setShowComments] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLike = async () => {
    try {
      if (isLiked) {
        await postService.unlikePost(post.id);
        setLikesCount(likesCount - 1);
      } else {
        await postService.likePost(post.id);
        setLikesCount(likesCount + 1);
      }
      setIsLiked(!isLiked);
    } catch (error) {
      console.error('Erro ao curtir:', error);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Tem certeza que deseja deletar esta postagem?')) return;

    try {
      await postService.deletePost(post.id);
      onPostDeleted(post.id);
    } catch (error) {
      console.error('Erro ao deletar:', error);
    }
  };

  return (
    <div className="border-b border-gray-200 p-4 hover:bg-gray-50 transition cursor-pointer">
      {/* Header */}
      <div className="flex justify-between items-start gap-2">
        <div
          className="flex-1 cursor-pointer"
          onClick={() => navigate(`/profile/${post.author.username}`)}
        >
          <div className="flex gap-3">
            {post.author.profile_image ? (
              <img
                src={post.author.profile_image}
                alt="Avatar"
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                {post.author.first_name?.[0]}
              </div>
            )}

            <div className="flex-1">
              <div>
                <span className="font-bold hover:underline">
                  {post.author.first_name} {post.author.last_name}
                </span>
                {post.author.is_verified && <span className="text-blue-400 ml-1">✓</span>}
                <span className="text-gray-500 ml-2">@{post.author.username}</span>
                <span className="text-gray-500 ml-2">·</span>
                <span className="text-gray-500 ml-2 text-sm">
                  {new Date(post.created_at).toLocaleDateString('pt-BR')}
                </span>
              </div>
              <p className="text-gray-600 text-sm mt-1">
                {post.created_at === post.updated_at ? '' : '(editado)'}
              </p>
            </div>
          </div>
        </div>

        {user?.id === post.author.id && (
          <button
            onClick={handleDelete}
            className="text-gray-500 hover:text-red-500 p-2"
          >
            ✕
          </button>
        )}
      </div>

      {/* Content */}
      <div
        className="mt-3 ml-16 cursor-pointer hover:opacity-80"
        onClick={() => navigate(`/post/${post.id}`)}
      >
        <p className="text-gray-900">{post.content}</p>
        {post.image && (
          <img
            src={post.image}
            alt="Post"
            className="mt-3 rounded-2xl max-h-96 w-full object-cover"
          />
        )}
      </div>

      {/* Stats */}
      <div className="mt-3 ml-16 text-gray-500 text-sm flex gap-4">
        <span>{post.comments_count} comentários</span>
        <span>{likesCount} curtidas</span>
      </div>

      {/* Actions */}
      <div className="mt-3 ml-16 flex justify-around text-gray-500 border-t border-gray-200 pt-3">
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex-1 py-2 flex items-center justify-center gap-2 hover:text-blue-400 hover:bg-blue-50 rounded"
        >
          💬 Comentar
        </button>
        <button
          onClick={handleLike}
          className={`flex-1 py-2 flex items-center justify-center gap-2 rounded ${
            isLiked ? 'text-red-500 hover:bg-red-50' : 'hover:text-red-500 hover:bg-red-50'
          }`}
        >
          {isLiked ? '❤️' : '🤍'} Curtir
        </button>
        <button className="flex-1 py-2 flex items-center justify-center gap-2 hover:text-blue-400 hover:bg-blue-50 rounded">
          📤 Compartilhar
        </button>
      </div>

      {/* Comments Section */}
      {showComments && <CommentSection postId={post.id} />}
    </div>
  );
};

export default PostCard;
