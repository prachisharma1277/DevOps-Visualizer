import React, { useMemo } from 'react';
import * as THREE from 'three';

const Wire = ({ startPos, endPos, type = 'white', onClick, isSelected }) => {
  // 1. Curve Calculation
  const curve = useMemo(() => {
    const midX = (startPos[0] + endPos[0]) / 2;
    const dist = Math.sqrt(Math.pow(endPos[0] - startPos[0], 2) + Math.pow(endPos[2] - startPos[2], 2));
    const midY = ((startPos[1] + endPos[1]) / 2) - (dist * 0.15);
    const midZ = (startPos[2] + endPos[2]) / 2;

    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(...startPos),
      new THREE.Vector3(midX, midY, midZ),
      new THREE.Vector3(...endPos)
    ], false, 'catmullrom', 0.5);
  }, [startPos, endPos]);

  // 2. Texture Generation
  const texture = useMemo(() => {
    if (type !== 'dashed') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = '#222222'; 
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 32, 64);
    
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(20, 1);
    return tex;
  }, [type]);

  // 3. Material Props
  const matProps = useMemo(() => {
    const base = { roughness: 0.3, metalness: 0.1 };
    if (isSelected) return { color: '#ff00ff', emissive: '#ff00ff', emissiveIntensity: 0.5 };
    if (type === 'red') return { ...base, color: '#cc0000' };
    if (type === 'dashed') return { ...base, map: texture, color: '#ffffff' };
    return { ...base, color: '#eeeeee' };
  }, [type, texture, isSelected]);

  return (
    <group onClick={onClick}>
      <mesh>
        <tubeGeometry args={[curve, 20, 0.04, 8, false]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      <mesh position={startPos}><cylinderGeometry args={[0.06, 0.06, 0.2, 8]} /><meshStandardMaterial color="#222" /></mesh>
      <mesh position={endPos}><cylinderGeometry args={[0.06, 0.06, 0.2, 8]} /><meshStandardMaterial color="#222" /></mesh>
    </group>
  );
};

export default Wire;