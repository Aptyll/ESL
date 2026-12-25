import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Records the student so that they can hear themselves. The recording lives in memory only: it is
 * never saved or sent, and it is dropped when the activity closes.
 */
export type RecorderState = 'idle' | 'asking' | 'recording' | 'recorded' | 'unavailable';
const MAX_MS = 30_000;

export function useRecorder(maxMs = MAX_MS) {
  const [state, setState] = useState<RecorderState>('idle');
  const [url, setUrl] = useState<string | null>(null);
  /** The live microphone, for showing how loud the student is. Null when not recording. */
  const [live, setLive] = useState<MediaStream | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const alive = useRef(true);
  const timer = useRef<number>(undefined);

  const stop = useCallback(() => {
    clearTimeout(timer.current);
    if (recorder.current?.state === 'recording') recorder.current.stop();
  }, []);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      stop();
    };
  }, [stop]);
  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url]);

  const start = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return setState('unavailable');
    // Starting over: drop the recording that is still going.
    clearTimeout(timer.current);
    const old = recorder.current;
    if (old?.state === 'recording') {
      old.onstop = () => old.stream.getTracks().forEach((t) => t.stop());
      old.stop();
    }
    setLive(null);
    setState('asking');
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      if (alive.current) setState('unavailable');
      return;
    }
    const release = () => stream.getTracks().forEach((t) => t.stop());
    if (!alive.current) return release();
    const chunks: Blob[] = [];
    const r = new MediaRecorder(stream);
    r.ondataavailable = (e) => chunks.push(e.data);
    r.onstop = () => {
      release();
      if (!alive.current) return;
      setLive(null);
      setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })));
      setState('recorded');
    };
    recorder.current = r;
    r.start();
    setLive(stream);
    setState('recording');
    timer.current = window.setTimeout(stop, maxMs);
  }, [maxMs, stop]);

  const play = useCallback(() => {
    if (url) void new Audio(url).play().catch(() => {});
  }, [url]);

  return { state, live, start, stop, play };
}
