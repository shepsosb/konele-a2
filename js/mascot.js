// Kõnele A2 — "Pääsu" the Estonian Barn Swallow Mascot (SVG)

window.KoneleMascot = {
  render(mood = 'happy', size = 64) {
    const wingsUp = mood === 'cheer' || mood === 'proud';
    const eyesHappy = mood === 'cheer' || mood === 'proud';
    const eyesOops = mood === 'oops';
    const sparkles = mood === 'cheer' || mood === 'proud';

    const leftWing = wingsUp
      ? '<path d="M32 58 Q8 28 24 22 Q40 28 46 52 Z" fill="#1e293b"/>'
      : '<path d="M32 60 Q14 54 18 72 Q26 80 42 72 Z" fill="#1e293b"/>';

    const rightWing = wingsUp
      ? '<path d="M88 58 Q112 28 96 22 Q80 28 74 52 Z" fill="#0f172a"/>'
      : '<path d="M88 58 Q108 46 106 66 Q100 80 78 74 Z" fill="#0f172a"/>';

    let eyesSvg = `
      <circle cx="51" cy="44" r="6" fill="#ffffff"/>
      <circle cx="69" cy="44" r="6" fill="#ffffff"/>
      <circle cx="52.5" cy="44" r="3" fill="#0f172a"/>
      <circle cx="70.5" cy="44" r="3" fill="#0f172a"/>
      <circle cx="53.5" cy="42.5" r="1.2" fill="#ffffff"/>
      <circle cx="71.5" cy="42.5" r="1.2" fill="#ffffff"/>
    `;

    if (eyesHappy) {
      eyesSvg = `
        <path d="M45 45 Q51 38 57 45" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        <path d="M63 45 Q69 38 75 45" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      `;
    } else if (eyesOops) {
      eyesSvg = `
        <circle cx="51" cy="44" r="6" fill="#ffffff"/>
        <circle cx="69" cy="44" r="6" fill="#ffffff"/>
        <circle cx="51" cy="45.5" r="2.6" fill="#0f172a"/>
        <circle cx="69" cy="45.5" r="2.6" fill="#0f172a"/>
        <path d="M44 37 L55 40" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
        <path d="M76 37 L65 40" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
      `;
    }

    const sparkleSvg = sparkles
      ? `
        <path d="M16 18 L18 12 L20 18 L26 20 L20 22 L18 28 L16 22 L10 20 Z" fill="#f59e0b"/>
        <path d="M102 14 L103.5 9 L105 14 L110 15.5 L105 17 L103.5 22 L102 17 L97 15.5 Z" fill="#58cc02"/>
      `
      : '';

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 120 120" class="mascot-svg mascot-${mood}" aria-hidden="true">
        ${sparkleSvg}
        <!-- Forked swallow tail -->
        <path d="M42 74 L16 102 L40 88 L30 108 L56 84 Z" fill="#0f172a"/>
        ${leftWing}
        ${rightWing}
        <!-- Body -->
        <ellipse cx="60" cy="68" rx="30" ry="25" fill="#1e293b"/>
        <!-- White belly -->
        <ellipse cx="62" cy="76" rx="20" ry="15" fill="#ffffff"/>
        <!-- Crimson throat -->
        <path d="M46 57 Q60 70 74 57 Q69 49 60 50 Q51 49 46 57 Z" fill="#ef4444"/>
        <!-- Head -->
        <circle cx="60" cy="44" r="20" fill="#111827"/>
        <!-- Crimson forehead -->
        <path d="M50 32 Q60 27 70 32 Q66 37 60 36 Q54 37 50 32 Z" fill="#ef4444"/>
        ${eyesSvg}
        <!-- Beak -->
        <polygon points="60,48 54,54 66,54" fill="#fbbf24"/>
      </svg>
    `;
  }
};
