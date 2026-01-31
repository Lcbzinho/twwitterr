import React, { useState, useEffect } from 'react';
import { commentService, postService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CommentSection = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    try {
      const response = await postService.getPost(postId);
      setComments(response.data.comments || []);
    } catch (error) {
      console.error('Erro ao carregar comentários:', error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setLoading(true);
    try {
      const response = await commentService.addComment(postId, newComment);
      setComments([...comments, response.data]);
      setNewComment('');
    } catch (error) {
      console.error('Erro ao adicionar comentário:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await commentService.deleteComment(commentId);
      setComments(comments.filter(c => c.id !== commentId));
    } catch (error) {
      console.error('Erro ao deletar comentário:', error);
    }
  };

  return (
    <div className="mt-4 pl-16 border-t border-gray-200 pt-4 space-y-4">
      {/* Add Comment */}
      <form onSubmit={handleAddComment} className="flex gap-3">
        {user?.profile_image ? (
          <img
            src={user.profile_image}
            alt="Avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-sm">
            {user?.first_name?.[0]}
          </div>
        )}

        <div className="flex-1">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Responder..."
            className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:border-blue-400"
          />
          <button
            type="submit"
            disabled={!newComment.trim() || loading}
            className="mt-2 bg-blue-400 text-white px-4 py-1 rounded-full text-sm hover:bg-blue-500 disabled:opacity-50"
          >
            Responder
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-3">
        {comments.map(comment => (
          <div key={comment.id} className="flex gap-3 py-2">
            {comment.author.profile_image ? (
              <img
                src={comment.author.profile_image}
                alt="Avatar"
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-xs">
                {comment.author.first_name?.[0]}
              </div>
            )}

            <div className="flex-1 bg-gray-100 rounded-2xl px-3 py-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm">
                  {comment.author.first_name}
                </span>
                <span className="text-gray-500 text-xs">
                  @{comment.author.username}
                </span>
              </div>
              <p className="text-sm mt-1">{comment.content}</p>

              {user?.id === comment.author.id && (
                <button
                  onClick={() => handleDeleteComment(comment.id)}
                  className="text-red-500 text-xs mt-1 hover:underline"
                >
                  Deletar
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
