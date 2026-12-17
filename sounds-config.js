window.SOUNDSCAPER_CONFIG = {

    sounds: [
        { id: 'rain',      name: 'Hujan',         file: 'sounds/rain.mp3',      icon: 'fa-cloud-rain', color: '#3b82f6', volume: 0.5 },
        { id: 'thunder',   name: 'Petir',         file: 'sounds/thunder.mp3',   icon: 'fa-bolt',       color: '#eab308', volume: 0.0 },
        { id: 'jazzcafe',  name: 'Kafe Jazz',     file: 'sounds/jazzcafe.mp3',  icon: 'fa-mug-hot',    color: '#f97316', volume: 0.3 },
        { id: 'fireplace', name: 'Perapian',      file: 'sounds/fireplace.mp3', icon: 'fa-fire',       color: '#ef4444', volume: 0.0 },
        { id: 'softpiano', name: 'Piano ',        file: 'sounds/softpiano.mp3', icon: 'fa-wind',       color: '#06b6d4', volume: 0.2 },
        { id: 'lofi',      name: 'Lo-Fi',         file: 'sounds/lofi.mp3',      icon: 'fa-music',      color: '#a855f7', volume: 0.4 }
    ],

    presets: [
        { id: 'rainy-cafe',     name: 'Rainy Cafe',     desc: 'Hujan + Kafe + Perapian',  icon: 'fa-cloud-showers-heavy', color: '#60a5fa',
          mix: { rain: 0.6, jazzcafe: 0.5, fireplace: 0.2 } },

        { id: 'deep-focus',     name: 'Deep Focus',     desc: 'Lo-Fi + Hujan',      icon: 'fa-brain',               color: '#c084fc',
          mix: { lofi: 0.6, rain: 0.2 } },

        { id: 'cozy-fireplace', name: 'Cozy Fireplace', desc: 'Perapian + Hujan Lembut',  icon: 'fa-fire',                color: '#fb923c',
          mix: { fireplace: 0.7, rain: 0.3 } },

        { id: 'night-forest',   name: 'Night Forest',   desc: 'Hujan + Petir Ringan',       icon: 'fa-tree',                color: '#34d399',
          mix: { thunder: 0.3, rain: 0.2 } }
    ]
};
