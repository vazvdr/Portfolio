'use client';

import { useEffect, useRef, useState } from 'react';
import { playlist } from '@/constants/playlist';

export default function useMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const shouldResumeRef = useRef(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const currentTrack = playlist[currentTrackIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();

    if (shouldResumeRef.current) {
      audio.play().catch((error) => {
        setIsPlaying(false);
        console.error('Não foi possível reproduzir a música:', error);
      }).finally(() => {
        shouldResumeRef.current = false;
      });
    }
  }, [currentTrackIndex]);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      shouldResumeRef.current = false;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
    } catch (error) {
      setIsPlaying(false);
      console.error('Não foi possível reproduzir a música:', error);
    }
  }

  function changeTrack(direction: -1 | 1) {
    const nextIndex = (currentTrackIndex + direction + playlist.length) % playlist.length;
    shouldResumeRef.current = !audioRef.current?.paused;
    setCurrentTrackIndex(nextIndex);
  }

  function handleEnded() {
    shouldResumeRef.current = true;
    setCurrentTrackIndex((index) => (index + 1) % playlist.length);
  }

  function handleVolumeChange(value: number) {
    setVolume(value);
    setIsMuted(value === 0);
    if (audioRef.current) audioRef.current.volume = value;
  }

  return {
    audioRef,
    currentTrack,
    currentTrackIndex,
    isPlaying,
    volume,
    isMuted,
    setIsMuted,
    togglePlayback,
    changeTrack,
    handleVolumeChange,
    onPlay: () => setIsPlaying(true),
    onPause: () => {
      if (!shouldResumeRef.current) setIsPlaying(false);
    },
    handleEnded,
  };
}