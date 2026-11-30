import { useCallback, useEffect, useRef, useState } from 'react';

const TARGET_VOLUME = 0.42;
const FADE_IN_SECONDS = 2.4;

export function useAudioPlayer(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const sourceConnectedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const ensureAudioElement = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(src);
      audio.loop = true;
      audio.preload = 'auto';
      audio.crossOrigin = 'anonymous';
      audio.volume = 1;
      audioRef.current = audio;
    }
    return audioRef.current;
  }, [src]);

  const startWithFadeIn = useCallback(async () => {
    const audio = ensureAudioElement();
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

      if (AudioCtx && !audioCtxRef.current) {
        const ctx = new AudioCtx();
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
        const source = ctx.createMediaElementSource(audio);
        source.connect(gainNode);
        gainNode.connect(ctx.destination);
        audioCtxRef.current = ctx;
        gainNodeRef.current = gainNode;
        sourceConnectedRef.current = true;
      }

      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }

      if (gainNodeRef.current && audioCtxRef.current) {
        const now = audioCtxRef.current.currentTime;
        gainNodeRef.current.gain.cancelScheduledValues(now);
        gainNodeRef.current.gain.setValueAtTime(0.001, now);
        gainNodeRef.current.gain.exponentialRampToValueAtTime(
          TARGET_VOLUME,
          now + FADE_IN_SECONDS
        );
      } else {
        audio.volume = 0.05;
        let step = 0;
        const totalSteps = 30;
        const interval = window.setInterval(() => {
          step += 1;
          audio.volume = Math.min(TARGET_VOLUME, (step / totalSteps) * TARGET_VOLUME);
          if (step >= totalSteps) {
            window.clearInterval(interval);
          }
        }, (FADE_IN_SECONDS * 1000) / totalSteps);
      }

      await audio.play();
      setIsPlaying(true);
    } catch {
      // Fallback if Web Audio graph is restricted
      try {
        audio.volume = TARGET_VOLUME;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }, [ensureAudioElement]);

  const togglePlay = useCallback(async () => {
    const audio = ensureAudioElement();
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
          await audioCtxRef.current.resume();
        }
        if (gainNodeRef.current && audioCtxRef.current) {
          const now = audioCtxRef.current.currentTime;
          gainNodeRef.current.gain.cancelScheduledValues(now);
          gainNodeRef.current.gain.setValueAtTime(0.02, now);
          gainNodeRef.current.gain.linearRampToValueAtTime(TARGET_VOLUME, now + 0.6);
        }
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }, [ensureAudioElement, isPlaying]);

  useEffect(() => {
    const audio = ensureAudioElement();
    const onEnded = () => setIsPlaying(false);
    const onPause = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('play', onPlay);
    return () => {
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('play', onPlay);
      audio.pause();
      if (audioCtxRef.current && sourceConnectedRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [ensureAudioElement]);

  return { isPlaying, startWithFadeIn, togglePlay };
}
