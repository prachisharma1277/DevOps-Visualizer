import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, TransformControls, Environment, Center } from '@react-three/drei';
import * as THREE from 'three';
import NormalizedModel from './NormalizedModel';
import Wire from './Wire';

const SceneArea = ({
  sceneItems, connections,
  selectedId, selectionType,
  mode, connectionStartId,
  handleItemClick, handleWireClick, handleTransformEnd, setSelectedId, setSelectionType,
  getPos
}) => {
  return (
    <div className="canvas-wrapper">
      <Canvas camera={{ position: [5, 5, 5], fov: 50 }} dpr={[1, 2]} onPointerMissed={() => { setSelectedId(null); setSelectionType(null); }}>
        <color attach="background" args={['#050505']} />
        <ambientLight intensity={1.5} />
        <Environment preset="city" />
        <Grid infiniteGrid cellSize={1} sectionSize={5} sectionColor="#00ffff" cellColor="#333" />
        
        <OrbitControls 
          makeDefault
          mouseButtons={{
            LEFT: THREE.MOUSE.PAN,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.ROTATE
          }}
          touches={{
              ONE: THREE.TOUCH.PAN,
              TWO: THREE.TOUCH.DOLLY_ROTATE
          }}
        />

        <Suspense fallback={null}>
          {/* RENDER ICONS */}
          {sceneItems.map((item) => (
              <group key={item.uniqueId} position={item.position} onClick={(e) => handleItemClick(item.uniqueId, e)}>
                <Center top>
                    {connectionStartId === item.uniqueId && (
                      <mesh position={[0, 0.6, 0]}><torusGeometry args={[0.5, 0.05, 16, 32]} /><meshBasicMaterial color="#00ffff" /></mesh>
                    )}
                    <NormalizedModel url={item.file} />
                </Center>
              </group>
          ))}

          {/* TRANSFORM CONTROLS */}
          {selectedId && selectionType === 'ITEM' && (() => {
            const selectedItem = sceneItems.find(i => i.uniqueId === selectedId);
            if (!selectedItem) return null;
            return (
              <TransformControls position={selectedItem.position} onMouseUp={handleTransformEnd} size={0.7}>
                <mesh visible={false}><boxGeometry /></mesh>
              </TransformControls>
            );
          })()}

          {/* RENDER WIRES */}
          {connections.map((conn) => (
            <Wire 
              key={conn.id} 
              startPos={getPos(conn.from)} 
              endPos={getPos(conn.to)} 
              type={conn.type}
              isSelected={selectedId === conn.id && selectionType === 'WIRE'}
              onClick={(e) => handleWireClick(conn.id, e)}
            />
          ))}
        </Suspense>
      </Canvas>

      <div className="overlay-text">
          <h3>{mode === 'CONNECT' ? 'Wire Mode' : 'Select Mode'}</h3>
          <p style={{fontSize:'0.8rem', color:'#aaa'}}>
            {selectedId ? `Selected: ${selectionType}` : "Left Click to Pan. Right Click to Rotate."}
          </p>
      </div>
    </div>
  );
};

export default SceneArea;