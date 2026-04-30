import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Music, Heart, Mic2 } from 'lucide-react';
import './Home.css';

export default function Home() {
  return (
    <div className="home animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="badge glass">
            <Sparkles size={16} className="badge-icon" />
            <span>The Magic of Creole Music</span>
          </div>
          <h1 className="hero-title">
            Turn Your Stories Into <br />
            <span className="text-gradient">Unforgettable Songs</span>
          </h1>
          <p className="hero-subtitle">
            Create custom, studio-quality songs in vibrant Creole genres like Haitian Konpa, Zouk, and Bolero. Perfect for birthdays, anniversaries, or just because.
          </p>
          <div className="hero-actions">
            <Link to="/create" className="btn btn-primary btn-lg">
              Create Your Song Now
            </Link>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="blob blob-1 animate-pulse-slow"></div>
        <div className="blob blob-2 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title text-center">How It Works</h2>
          <div className="steps-grid">
            <div className="step-card glass">
              <div className="step-icon-wrapper">
                <Heart size={32} />
              </div>
              <h3>1. Share Your Story</h3>
              <p>Tell us who the song is for and share your favorite memories, inside jokes, and special details.</p>
            </div>
            <div className="step-card glass">
              <div className="step-icon-wrapper">
                <Music size={32} />
              </div>
              <h3>2. Choose a Genre</h3>
              <p>Select from authentic styles like Konpa, Zouk, Bolero, Troubadour, or Rasin.</p>
            </div>
            <div className="step-card glass">
              <div className="step-icon-wrapper">
                <Mic2 size={32} />
              </div>
              <h3>3. Get Your Track</h3>
              <p>Our AI weaves your story into beautiful lyrics and a professionally produced track.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Genres Showcase */}
      <section className="genres-showcase">
        <div className="container">
          <h2 className="section-title text-center">Explore Authentic Genres</h2>
          <div className="genres-grid">
            {['Haitian Konpa', 'Zouk', 'Bolero', 'Troubadour', 'Rasin'].map((genre) => (
              <div key={genre} className="genre-pill glass">
                {genre}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
