import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

export const SongContext = createContext();

export function useSongs() {
  return useContext(SongContext);
}

export function SongProvider({ children }) {
  const [songs, setSongs] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchSongs();

      // Listen for realtime updates from the webhook
      const subscription = supabase
        .channel('public:songs')
        .on('postgres_changes', { 
            event: 'UPDATE', 
            schema: 'public', 
            table: 'songs', 
            filter: `user_id=eq.${user.id}` 
        }, (payload) => {
          setSongs(currentSongs => currentSongs.map(s => s.id === payload.new.id ? payload.new : s));
        })
        .subscribe();

      return () => {
        supabase.removeChannel(subscription);
      };
    } else {
      setSongs([]);
    }
  }, [user]);

  const fetchSongs = async () => {
    const { data, error } = await supabase
      .from('songs')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching songs:', error);
    } else {
      setSongs(data || []);
    }
  };

  const saveSong = async (songData) => {
    if (!user) return null;

    const { data, error } = await supabase
      .from('songs')
      .insert([
        {
          user_id: user.id,
          title: songData.title,
          lyrics: songData.lyrics,
          recipient: songData.recipient,
          occasion: songData.occasion,
          genre: songData.genre,
          language: songData.language,
          relationship: songData.relationship,
          voice: songData.voice,
          status: 'pending'
        }
      ])
      .select()
      .single();

    if (error) {
      console.error('Error saving song:', error);
      return null;
    }

    setSongs([data, ...songs]);
    return data.id;
  };

  const deleteSong = async (id) => {
    const { error } = await supabase
      .from('songs')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting song:', error);
    } else {
      setSongs(songs.filter(s => s.id !== id));
    }
  };

  const getSongById = (id) => {
    return songs.find(s => s.id === id);
  };

  return (
    <SongContext.Provider value={{ songs, saveSong, deleteSong, getSongById }}>
      {children}
    </SongContext.Provider>
  );
}
