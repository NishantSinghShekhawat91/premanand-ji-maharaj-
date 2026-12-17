import * as THREE from 'three';

// Procedural PBR CanvasTexture builders with SRGBColorSpace & max anisotropy

export function createSandstoneTexture(
  baseHex: string,
  accentHex: string,
  anisotropy: number,
  repeatX = 3,
  repeatY = 2
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle carved ashlar block courses
  const rows = 8;
  const cols = 4;
  const rowH = 512 / rows;
  const colW = 512 / cols;

  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : colW / 2;
    for (let c = -1; c <= cols; c++) {
      const shade = ((r * 7 + c * 13) % 14) - 7;
      ctx.fillStyle = `rgba(${shade > 0 ? 255 : 40}, ${shade > 0 ? 240 : 25}, ${
        shade > 0 ? 210 : 15
      }, ${Math.abs(shade) * 0.008})`;
      ctx.fillRect(c * colW + offset + 2, r * rowH + 2, colW - 4, rowH - 4);
    }
    // Horizontal mortar seam
    ctx.fillStyle = accentHex;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(0, r * rowH, 512, 2);
    ctx.globalAlpha = 1;
  }

  // Fine mineral grain
  for (let i = 0; i < 1600; i++) {
    const x = (i * 73) % 512;
    const y = (i * 139) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(60,30,15,0.07)';
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  return tex;
}

export function createCourtyardTileTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#EAE0D0';
  ctx.fillRect(0, 0, 512, 512);

  const step = 64;
  for (let y = 0; y < 512; y += step) {
    for (let x = 0; x < 512; x += step) {
      const alt = ((x / step + y / step) % 2) === 0;
      ctx.fillStyle = alt ? '#F1E8DA' : '#E2D4C0';
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
      ctx.strokeStyle = 'rgba(138, 108, 78, 0.24)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 1, y + 1, step - 2, step - 2);
    }
  }

  // Subtle polished marble sheen veins
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 18; i++) {
    const sx = (i * 97) % 512;
    const sy = (i * 61) % 512;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 38, sy + 24);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.anisotropy = anisotropy;
  return tex;
}

export function createGroundTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#627347';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 3200; i++) {
    const x = (i * 97) % 512;
    const y = (i * 53) % 512;
    ctx.fillStyle = i % 3 === 0 ? '#55663D' : i % 3 === 1 ? '#708253' : '#7C6D4E';
    ctx.globalAlpha = 0.22;
    ctx.fillRect(x, y, 4, 4);
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  tex.anisotropy = anisotropy;
  return tex;
}

