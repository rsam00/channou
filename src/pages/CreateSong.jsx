import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSongs } from '../context/SongContext';
import { supabase } from '../lib/supabase';
import { ArrowRight, ArrowLeft, Wand2 } from 'lucide-react';
import './CreateSong.css';

const RELATIONSHIPS = [
  'Husband', 'Wife', 'Partner', 'Girlfriend', 'Boyfriend', 'Son', 'Daughter', 'Fiancé',
  'Father', 'Mother', 'Grandparent', 'Grandchild', 'Sibling', 'Friend', 'Teacher', 'Pet', 'Myself', 'Other'
];

const OCCASIONS = [
  'Just Because', 'Mother\'s Day', 'I Love You', 'Missing You', 'Anniversary', 'Baby Lullaby',
  'In Loving Memory', 'Milestone', 'Birthday', 'Graduation', 'Retirement', 'Wedding',
  'Father\'s Day', 'Proposal', 'Thank You', 'Valentine\'s Day', 'Apology', 'Custom'
];

const GENRES = [
  'Haitian Konpa', 'Zouk', 'Bolero', 'Troubadour',
  'Rabòday', 'Bouyon', 'Kadans',
  'Salsa', 'Mambo', 'Timba',
  'Reggae', 'Dancehall'
];
const VOICES = ['Male', 'Female', 'Surprise Me'];
const LANGUAGES = ['Creole', 'French', 'English'];

