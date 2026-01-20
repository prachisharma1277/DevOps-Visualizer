import React from 'react';
import { X, MousePointer2, Cable, Trash2, Loader2 } from 'lucide-react';

const Sidebar = ({
  isOpen, setIsOpen,
  mode, setMode,
  setConnectionStartId,
  selectedId, deleteSelected, selectionType,
  activeWireType, setActiveWireType,
  searchTerm, setSearchTerm,
  isLoading, libraryTools, handleDragStart
}) => {
  
  // Filter inside sidebar or pass filtered list props - filtering here is fine for now
  const filteredTools = libraryTools.filter(tool => 
    tool.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <h2 className="logo">DEV TOOLS</h2>
        <button className="toggle-btn" onClick={() => setIsOpen(false)}><X size={20} /></button>
      </div>
      
      <div className="sidebar-content">
        {/* Mode Toggle */}
        <div className="mode-toggle">
          <button className={`mode-btn ${mode === 'SELECT' ? 'active' : ''}`} onClick={() => { setMode('SELECT'); setConnectionStartId(null); }}>
            <MousePointer2 size={16} /> Select
          </button>
          <button className={`mode-btn ${mode === 'CONNECT' ? 'active' : ''}`} onClick={() => { setMode('CONNECT'); setSelectedId(null); }}>
            <Cable size={16} /> Wire
          </button>
        </div>

        {/* Wire Controls */}
        {mode === 'CONNECT' && (
          <div className="wire-controls">
            <div className="wire-title">CABLE TYPE</div>
            <div className="wire-swatches">
              <button className={`swatch white ${activeWireType === 'white' ? 'active' : ''}`} onClick={() => setActiveWireType('white')} title="Solid White" />
              <button className={`swatch red ${activeWireType === 'red' ? 'active' : ''}`} onClick={() => setActiveWireType('red')} title="Solid Red" />
              <button className={`swatch dashed ${activeWireType === 'dashed' ? 'active' : ''}`} onClick={() => setActiveWireType('dashed')} title="Dashed Data Line" />
            </div>
          </div>
        )}

        {/* Delete Button */}
        {selectedId && mode === 'SELECT' && (
            <button className="delete-btn" onClick={deleteSelected}>
              <Trash2 size={16} /> Delete {selectionType === 'ITEM' ? 'Icon' : 'Wire'}
            </button>
        )}

        {/* Search */}
        <div className="search-container" style={{marginTop: '15px'}}>
          <input type="text" className="search-input" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        
        {/* Library Grid */}
        <div className="assets-grid">
            {isLoading ? (
              <div style={{color: '#666', padding: '20px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}>
                  <Loader2 className="animate-spin" size={20} /> Loading Library...
              </div>
            ) : (
              filteredTools.map((tool) => (
                <div key={tool.id} className="draggable-item" draggable onDragStart={() => handleDragStart(tool)}>
                  <div style={{width: 30, height: 30, background: '#333', borderRadius: 4}}></div>
                  <span className="icon-label">{tool.name}</span>
                </div>
              ))
            )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;