export function createGirCowTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F7F1E5';
  ctx.fillRect(0, 0, 256, 256);

  // Warm Gir reddish-brown patches
  const patches = [
    [55, 65, 42, 30],
    [180, 90, 48, 36],
    [110, 175, 52, 34],
    [210, 200, 32, 26],
    [35, 195, 36, 28],
  ];
  ctx.fillStyle = '#9E4226';
  patches.forEach(([x, y, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0.4, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

export function createSignboardTexture(
  titleText: string,
  subtitleText: string,
  anisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#4A2511';
  ctx.fillRect(0, 0, 1024, 256);

  ctx.strokeStyle = '#EAB308';
  ctx.lineWidth = 10;
  ctx.strokeRect(16, 16, 992, 224);

  ctx.fillStyle = '#FEF08A';
  ctx.font = '700 68px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(titleText, 512, 102);

  ctx.fillStyle = '#FDE68A';
  ctx.font = '600 32px sans-serif';
  ctx.fillText(subtitleText, 512, 178);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
  grad.addColorStop(0, 'rgba(15, 10, 6, 0.52)');
  grad.addColorStop(0.6, 'rgba(15, 10, 6, 0.2)');
  grad.addColorStop(1, 'rgba(15, 10, 6, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural Face UV Texture for Premanand Ji Maharaj (u=0.5 faces +Z when sphere rotated -PI/2 on Y)
export function createMaharajFaceTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Base warm natural skin
  ctx.fillStyle = '#DDA077';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle shading around sides/back of head
  const sideShade = ctx.createLinearGradient(0, 0, 512, 0);
  sideShade.addColorStop(0, 'rgba(130,72,44,0.28)');
  sideShade.addColorStop(0.28, 'rgba(255,220,195,0.08)');
  sideShade.addColorStop(0.5, 'rgba(255,226,204,0.14)');
  sideShade.addColorStop(0.72, 'rgba(255,220,195,0.08)');
  sideShade.addColorStop(1, 'rgba(130,72,44,0.28)');
  ctx.fillStyle = sideShade;
  ctx.fillRect(0, 0, 512, 512);

  // Salt-and-pepper hair covering back/sides & crown
  ctx.fillStyle = '#4B5563';
  ctx.fillRect(0, 0, 512, 132);
  ctx.fillRect(0, 110, 135, 190);
  ctx.fillRect(377, 110, 135, 190);
  // Grey hair streaks
  ctx.fillStyle = '#D1D5DB';
  for (let i = 0; i < 40; i++) {
    const sx = (i * 47) % 512;
    const sy = (i * 23) % 120;
    ctx.fillRect(sx, sy, 14, 3);
  }

  // Broad golden-yellow Chandan paste across forehead & temples (matching video)
  ctx.fillStyle = '#EAB308';
  ctx.beginPath();
  ctx.roundRect(178, 128, 156, 86, 22);
  ctx.fill();
  // Cheek & temple sandalwood sweeps
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.ellipse(186, 228, 22, 34, -0.25, 0, Math.PI * 2);
  ctx.ellipse(326, 228, 22, 34, 0.25, 0, Math.PI * 2);
  ctx.fill();
  // Subtle cream chandan highlights
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.roundRect(190, 136, 52, 66, 12);
  ctx.roundRect(270, 136, 52, 66, 12);
  ctx.fill();

  // Central cream U-base & crisp vivid red Tilak mark
  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.roundRect(243, 132, 26, 82, 8);
  ctx.fill();
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.roundRect(249, 136, 14, 72, 6);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(256, 214, 8, 0, Math.PI * 2);
  ctx.fill();

  // Gentle grey-dark eyebrows
  ctx.strokeStyle = '#6B7280';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(202, 226);
  ctx.quadraticCurveTo(222, 216, 240, 226);
  ctx.moveTo(272, 226);
  ctx.quadraticCurveTo(290, 216, 308, 226);
  ctx.stroke();

  // Compassionate joyful eyes (gentle half-closed smile look)
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(221, 248, 15, 9, 0, 0, Math.PI * 2);
  ctx.ellipse(291, 248, 15, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#2B1B12';
  ctx.beginPath();
  ctx.arc(221, 248, 6.5, 0, Math.PI * 2);
  ctx.arc(291, 248, 6.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(223, 246, 2, 0, Math.PI * 2);
  ctx.arc(293, 246, 2, 0, Math.PI * 2);
  ctx.fill();

  // Upper eyelids
  ctx.strokeStyle = '#7C4B32';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(221, 248, 15, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(291, 248, 15, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();

  // Warm cheek blush
  ctx.fillStyle = 'rgba(217, 100, 82, 0.25)';
  ctx.beginPath();
  ctx.ellipse(198, 278, 18, 11, 0, 0, Math.PI * 2);
  ctx.ellipse(314, 278, 18, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Nose shadow bridge
  ctx.strokeStyle = 'rgba(130, 70, 42, 0.35)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(256, 244);
  ctx.lineTo(256, 286);
  ctx.stroke();

  // Silver-white mustache & lower beard framing mouth
  ctx.fillStyle = '#E5E7EB';
  ctx.beginPath();
  ctx.ellipse(256, 365, 112, 95, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F3F4F6';
  ctx.beginPath();
  ctx.ellipse(234, 304, 24, 9, -0.15, 0, Math.PI * 2);
  ctx.ellipse(278, 304, 24, 9, 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Gentle serene lips
  ctx.fillStyle = '#B85D53';
  ctx.beginPath();
  ctx.ellipse(256, 318, 19, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6F2A24';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(239, 317);
  ctx.quadraticCurveTo(256, 323, 273, 317);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

// Royal Blue Velvet + Carved Golden Filigree Darbar Backdrop (like Radha Keli Kunj video)
export function createDarbarBackdropTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Rich royal blue velvet base
  const grad = ctx.createRadialGradient(256, 256, 40, 256, 256, 320);
  grad.addColorStop(0, '#1D4ED8');
  grad.addColorStop(0.65, '#1E3A8A');
  grad.addColorStop(1, '#172554');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle gold lotus / peacock damask dots in blue velvet
  ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
  for (let y = 76; y < 440; y += 64) {
    for (let x = 76; x < 440; x += 64) {
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Ornate triple golden carved frame
  ctx.strokeStyle = '#B45309';
  ctx.lineWidth = 26;
  ctx.strokeRect(18, 18, 476, 476);

  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, 464, 464);

  ctx.strokeStyle = '#FEF08A';
  ctx.lineWidth = 3;
  ctx.strokeRect(38, 38, 436, 436);

  // Scalloped golden arch border along top
  ctx.fillStyle = '#EAB308';
  for (let x = 52; x <= 460; x += 34) {
    ctx.beginPath();
    ctx.arc(x, 42, 12, 0, Math.PI);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

// Yellow Floral Carpet Texture around Maharaj Ji's Asan
export function createDarbarCarpetTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FACC15';
  ctx.fillRect(0, 0, 512, 512);

  // Woven paisley/floral warm saffron pattern
  for (let y = 0; y < 512; y += 64) {
    for (let x = 0; x < 512; x += 64) {
      ctx.fillStyle = 'rgba(180, 83, 9, 0.16)';
      ctx.beginPath();
      ctx.moveTo(x + 32, y + 10);
      ctx.lineTo(x + 54, y + 32);
      ctx.lineTo(x + 32, y + 54);
      ctx.lineTo(x + 10, y + 32);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(254, 249, 195, 0.35)';
      ctx.beginPath();
      ctx.arc(x + 32, y + 32, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.anisotropy = anisotropy;
  return tex;
}

// Sunny Blue Sky Dome with Fluffy White Clouds & Warm Solar Horizon Glow
export function createSkyDomeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const skyGrad = ctx.createLinearGradient(0, 0, 0, 512);
  skyGrad.addColorStop(0.0, '#164B9C');
  skyGrad.addColorStop(0.28, '#2F74E0');
  skyGrad.addColorStop(0.5, '#7EB9FA');
  skyGrad.addColorStop(0.66, '#D6ECFF');
  skyGrad.addColorStop(0.84, '#FDECC8');
  skyGrad.addColorStop(1.0, '#F5D5A8');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 1024, 512);

  // Soft warm golden solar halo near mid-east sky
  const sunGlow = ctx.createRadialGradient(690, 210, 12, 690, 210, 180);
  sunGlow.addColorStop(0, 'rgba(255, 250, 224, 0.95)');
  sunGlow.addColorStop(0.22, 'rgba(254, 240, 138, 0.45)');
  sunGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(500, 30, 380, 360);

  // Layered realistic cumulus cloud banks near horizon-to-mid sky
  for (let c = 0; c < 22; c++) {
    const cx = (c * 137) % 1024;
    const cy = 165 + ((c * 37) % 95);
    for (let p = 0; p < 6; p++) {
      const px = cx + (p - 2.5) * 22;
      const py = cy + ((p % 2) * 9 - 4);
      const r = 22 + ((c + p) % 3) * 11;
      const cloudGrad = ctx.createRadialGradient(px, py - 5, 3, px, py, r);
      cloudGrad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
      cloudGrad.addColorStop(0.58, 'rgba(241, 245, 249, 0.56)');
      cloudGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = cloudGrad;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Realistic Paved Asphalt Road Texture with Center Dashed Line & Curb Trim
export function createAsphaltRoadTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Rich weathered dark tarmac
  ctx.fillStyle = '#383C42';
  ctx.fillRect(0, 0, 512, 512);

  // Mineral aggregate speckle for realistic asphalt look
  for (let i = 0; i < 4200; i++) {
    const x = (i * 89) % 512;
    const y = (i * 151) % 512;
    ctx.fillStyle =
      i % 3 === 0 ? 'rgba(255,255,255,0.06)' : i % 3 === 1 ? 'rgba(15,23,42,0.18)' : 'rgba(148,163,184,0.07)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle side edge lines
  ctx.fillStyle = '#E5E7EB';
  ctx.fillRect(16, 0, 6, 512);
  ctx.fillRect(490, 0, 6, 512);

  // Dashed center highway line
  ctx.fillStyle = '#FACC15';
  for (let y = 16; y < 512; y += 96) {
    ctx.fillRect(251, y, 10, 52);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 8);
  tex.anisotropy = anisotropy;
  return tex;
}

// Textured Indian Townhouse Plaster & Brick Trim
export function createHousePlasterTexture(
  wallHex: string,
  trimHex: string,
  anisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = wallHex;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle stucco variation
  for (let i = 0; i < 1200; i++) {
    const x = (i * 67) % 256;
    const y = (i * 113) % 256;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(30,20,10,0.04)';
    ctx.fillRect(x, y, 3, 3);
  }

  // Lower dado border
  ctx.fillStyle = trimHex;
  ctx.fillRect(0, 212, 256, 44);
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(0, 210, 256, 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

// Grayscale Relief Bump Map for Carved Sandstone & Brick Courses
export function createStoneBumpTexture(
  anisotropy: number,
  repeatX = 3,
  repeatY = 2
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#B8B8B8';
  ctx.fillRect(0, 0, 512, 512);

  const rows = 8;
  const cols = 4;
  const rowH = 512 / rows;
  const colW = 512 / cols;

  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : colW / 2;
    for (let c = -1; c <= cols; c++) {
      const shade = 165 + ((r * 19 + c * 31) % 55);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(c * colW + offset + 3, r * rowH + 3, colW - 6, rowH - 6);
    }
    // Deep recessed mortar joints
    ctx.fillStyle = '#383838';
    ctx.fillRect(0, r * rowH, 512, 3);
  }

  for (let i = 0; i < 2400; i++) {
    const x = (i * 73) % 512;
    const y = (i * 139) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(20,20,20,0.18)';
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  return tex;
}

// Grayscale Bump Map for Polished Marble Tiles
export function createMarbleBumpTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#DCDCDC';
  ctx.fillRect(0, 0, 512, 512);

  const step = 64;
  ctx.strokeStyle = '#555555';
  ctx.lineWidth = 3;
  for (let y = 0; y < 512; y += step) {
    for (let x = 0; x < 512; x += step) {
      ctx.strokeRect(x, y, step, step);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.anisotropy = anisotropy;
  return tex;
}

// Grayscale Aggregate Bump Map for Asphalt Streets
export function createAsphaltBumpTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4200; i++) {
    const x = (i * 53) % 256;
    const y = (i * 97) % 256;
    const v = 95 + ((i * 29) % 115);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 8);
  tex.anisotropy = anisotropy;
  return tex;
}

// Ornate Shri Radha Rani Mandir Garbhagriha Altar Darshan Artwork
export function createRadhaKrishnaDarshanTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Warm crimson & deep saffron velvet sanctum backdrop
  const bg = ctx.createRadialGradient(256, 250, 35, 256, 256, 300);
  bg.addColorStop(0, '#F59E0B');
  bg.addColorStop(0.45, '#991B1B');
  bg.addColorStop(1, '#450A0A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Sacred golden lotus aura mandala behind deities
  for (let r = 175; r >= 55; r -= 30) {
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(256, 248, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Carved golden arch pillar border
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 18;
  ctx.strokeRect(18, 18, 476, 476);
  ctx.strokeStyle = '#FEF08A';
  ctx.lineWidth = 4;
  ctx.strokeRect(32, 32, 448, 448);

  // Stylized Radiant Shri Radha Rani & Shri Krishna Altar Forms
  // Shri Radha Rani (left, golden-pink lehenga + luminous mukut)
  ctx.fillStyle = '#F43F5E';
  ctx.beginPath();
  ctx.moveTo(192, 275);
  ctx.lineTo(148, 428);
  ctx.lineTo(236, 428);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.arc(192, 248, 22, 0, Math.PI * 2);
  ctx.fill();
  // Golden Chunari & Crown
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(174, 232);
  ctx.lineTo(192, 198);
  ctx.lineTo(210, 232);
  ctx.closePath();
  ctx.fill();

  // Shri Krishna (right, pitambar yellow dhoti, blue form, peacock feather crown)
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(318, 272);
  ctx.lineTo(280, 428);
  ctx.lineTo(358, 428);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1D4ED8';
  ctx.beginPath();
  ctx.arc(318, 244, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(300, 228);
  ctx.lineTo(318, 190);
  ctx.lineTo(336, 228);
  ctx.closePath();
  ctx.fill();
  // Peacock Feather (Mor Pankh)
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.ellipse(326, 178, 10, 16, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E3A8A';
  ctx.beginPath();
  ctx.arc(326, 178, 5, 0, Math.PI * 2);
  ctx.fill();

  // Marigold garland curve connecting the divine pair
  ctx.strokeStyle = '#FB923C';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(176, 282);
  ctx.quadraticCurveTo(192, 340, 208, 282);
  ctx.moveTo(300, 278);
  ctx.quadraticCurveTo(318, 340, 336, 278);
  ctx.stroke();

  // Bottom Banner "श्री राधा वल्लभ लाल"
  ctx.fillStyle = 'rgba(69, 10, 10, 0.85)';
  ctx.fillRect(48, 434, 416, 42);
  ctx.fillStyle = '#FEF08A';
  ctx.font = '700 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('श्री राधा रानी मंदिर · वृन्दावन', 256, 456);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

