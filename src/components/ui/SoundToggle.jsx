// ========================================
// WeatherPulse — Sound Toggle & Ambient Sound Player
// ========================================

import { useEffect, useRef } from 'react';
import { Howl } from 'howler';
import { useSettings } from '../../context/SettingsContext';

// Lazy-import sound files
import rainSound from '../../assets/sounds/rain.mp3';
import sunnySound from '../../assets/sounds/sunny.mp3';
import thunderSound from '../../assets/sounds/thunder.mp3';
import snowSound from '../../assets/sounds/snow.mp3';
import cloudySound from '../../assets/sounds/cloudy.mp3';
import drizzleSound from '../../assets/sounds/drizzle.mp3';
import fogSound from '../../assets/sounds/fog.mp3';

const SOUND_MAP = {
  clear: sunnySound,
  clouds: cloudySound,
  rain: rainSound,
  drizzle: drizzleSound,
  thunderstorm: thunderSound,
  snow: snowSound,
  mist: fogSound,
  fog: fogSound,
  haze: fogSound,
  smoke: fogSound,
};

/**
 * Plays ambient weather sounds based on condition.
 * Renders nothing — purely a sound controller.
 */
export default function SoundPlayer({ condition }) {
  const { soundEnabled } = useSettings();
  const soundRef = useRef(null);

  useEffect(() => {
    // Clean up previous sound
    if (soundRef.current) {
      soundRef.current.fade(soundRef.current.volume(), 0, 500);
      const oldSound = soundRef.current;
      setTimeout(() => oldSound.stop(), 500);
      soundRef.current = null;
    }

    if (!soundEnabled || !condition) return;

    const soundFile = SOUND_MAP[condition] || SOUND_MAP.clear;
    const sound = new Howl({
      src: [soundFile],
      loop: true,
      volume: 0,
    });

    sound.play();
    sound.fade(0, 0.2, 1000); // Fade in
    soundRef.current = sound;

    return () => {
      if (soundRef.current) {
        soundRef.current.fade(soundRef.current.volume(), 0, 300);
        const ref = soundRef.current;
        setTimeout(() => ref.stop(), 300);
        soundRef.current = null;
      }
    };
  }, [condition, soundEnabled]);

  return null;
}