export default function CreateSong() {
  const { saveSong } = useSongs();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    relationship: '',
    name: '',
    occasion: '',
    genre: '',
    voice: '',
    story: '',
    language: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const totalSteps = 6;
  const progressPercent = Math.round((step / totalSteps) * 100);

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('generate-lyrics', {
        body: formData
      });

      if (error) throw new Error(error.message || 'Failed to generate song');
      if (!data || !data.lyrics) throw new Error('Invalid response from AI');

      const finalSong = {
        title: `A ${formData.genre} for ${formData.name} (in ${formData.language})`,
        lyrics: data.lyrics,
        recipient: formData.name,
        relationship: formData.relationship,
        occasion: formData.occasion,
        genre: formData.genre,
        voice: formData.voice,
        language: formData.language,
        story: formData.story
      };

      const newSongId = await saveSong(finalSong);
      if (newSongId) {
        // Kick off audio generation task in the background
        supabase.functions.invoke('generate-audio', {
          body: {
            song_id: newSongId,
            lyrics: data.lyrics,
            genre: formData.genre
          }
        }).catch(err => console.error("Audio task failed to start", err));

        navigate(`/song/${newSongId}`);
      }
    } catch (err) {
      console.error(err);
      alert('Error generating song. Make sure you deployed the Edge Function! Details: ' + err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="create-page">
      <div className="wizard-container glass">
        
        {/* PROGRESS HEADER */}
        {!isGenerating && (
          <div className="wizard-progress-header">
            <div className="progress-text-row">
              <span className="step-count">Step {step} of {totalSteps}</span>
              <span className="step-percent">{progressPercent}% Complete</span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
        )}

        {isGenerating ? (
          <div className="generating-state animate-fade-in">
            <Wand2 className="spin-icon" size={48} />
            <h2>Composing your masterpiece...</h2>
            <p className="text-muted">Our AI is writing the perfect {formData.genre} lyrics for {formData.name}.</p>
            <div className="pulse-ring"></div>
          </div>
        ) : (
          <div className="step-content animate-fade-in">
            
            {/* STEP 1: Relationship */}
            {step === 1 && (
              <>
                <div className="step-titles">
                  <h2>Who's this song for?</h2>
                  <p>Pick who this song is for</p>
                </div>
                <div className="pill-grid">
                  {RELATIONSHIPS.map(rel => (
                    <button 
                      key={rel}
                      className={`pill-btn ${formData.relationship === rel ? 'selected' : ''}`}
                      onClick={() => setFormData({...formData, relationship: rel})}
                    >
                      {rel}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* STEP 2: Name */}
            {step === 2 && (
              <>
                <div className="step-titles">
                  <h2>What's their name?</h2>
                  <p>Add their first name</p>
                </div>
                <div className="centered-input-container">
                  <input 
                    type="text" 
                    className="input-field text-center large-input"
                    placeholder="Enter name"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    autoFocus
                  />
                </div>
              </>
            )}

            {/* STEP 3: Occasion */}
            {step === 3 && (
              <>
                <div className="step-titles">
                  <h2>What's the Occasion?</h2>
                  <p>Pick the occasion for your song</p>
                </div>
                <div className="pill-grid">
                  {OCCASIONS.map(occ => (
                    <button 
                      key={occ}
                      className={`pill-btn ${formData.occasion === occ ? 'selected' : ''}`}
                      onClick={() => setFormData({...formData, occasion: occ})}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* STEP 4: Genre & Voice */}
            {step === 4 && (
              <>
                <div className="step-titles">
                  <h2>Choose a Genre</h2>
                  <p>Pick a genre</p>
                </div>
                <div className="pill-grid mb-8">
                  {GENRES.map(g => (
                    <button 
                      key={g}
                      className={`pill-btn ${formData.genre === g ? 'selected' : ''}`}
                      onClick={() => setFormData({...formData, genre: g})}
                    >
                      {g}
                    </button>
                  ))}
                </div>

                <div className="step-titles">
                  <p>Choose a voice</p>
                </div>
                <div className="pill-grid">
                  {VOICES.map(v => (
                    <button 
                      key={v}
                      className={`pill-btn ${formData.voice === v ? 'selected' : ''}`}
                      onClick={() => setFormData({...formData, voice: v})}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* STEP 5: Story */}
            {step === 5 && (
              <>
                <div className="step-titles">
                  <h2>What makes them special?</h2>
                  <p>Describe their character and the qualities you love most<br/><span className="text-muted" style={{fontSize: '0.85rem'}}>For best results, please include 1-2 sentences.</span></p>
                </div>
                <div className="story-container">
                  <p className="input-label" style={{textAlign: 'left', marginBottom: '0.5rem'}}>Their beautiful qualities</p>
                  <textarea 
                    className="input-field textarea-field"
                    placeholder="Are they patient, wise, funny, protective, encouraging? What makes them the incredible person they are?"
                    value={formData.story}
                    onChange={e => setFormData({...formData, story: e.target.value})}
                    minLength={20}
                    maxLength={500}
                  />
                  <div style={{ textAlign: 'right', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                    {formData.story.length}/500 (Min 20)
                  </div>
                </div>
              </>
            )}

            {/* STEP 6: Language */}
            {step === 6 && (
              <>
                <div className="step-titles">
                  <h2>Choose a Language</h2>
                  <p>Pick the language for the lyrics</p>
                </div>
                <div className="pill-grid">
                  {LANGUAGES.map(lang => (
                    <button 
                      key={lang}
                      className={`pill-btn ${formData.language === lang ? 'selected' : ''}`}
                      onClick={() => setFormData({...formData, language: lang})}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* BOTTOM NAVIGATION */}
            <div className="wizard-bottom-nav">
              {step > 1 ? (
                <button className="btn-nav outline" onClick={handleBack}>
                  <ArrowLeft size={18} /> Back
                </button>
              ) : (
                <div style={{width: '100px'}}></div> /* Spacer */
              )}

              {step < totalSteps ? (
                <button 
                  className="btn-nav primary" 
                  onClick={handleNext}
                  disabled={
                    (step === 1 && !formData.relationship) ||
                    (step === 2 && !formData.name) ||
                    (step === 3 && !formData.occasion) ||
                    (step === 4 && (!formData.genre || !formData.voice)) ||
                    (step === 5 && formData.story.length < 20)
                  }
                >
                  Next <ArrowRight size={18} />
                </button>
              ) : (
                <button 
                  className="btn-nav primary" 
                  onClick={handleGenerate}
                  disabled={!formData.language}
                >
                  Generate Song <ArrowRight size={18} />
                </button>
              )}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
