import React, { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const NormalizedModel = ({ url }) => {
  const { scene } = useGLTF(url);
  
  const { clonedScene, scale } = useMemo(() => {
    const clone = scene.clone();
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    const scaleFactor = maxDim > 0 ? 1 / maxDim : 1;
    return { clonedScene: clone, scale: scaleFactor };
  }, [scene]);
  
  return <primitive object={clonedScene} scale={scale} />;
};

export default NormalizedModel;