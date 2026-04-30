import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSongs } from '../context/SongContext';
import { Trash2, ExternalLink } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const { songs, deleteSong } = useSongs();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="dashboard-page container animate-fade-in">
      <div className="dashboard-header">
        <h1>My Dashboard</h1>
        <p className="text-muted">Welcome back, {user.email}</p>
      </div>

      <div className="dashboard-content">
        <div className="section-title-row">
          <h2>My Songs</h2>
          <Link to="/create" className="btn btn-primary">Create New</Link>
        </div>

        {songs.length === 0 ? (
          <div className="empty-state glass">
            <p>You haven't created any songs yet.</p>
          </div>
        ) : (
          <div className="songs-grid">
            {songs.map(song => (
              <div key={song.id} className="song-card glass">
                <div className="song-card-header">
                  <h3>{song.title}</h3>
                  <span className="genre-badge">{song.genre}</span>
                </div>
                <p className="song-date">{new Date(song.created_at).toLocaleDateString()}</p>
                <div className="song-card-actions">
                  <Link to={`/song/${song.id}`} className="btn btn-outline btn-sm">
                    <ExternalLink size={14} style={{marginRight: '0.25rem'}}/> View
                  </Link>
                  <button onClick={() => deleteSong(song.id)} className="icon-btn text-danger">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
