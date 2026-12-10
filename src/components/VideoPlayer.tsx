import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  poster: string;
  title: string;
  description: string;
}

export default function VideoPlayer({
  src,
  poster,
  title,
  description,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => setFailed(true));
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    return () => {
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
    };
  }, []);

  return (
    <figure>
      <div className="rz-video-frame group rounded-2xl ring-1 ring-espresso/10">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          preload="none"
          muted
          playsInline
          onError={() => setFailed(true)}
          aria-label={title}
        />

        {failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-espresso text-center">
            <Play size={28} className="text-sage" aria-hidden />
            <p className="px-6 text-[13px] leading-relaxed text-ivory/60">
              The {title.toLowerCase()} video will appear here once the video
              file is added.
            </p>
          </div>
        )}

        {/* Poster overlay with big play button */}
        {!playing && !failed && (
          <button
            type="button"
            onClick={togglePlay}
            className="absolute inset-0 flex flex-col items-center justify-center bg-espresso/45 transition-colors duration-300 hover:bg-espresso/55"
            aria-label={`Play video: ${title}`}
          >
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-sage text-espresso transition-transform duration-300 ease-soft hover:scale-105 md:h-[72px] md:w-[72px]">
              <span className="rz-pulse-ring absolute inset-0 rounded-full border border-sage" aria-hidden />
              <Play size={24} className="ml-1" fill="currentColor" aria-hidden />
            </span>
            <span className="mt-4 font-heading text-[12px] font-bold uppercase tracking-[0.2em] text-ivory">
              Watch video
            </span>
          </button>
        )}

        {/* Persistent controls */}
        <div
          className={`absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-3 transition-opacity duration-300 ${
            playing ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={togglePlay}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-espresso transition-colors hover:bg-white"
            aria-label={playing ? 'Pause video' : 'Play video'}
          >
            {playing ? (
              <Pause size={16} fill="currentColor" aria-hidden />
            ) : (
              <Play size={16} className="ml-0.5" fill="currentColor" aria-hidden />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-espresso transition-colors hover:bg-white"
            aria-label={muted ? 'Unmute video' : 'Mute video'}
          >
            {muted ? (
              <VolumeX size={16} aria-hidden />
            ) : (
              <Volume2 size={16} aria-hidden />
            )}
          </button>
        </div>
      </div>

      <figcaption className="mt-6">
        <h3 className="text-[clamp(1.25rem,2.4vw,1.625rem)] font-bold">
          {title}
        </h3>
        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-taupe">
          {description}
        </p>
      </figcaption>
    </figure>
  );
}
