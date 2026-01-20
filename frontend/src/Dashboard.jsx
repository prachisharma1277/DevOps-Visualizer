import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/Sidebar';
import SceneArea from './components/SceneArea';
import './App.css'; // Keep your styles here or move to index.css

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI || 'http://localhost:5000';

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  // --- STATE ---
  const [libraryTools, setLibraryTools] = useState([]); 
  const [isLoading, setIsLoading] = useState(true);
  const [sceneItems, setSceneItems] = useState([]); 
  const [connections, setConnections] = useState([]); 
  const [searchTerm, setSearchTerm] = useState('');
  const [draggedItem, setDraggedItem] = useState(null);
  
  // Selection
  const [selectedId, setSelectedId] = useState(null); 
  const [selectionType, setSelectionType] = useState(null); 

  // Modes
  const [mode, setMode] = useState('SELECT');
  const [connectionStartId, setConnectionStartId] = useState(null);
  const [activeWireType, setActiveWireType] = useState('white');

  // --- API FETCH ---
  useEffect(() => {
    const fetchTools = async () => {
      try {
        const response = await fetch(`${BACKEND_URI}/api/tools`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        const formattedTools = data.map(tool => ({
          id: tool._id || tool.id,
          name: tool.name,
          file: tool.modelUrl 
        }));
        setLibraryTools(formattedTools);
      } catch (error) {
        console.error("Failed to fetch tools:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTools();
  }, []);

  // --- HANDLERS ---
  const handleDragStart = (tool) => setDraggedItem(tool);

  const handleDrop = (e) => {
    e.preventDefault();
    if (draggedItem) {
      const newItem = {
        uniqueId: Date.now(),
        ...draggedItem,
        position: [0, 0.5, 0]
      };
      setSceneItems((prev) => [...prev, newItem]);
      setDraggedItem(null);
    }
  };

  const handleTransformEnd = (e) => {
    if (e.target.object && selectedId && selectionType === 'ITEM') {
       const { x, y, z } = e.target.object.position;
       setSceneItems(items => items.map(item => item.uniqueId === selectedId ? { ...item, position: [x, y, z] } : item));
    }
  };

  const handleItemClick = (id, e) => {
    e.stopPropagation();
    if (mode === 'SELECT') {
      setSelectedId(id);
      setSelectionType('ITEM');
    } else if (mode === 'CONNECT') {
      if (!connectionStartId) {
        setConnectionStartId(id);
      } else {
        if (id !== connectionStartId) {
             setConnections(prev => [
               ...prev, 
               { id: Date.now(), from: connectionStartId, to: id, type: activeWireType }
             ]);
        }
        setConnectionStartId(null);
      }
    }
  };

  const handleWireClick = (id, e) => {
    e.stopPropagation();
    if (mode === 'SELECT') {
      setSelectedId(id);
      setSelectionType('WIRE');
    }
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    if (selectionType === 'ITEM') {
      setSceneItems(prev => prev.filter(i => i.uniqueId !== selectedId));
      setConnections(prev => prev.filter(c => c.from !== selectedId && c.to !== selectedId));
    } else if (selectionType === 'WIRE') {
      setConnections(prev => prev.filter(c => c.id !== selectedId));
    }
    setSelectedId(null);
    setSelectionType(null);
  };

  const getPos = (id) => sceneItems.find(i => i.uniqueId === id)?.position || [0,0,0];

  // --- RENDER ---
  return (
    <div className="app-container">
      {/* 1. SIDEBAR COMPONENT */}
      <Sidebar 
        isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen}
        mode={mode} setMode={setMode}
        setConnectionStartId={setConnectionStartId}
        selectedId={selectedId} deleteSelected={deleteSelected} selectionType={selectionType}
        activeWireType={activeWireType} setActiveWireType={setActiveWireType}
        searchTerm={searchTerm} setSearchTerm={setSearchTerm}
        isLoading={isLoading} libraryTools={libraryTools}
        handleDragStart={handleDragStart}
      />

      {/* 2. MAIN CONTENT AREA */}
      <div className="main-content" onDrop={handleDrop} onDragOver={(e) => e.preventDefault()}>
        {!isSidebarOpen && (
          <button className="floating-toggle" onClick={() => setIsSidebarOpen(true)}>
            <Menu size={24} />
          </button>
        )}

        {/* 3. 3D SCENE COMPONENT */}
        <SceneArea 
          sceneItems={sceneItems}
          connections={connections}
          selectedId={selectedId}
          selectionType={selectionType}
          mode={mode}
          connectionStartId={connectionStartId}
          handleItemClick={handleItemClick}
          handleWireClick={handleWireClick}
          handleTransformEnd={handleTransformEnd}
          setSelectedId={setSelectedId}
          setSelectionType={setSelectionType}
          getPos={getPos}
        />
      </div>
    </div>
  );
}