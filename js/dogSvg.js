// Процедурный плюшевый щенок. locked=true — силуэт для неоткрытых карточек.
// Если у собаки задан photo — возвращаем <img> с реальной игрушкой.

export function dogSVG(dog, { locked = false, size = null } = {}) {
  if (dog.photo && !locked) {
    const s = size ? `width="${size}" height="${size}"` : '';
    return `<img class="dog-photo" ${s} src="${dog.photo}" alt="${dog.name}">`;
  }

  const body = locked ? '#a49bbd' : dog.body;
  const ear = locked ? '#8f85ac' : dog.ear;
  const muzzle = locked ? '#b0a7c6' : (dog.muzzle || '#fff7ec');
  const face = '#46325b';
  const acc = locked ? '#8f85ac' : dog.accColor;

  const earsSvg = dog.ears === 'pointy'
    ? `<path d="M 38 72 L 50 18 L 82 54 Z" fill="${ear}"/>
       <path d="M 162 72 L 150 18 L 118 54 Z" fill="${ear}"/>`
    : `<ellipse cx="42" cy="64" rx="21" ry="36" fill="${ear}" transform="rotate(24 42 64)"/>
       <ellipse cx="158" cy="64" rx="21" ry="36" fill="${ear}" transform="rotate(-24 158 64)"/>`;

  const faceSvg = locked ? '' : `
    <circle cx="78" cy="90" r="6.5" fill="${face}"/>
    <circle cx="122" cy="90" r="6.5" fill="${face}"/>
    <circle cx="80.5" cy="87.5" r="2.2" fill="#fff"/>
    <circle cx="124.5" cy="87.5" r="2.2" fill="#fff"/>
    <ellipse cx="100" cy="117" rx="10" ry="7" fill="${face}"/>
    <path d="M 92 130 Q 100 138 108 130" stroke="${face}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="60" cy="112" r="7" fill="#ff9d8a" opacity="0.55"/>
    <circle cx="140" cy="112" r="7" fill="#ff9d8a" opacity="0.55"/>`;

  let accSvg = '';
  if (!locked && dog.acc === 'bandana') {
    accSvg = `<path d="M 64 152 L 136 152 L 100 188 Z" fill="${acc}"/>
              <path d="M 64 152 L 136 152" stroke="rgba(0,0,0,.15)" stroke-width="4" stroke-linecap="round"/>`;
  } else if (!locked && dog.acc === 'bow') {
    accSvg = `<path d="M 148 36 L 128 24 L 128 50 Z" fill="${acc}"/>
              <path d="M 148 36 L 168 24 L 168 50 Z" fill="${acc}"/>
              <circle cx="148" cy="37" r="6" fill="${acc}" stroke="rgba(0,0,0,.18)" stroke-width="2"/>`;
  } else if (!locked && dog.acc === 'hat') {
    accSvg = `<path d="M 100 0 L 80 44 L 120 44 Z" fill="${acc}"/>
              <circle cx="100" cy="4" r="7" fill="#fff"/>`;
  }

  const seam = locked ? '' : `<path d="M 62 58 Q 100 38 138 58" stroke="rgba(0,0,0,.10)" stroke-width="2.5" stroke-dasharray="4 6" fill="none"/>`;

  const sizeAttrs = size ? `width="${size}" height="${size}"` : '';
  return `<svg viewBox="0 0 200 200" ${sizeAttrs} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${dog.name}">
    ${earsSvg}
    <circle cx="100" cy="102" r="68" fill="${body}"/>
    ${seam}
    <ellipse cx="100" cy="126" rx="32" ry="24" fill="${muzzle}"/>
    ${faceSvg}
    ${accSvg}
  </svg>`;
}
