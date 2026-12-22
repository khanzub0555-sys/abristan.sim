import * as THREE from 'three';

/**
 * Building ke liye crisp SimCity-style window texture banata hai
 */
export function createBuildingTexture(baseColor, windowColor, rows = 8, cols = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Building wall base color
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle floor lines
  ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
  const rowH = canvas.height / rows;
  const colW = canvas.width / cols;

  for (let r = 0; r < rows; r++) {
    ctx.fillRect(0, r * rowH, canvas.width, 3);
    for (let c = 0; c < cols; c++) {
      // Window frame
      const padX = colW * 0.18;
      const padY = rowH * 0.22;
      const winW = colW - padX * 2;
      const winH = rowH - padY * 2;

      // Random light/dark glass variation for realism
      const shade = Math.random() > 0.25 ? windowColor : '#2c3e50';
      ctx.fillStyle = shade;
      ctx.fillRect(c * colW + padX, r * rowH + padY, winW, winH);

      // Glass reflection highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.fillRect(c * colW + padX, r * rowH + padY, winW * 0.4, winH);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Lush green terrain texture (subtle grass variation)
 */
export function createGrassTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#4e7a3b';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 3000; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(110, 155, 70, 0.25)' : 'rgba(45, 75, 30, 0.25)';
    ctx.fillRect(x, y, 3, 3);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(24, 24);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Dark asphalt road texture with crisp white lane markings
 */
export function createRoadTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  // Sidewalks
  ctx.fillStyle = '#9aa0a6';
  ctx.fillRect(0, 0, 128, 128);

  // Asphalt
  ctx.fillStyle = '#36393f';
  ctx.fillRect(14, 0, 100, 128);

  // Center dashed white line
  ctx.fillStyle = '#e8eaed';
  ctx.fillRect(62, 10, 4, 36);
  ctx.fillRect(62, 74, 4, 36);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
