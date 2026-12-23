import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

/**
 * Vidéo YouTube chargée au clic seulement : avant, la page n'affiche qu'une
 * image hébergée sur le site et ne contacte aucun serveur de Google.
 */
const YouTubeVideo = ({ id, title, poster }) => {
  const [started, setStarted] = useState(false);
  const playerRef = useRef(null);

  // Le bouton disparaît au clic : le clavier reprend dans le lecteur.
  useEffect(() => {
    if (started) playerRef.current?.focus();
  }, [started]);

  if (started) {
    return (
      <iframe
        ref={playerRef}
        className="absolute inset-0 w-full h-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setStarted(true)}
      aria-label={`Lire la vidéo : ${title}`}
      className="group absolute inset-0 w-full h-full rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-cyan-400"
    >
      <img src={poster} alt="" width="1280" height="720" loading="lazy" decoding="async" className="w-full h-full object-cover" />
      <span className="absolute bottom-3 right-3 md:bottom-4 md:right-4 inline-flex items-center gap-2 rounded-full bg-rose-600 group-hover:bg-rose-700 text-white text-sm font-bold pl-3 pr-4 py-2.5 shadow-lg transition-colors">
        <Play className="w-4 h-4 fill-current" aria-hidden="true" /> Lire
      </span>
    </button>
  );
};

export default YouTubeVideo;
