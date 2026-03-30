/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SoundManager {
  private sounds: Record<string, HTMLAudioElement> = {};
  private initialized = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.sounds = {
        collect: new Audio('https://cdn.pixabay.com/audio/2022/03/15/audio_c8c8a73456.mp3'),
        death: new Audio('https://cdn.pixabay.com/audio/2021/08/04/audio_bb8612ad1e.mp3'),
        boost: new Audio('https://cdn.pixabay.com/audio/2022/03/10/audio_c35273056b.mp3'),
      };

      // Preload
      Object.values(this.sounds).forEach(audio => {
        audio.load();
      });
      
      // Boost should loop or be handled specially if it's continuous
      this.sounds.boost.loop = true;
      this.sounds.boost.volume = 0.3;
    }
  }

  play(name: 'collect' | 'death' | 'boost') {
    const sound = this.sounds[name];
    if (!sound) return;

    if (name === 'boost') {
      if (sound.paused) {
        sound.play().catch(() => {});
      }
    } else {
      // For short sounds, reset and play
      sound.currentTime = 0;
      sound.play().catch(() => {});
    }
  }

  stop(name: 'boost') {
    const sound = this.sounds[name];
    if (sound && !sound.paused) {
      sound.pause();
      sound.currentTime = 0;
    }
  }
}

export const sounds = new SoundManager();
