import React, { useState } from 'react';
import { postService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await postService.createPost(content, image);
      onPostCreated(response.data);
      setContent('');
      setImage(null);
    } catch (err) {
      setError('Erro ao criar postagem');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border-b border-gray-200 p-4">
      <form onSubmit={handleSubmit}>
        <div className="flex gap-4">
          {user?.profile_image ? (
            <img
              src={user.profile_image}
              alt="Avatar"
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="text-gray-600">{user?.first_name?.[0]}</span>
            </div>
          )}

          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="O que está acontecendo?"
              className="w-full text-2xl bg-transparent border-none outline-none resize-none"
              maxLength={280}
            />

            {image && (
              <div className="mt-4 relative inline-block">
                <img
                  src={URL.createObjectURL(image)}
                  alt="Preview"
                  className="max-h-48 rounded-2xl"
                />
                <button
                  type="button"
                  onClick={() => setImage(null)}
                  className="absolute top-2 right-2 bg-black bg-opacity-50 text-white p-1 rounded-full hover:bg-opacity-75"
                >
                  ✕
                </button>
              </div>
            )}

            <div className="mt-4 flex items-center justify-between">
              <label className="cursor-pointer text-blue-400 hover:bg-blue-100 p-2 rounded-full">
                <span>📷</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              <button
                type="submit"
                disabled={!content.trim() || loading}
                className="bg-blue-400 text-white font-bold py-2 px-8 rounded-full hover:bg-blue-500 disabled:opacity-50"
              >
                {loading ? 'Postando...' : 'Postar'}
              </button>
            </div>

            {error && <p className="text-red-500 mt-2">{error}</p>}
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
