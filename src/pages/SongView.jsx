import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSongs } from '../context/SongContext';
import { Download, Share2, ArrowLeft } from 'lucide-react';

export default function SongView() {
  const { id } = useParams();
  const { getSongById } = useSongs();
  const navigate = useNavigate();
  const [song, setSong] = useState(null);

  useEffect(() => {
    const foundSong = getSongById(id);
    if (foundSong) {
      setSong(foundSong);
    } else {
      navigate('/dashboard');
    }
  }, [id, getSongById, navigate]);

  const handleDownload = () => {
    if (!song) return;
    const element = document.createElement("a");
    const file = new Blob([song.lyrics], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${song.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_lyrics.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };

  if (!song) return null;

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '8rem', paddingBottom: '4rem', maxWidth: '800px' }}>
      <Link to="/dashboard" className="btn btn-outline mb-6" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
        <ArrowLeft size={18} /> Back to Dashboard
      </Link>
      
      <div className="result-content">
        <div className="success-badge glass mb-4 text-center">
          <span role="img" aria-label="party">🎉</span> Dedicated to {song.recipient}
        </div>
        <h2 className="result-title text-center mb-2">{song.title}</h2>
        <p className="text-muted text-center mb-6" style={{ fontSize: '0.875rem' }}>
          {song.relationship} • {song.occasion} • {song.genre} • {song.voice} Voice
        </p>
        
        {song.status === 'pending' ? (
          <div className="audio-player glass mb-6" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem' }}>
            <div className="pulse-ring" style={{ position: 'relative', width: '50px', height: '50px', marginBottom: '1rem', border: '3px solid var(--primary)', opacity: 1, animation: 'none' }}>
               <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, border: '3px solid var(--primary)', borderRadius: '50%', animation: 'pulse 1.5s ease-out infinite' }}></div>
            </div>
            <h3 style={{ margin: 0, color: 'var(--text-main)' }}>Your song is in the studio!</h3>
            <p className="text-muted" style={{ marginTop: '0.5rem', textAlign: 'center' }}>
              We are generating your audio. This usually takes 2-3 minutes. <br/>
              This page will automatically update when it's ready.
            </p>
          </div>
        ) : song.audio_url ? (
          <div className="glass mb-6" style={{ padding: '1rem', borderRadius: '12px' }}>
            <audio controls style={{ width: '100%' }} src={song.audio_url} autoPlay>
              Your browser does not support the audio element.
            </audio>
          </div>
        ) : (
          <div className="audio-player glass mb-6">
            <div className="player-controls">
              <button className="play-btn">▶</button>
              <div className="waveform-mock"></div>
              <span className="time-mock">0:00 / 3:15</span>
            </div>
          </div>
        )}

        <div className="wizard-actions mb-6 justify-center" style={{ gap: '1rem', marginTop: 0 }}>
          <button className="btn btn-outline" onClick={handleShare}>
            <Share2 size={18} style={{marginRight: '0.5rem'}} /> Share Link
          </button>
          <button className="btn btn-primary" onClick={handleDownload}>
            <Download size={18} style={{marginRight: '0.5rem'}} /> Download Lyrics
          </button>
        </div>

        <div className="lyrics-container glass">
          <h3 className="mb-3">Lyrics</h3>
          <pre className="lyrics-text">{song.lyrics}</pre>
        </div>
      </div>
    </div>
  );
}
