import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { userService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { username } = useParams();
  const { user: currentUser, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, [username]);

  const fetchProfile = async () => {
    try {
      // Buscar usuário pelo username
      const response = await userService.listUsers();
      const user = response.data.results?.find(u => u.username === username) || 
                   response.data.find(u => u.username === username);
      if (user) {
        setProfile(user);
        setEditData({
          first_name: user.first_name,
          last_name: user.last_name,
          bio: user.bio || '',
          location: user.location || '',
          website: user.website || '',
        });
      }
    } catch (error) {
      console.error('Erro ao carregar perfil:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      await userService.follow(profile.id);
      setProfile(prev => ({
        ...prev,
        is_following: true,
        followers_count: prev.followers_count + 1,
      }));
    } catch (error) {
      console.error('Erro ao seguir usuário:', error);
    }
  };

  const handleUnfollow = async () => {
    try {
      await userService.unfollow(profile.id);
      setProfile(prev => ({
        ...prev,
        is_following: false,
        followers_count: prev.followers_count - 1,
      }));
    } catch (error) {
      console.error('Erro ao deixar de seguir:', error);
    }
  };

  if (loading) {
    return <div className="text-center p-8">Carregando...</div>;
  }

  if (!profile) {
    return <div className="text-center p-8">Perfil não encontrado</div>;
  }

  const isOwnProfile = currentUser?.username === username;

  return (
    <div className="bg-white min-h-screen max-w-2xl">
      {/* Header */}
      <div className="sticky top-0 bg-white bg-opacity-80 backdrop-blur border-b border-gray-200 p-4 z-10">
        <button
          onClick={() => navigate(-1)}
          className="text-blue-400 font-bold hover:bg-gray-100 p-2 rounded-full"
        >
          ← Voltar
        </button>
      </div>

      {/* Cover Image */}
      <div className="h-48 bg-gray-200">
        {profile.cover_image && (
          <img src={profile.cover_image} alt="Cover" className="w-full h-full object-cover" />
        )}
      </div>

      {/* Profile Info */}
      <div className="relative px-4 pb-4">
        {/* Avatar */}
        <div className="flex justify-between items-start">
          <div className="relative -mt-16 mb-4">
            {profile.profile_image ? (
              <img
                src={profile.profile_image}
                alt="Profile"
                className="w-32 h-32 rounded-full border-4 border-white object-cover"
              />
            ) : (
              <div className="w-32 h-32 rounded-full border-4 border-white bg-gray-300 flex items-center justify-center">
                <span className="text-4xl text-gray-600">{profile.first_name?.[0]}</span>
              </div>
            )}
          </div>

          {isOwnProfile ? (
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="mt-4 px-6 py-2 border border-gray-300 rounded-full font-bold hover:bg-gray-100"
            >
              {isEditing ? 'Cancelar' : 'Editar Perfil'}
            </button>
          ) : (
            <>
              {profile.is_following ? (
                <button
                  onClick={handleUnfollow}
                  className="mt-4 px-6 py-2 border border-gray-300 rounded-full font-bold hover:bg-red-50 text-red-500"
                >
                  Seguindo
                </button>
              ) : (
                <button
                  onClick={handleFollow}
                  className="mt-4 px-6 py-2 bg-blue-400 text-white rounded-full font-bold hover:bg-blue-500"
                >
                  Seguir
                </button>
              )}
            </>
          )}
        </div>

        {/* Profile Details */}
        <div>
          <h1 className="text-2xl font-bold">
            {profile.first_name} {profile.last_name}
          </h1>
          <p className="text-gray-500">@{profile.username}</p>
          {profile.is_verified && <span className="text-blue-400">✓ Verificado</span>}

          {!isEditing ? (
            <>
              {profile.bio && <p className="mt-4">{profile.bio}</p>}
              <div className="flex gap-4 mt-4 text-gray-500 text-sm">
                {profile.location && <span>📍 {profile.location}</span>}
                {profile.website && <span>🔗 {profile.website}</span>}
              </div>
            </>
          ) : (
            <div className="mt-4 space-y-4">
              {/* Edit form would go here */}
              <input
                type="text"
                placeholder="Bio"
                className="w-full border border-gray-300 rounded p-2"
              />
            </div>
          )}

          {/* Stats */}
          <div className="flex gap-8 mt-4 text-sm">
            <div>
              <span className="font-bold">{profile.following_count}</span>
              <span className="text-gray-500"> Seguindo</span>
            </div>
            <div>
              <span className="font-bold">{profile.followers_count}</span>
              <span className="text-gray-500"> Seguidores</span>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-b border-gray-200 mt-4"></div>

      {/* Posts section would go here */}
      <div className="p-8 text-center text-gray-500">
        Postagens deste usuário em breve
      </div>
    </div>
  );
};

export default ProfilePage;
