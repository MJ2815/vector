import React, { useRef, useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Menu, Undo, Redo, Settings, Grid3x3, ZoomIn, Pencil, Square, Circle as CircleIcon, Trash2, MousePointer2, Layers, Circle, Eraser, Pipette } from 'lucide-react';

type Point = { x: number; y: number };

type Shape = {
  id: string;
  type: 'path' | 'rect' | 'circle';
  points: Point[];
  color: string;
  strokeWidth: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  radius?: number;
};

export default function Canvas() {
  const navigate = useNavigate();
  const svgRef = useRef<SVGSVGElement>(null);
  
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [undoStack, setUndoStack] = useState<Shape[][]>([]);
  const [redoStack, setRedoStack] = useState<Shape[][]>([]);
  const [title, setTitle] = useState('Vector Studio');
  
  const [currentShape, setCurrentShape] = useState<Shape | null>(null);
  const [selectedShapeId, setSelectedShapeId] = useState<string | null>(null);
  
  const [brushColor, setBrushColor] = useState('#000000');
  const [recentColors, setRecentColors] = useState<string[]>(['#000000', '#7345b6', '#ba1a1a', '#22c55e', '#3b82f6']);
  const [brushSize, setBrushSize] = useState(5);
  const [activeTool, setActiveTool] = useState(0); // 0: Pencil, 1: Rect, 2: Circle, 3: Select, 4: Eraser
  
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  };

  const rgb = hexToRgb(brushColor);

  const addRecentColor = (color: string) => {
    if (recentColors.includes(color)) return;
    setRecentColors(prev => [color, ...prev.slice(0, 4)]);
  };

  const handleEyeDropper = async () => {
    // @ts-ignore - EyeDropper is a relatively new API
    if (!window.EyeDropper) {
      alert("Your browser does not support the EyeDropper API");
      return;
    }
    try {
      // @ts-ignore
      const eyeDropper = new window.EyeDropper();
      const result = await eyeDropper.open();
      const color = result.sRGBHex;
      setBrushColor(color);
      addRecentColor(color);
    } catch (e) {
      console.log('Eyedropper cancelled or failed', e);
    }
  };

  const cursorStyle = useMemo(() => {
    if (activeTool === 3) return 'default';
    if (activeTool === 4) return 'cell';
    
    const radius = brushSize / 2;
    const canvasSize = Math.max(brushSize + 2, 8);
    const center = canvasSize / 2;
    const color = brushColor.replace('#', '%23');
    
    const svg = `%3Csvg xmlns='http://www.w3.org/2000/svg' width='${canvasSize}' height='${canvasSize}' viewBox='0 0 ${canvasSize} ${canvasSize}'%3E%3Ccircle cx='${center}' cy='${center}' r='${radius}' fill='${color}' stroke='white' stroke-width='1'/%3E%3C/svg%3E`;
    
    return `url("data:image/svg+xml;charset=utf-8,${svg}") ${center} ${center}, crosshair`;
  }, [activeTool, brushColor, brushSize]);

  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState<Point>({ x: 0, y: 0 });
  const [showColorPicker, setShowColorPicker] = useState(false);
  const colorPickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (colorPickerRef.current && !colorPickerRef.current.contains(event.target as Node)) {
        // Check if the click was not on the tool button that opens it
        const nav = document.querySelector('nav');
        if (nav && !nav.contains(event.target as Node)) {
          setShowColorPicker(false);
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const saveToUndo = () => {
    setUndoStack(prev => [...prev, shapes]);
    setRedoStack([]);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    setRedoStack(prev => [...prev, shapes]);
    setShapes(previous);
    setUndoStack(prev => prev.slice(0, -1));
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setUndoStack(prev => [...prev, shapes]);
    setShapes(next);
    setRedoStack(prev => prev.slice(0, -1));
  };

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent): Point => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    
    const rect = svg.getBoundingClientRect();
    let clientX, clientY;
    
    if ('clientX' in e) {
      clientX = e.clientX;
      clientY = e.clientY;
    } else {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    }
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    const point = getCoordinates(e);
    
    if (activeTool === 3) { // Select Tool
      const target = e.target as SVGElement;
      const shapeId = target.getAttribute('data-shape-id');
      
      if (shapeId) {
        setSelectedShapeId(shapeId);
        const shape = shapes.find(s => s.id === shapeId);
        if (shape) {
          setBrushColor(shape.color);
          setBrushSize(shape.strokeWidth);
          setIsDragging(true);
          if (shape.type === 'path') {
             // For paths, we might need a more complex offset, but for now let's just use the first point
             setDragOffset({ x: point.x - shape.points[0].x, y: point.y - shape.points[0].y });
          } else {
             setDragOffset({ x: point.x - (shape.x || 0), y: point.y - (shape.y || 0) });
          }
        }
      } else {
        setSelectedShapeId(null);
      }
      return;
    }

    if (activeTool === 4) { // Eraser Tool
      const target = e.target as SVGElement;
      const shapeId = target.getAttribute('data-shape-id');
      if (shapeId) {
        saveToUndo();
        setShapes(prev => prev.filter(s => s.id !== shapeId));
      }
      return;
    }

    // Drawing Tools
    saveToUndo();
    const newId = Math.random().toString(36).substr(2, 9);
    let newShape: Shape;

    if (activeTool === 0) { // Pencil
      newShape = {
        id: newId,
        type: 'path',
        points: [point],
        color: brushColor,
        strokeWidth: brushSize
      };
    } else if (activeTool === 1) { // Rect
      newShape = {
        id: newId,
        type: 'rect',
        points: [point],
        x: point.x,
        y: point.y,
        width: 0,
        height: 0,
        color: brushColor,
        strokeWidth: brushSize
      };
    } else { // Circle
      newShape = {
        id: newId,
        type: 'circle',
        points: [point],
        x: point.x,
        y: point.y,
        radius: 0,
        color: brushColor,
        strokeWidth: brushSize
      };
    }

    setCurrentShape(newShape);
    setIsDragging(true);
  };

  const handleInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const point = getCoordinates(e);

    if (activeTool === 3 && selectedShapeId) { // Moving
      setShapes(prev => prev.map(s => {
        if (s.id === selectedShapeId) {
          if (s.type === 'path') {
            const dx = point.x - dragOffset.x - s.points[0].x;
            const dy = point.y - dragOffset.y - s.points[0].y;
            return {
              ...s,
              points: s.points.map(p => ({ x: p.x + dx, y: p.y + dy }))
            };
          } else {
            return {
              ...s,
              x: point.x - dragOffset.x,
              y: point.y - dragOffset.y
            };
          }
        }
        return s;
      }));
      return;
    }

    if (!currentShape) return;

    if (currentShape.type === 'path') {
      setCurrentShape(prev => prev ? {
        ...prev,
        points: [...prev.points, point]
      } : null);
    } else if (currentShape.type === 'rect') {
      const startPoint = currentShape.points[0];
      setCurrentShape(prev => prev ? {
        ...prev,
        x: Math.min(startPoint.x, point.x),
        y: Math.min(startPoint.y, point.y),
        width: Math.abs(point.x - startPoint.x),
        height: Math.abs(point.y - startPoint.y)
      } : null);
    } else if (currentShape.type === 'circle') {
      const startPoint = currentShape.points[0];
      const radius = Math.sqrt(
        Math.pow(point.x - startPoint.x, 2) + Math.pow(point.y - startPoint.y, 2)
      );
      setCurrentShape(prev => prev ? {
        ...prev,
        radius
      } : null);
    }
  };

  const stopInteraction = () => {
    if (currentShape) {
      setShapes(prev => [...prev, currentShape]);
      setCurrentShape(null);
    }
    setIsDragging(false);
  };

  const clearCanvas = () => {
    saveToUndo();
    setShapes([]);
  };

  const exportSVG = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = 'vector-studio-export.svg';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  useEffect(() => {
    if (selectedShapeId && !isDragging) {
      setShapes(prev => prev.map(s => {
        if (s.id === selectedShapeId) {
          return { ...s, color: brushColor, strokeWidth: brushSize };
        }
        return s;
      }));
    }
  }, [brushColor, brushSize]);

  const renderShape = (shape: Shape, isCurrent = false) => {
    const isSelected = shape.id === selectedShapeId;
    const commonProps = {
      'data-shape-id': shape.id,
      stroke: shape.color,
      strokeWidth: shape.strokeWidth,
      fill: shape.type === 'path' ? 'none' : 'transparent',
      className: `cursor-pointer transition-all ${isSelected ? 'filter drop-shadow-[0_0_8px_rgba(115,69,182,0.6)]' : ''}`,
      style: { 
        pointerEvents: activeTool === 3 || activeTool === 4 ? 'all' : (isCurrent ? 'none' : 'all'),
        stroke: isSelected ? '#3b82f6' : shape.color,
        strokeDasharray: isSelected ? '5,5' : 'none'
      }
    };

    if (shape.type === 'path') {
      const d = `M ${shape.points.map(p => `${p.x},${p.y}`).join(' L ')}`;
      return <path key={shape.id} {...commonProps} d={d} fill="none" />;
    } else if (shape.type === 'rect') {
      return (
        <rect
          key={shape.id}
          {...commonProps}
          x={shape.x}
          y={shape.y}
          width={shape.width}
          height={shape.height}
          rx={8}
        />
      );
    } else if (shape.type === 'circle') {
      return (
        <circle
          key={shape.id}
          {...commonProps}
          cx={shape.x}
          cy={shape.y}
          r={shape.radius}
        />
      );
    }
    return null;
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-surface-container-highest via-surface-container-low to-secondary/30 font-sans text-on-surface overflow-hidden">
      <header className="fixed top-0 w-full z-50 bg-white/20 backdrop-blur-xl shadow-sm flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="p-2 rounded-full hover:bg-white/30 transition-all active:scale-95">
            <Menu className="w-6 h-6 text-secondary" />
          </button>
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            className="font-black text-xl text-on-surface tracking-tight bg-transparent border-none focus:ring-0 w-48 md:w-64"
          />
        </div>
        <div className="flex items-center gap-2 md:gap-6">
          <div className="flex items-center bg-white/40 rounded-full px-2 py-1">
            <button 
              onClick={handleUndo}
              disabled={undoStack.length === 0}
              className="p-2 text-on-surface-variant hover:text-secondary transition-colors disabled:opacity-30"
              title="Undo"
            >
              <Undo className="w-5 h-5" />
            </button>
            <button 
              onClick={handleRedo}
              disabled={redoStack.length === 0}
              className="p-2 text-on-surface-variant hover:text-secondary transition-colors disabled:opacity-30"
              title="Redo"
            >
              <Redo className="w-5 h-5" />
            </button>
            <button 
              onClick={clearCanvas}
              className="p-2 text-on-surface-variant hover:text-error transition-colors"
              title="Clear Canvas"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
          <button 
            onClick={exportSVG}
            className="bg-primary-fixed text-on-secondary-container font-bold px-6 py-2 rounded-full hover:bg-white/50 transition-all active:scale-95"
          >
            Export SVG
          </button>
          <button className="p-2 text-on-surface-variant hover:text-secondary transition-colors"><Settings className="w-6 h-6" /></button>
        </div>
      </header>

      <main className="relative h-full w-full flex items-center justify-center p-4 pt-24 pb-32">
        <div className="canvas-pattern w-full h-full rounded-xl shadow-lg relative overflow-hidden border border-outline-variant/10 bg-white">
          <svg
            ref={svgRef}
            className="w-full h-full touch-none"
            style={{ cursor: cursorStyle }}
            onMouseDown={startInteraction}
            onMouseMove={handleInteraction}
            onMouseUp={stopInteraction}
            onMouseLeave={stopInteraction}
            onTouchStart={startInteraction}
            onTouchMove={handleInteraction}
            onTouchEnd={stopInteraction}
          >
            {shapes.map(s => renderShape(s))}
            {currentShape && renderShape(currentShape, true)}
          </svg>
          
          {shapes.length === 0 && !currentShape && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 select-none">
              <div className="text-center space-y-4">
                <Pencil className="w-16 h-16 mx-auto" />
                <p className="text-sm font-bold tracking-widest uppercase">Start Vector Drawing</p>
              </div>
            </div>
          )}
        </div>

        <AnimatePresence>
          {showColorPicker && (
            <motion.aside 
              ref={colorPickerRef}
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              className="absolute left-8 top-1/2 -translate-y-1/2 z-40"
            >
              <div className="bg-surface-container-lowest/90 backdrop-blur-xl p-5 rounded-[2rem] shadow-2xl border border-outline-variant/10 flex flex-col gap-6 w-56">
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-secondary/60 px-1">Color Palette</label>
                  <div className="relative group">
                    <input 
                      type="color" 
                      value={brushColor}
                      onChange={(e) => {
                        setBrushColor(e.target.value);
                        addRecentColor(e.target.value);
                      }}
                      className="w-full h-24 rounded-2xl cursor-pointer border-none bg-transparent appearance-none"
                      style={{ padding: 0 }}
                    />
                    <div 
                      className="absolute inset-0 rounded-2xl pointer-events-none ring-4 ring-inset ring-white/20"
                      style={{ backgroundColor: brushColor }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[10px] font-mono text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded-md">R: {rgb.r}</span>
                    <span className="text-[10px] font-mono text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded-md">G: {rgb.g}</span>
                    <span className="text-[10px] font-mono text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded-md">B: {rgb.b}</span>
                  </div>
                  <button 
                    onClick={handleEyeDropper}
                    className="p-3 bg-secondary text-on-secondary rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all"
                    title="Eyedropper"
                  >
                    <Pipette className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-secondary/60 px-1">Recent</label>
                  <div className="flex gap-2.5">
                    {recentColors.map((color, i) => (
                      <button
                        key={`${color}-${i}`}
                        onClick={() => setBrushColor(color)}
                        className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 active:scale-90 ${brushColor === color ? 'border-secondary' : 'border-white'}`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div className="h-px bg-outline-variant/20 mx-1"></div>

                <div className="flex flex-col items-center gap-4">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-secondary/60 w-full px-1">Size</label>
                  <div className="flex flex-col items-center gap-4 w-full px-1">
                    <button onClick={() => setBrushSize(Math.max(1, brushSize - 1))} className="hover:scale-110 active:scale-90 transition-all text-secondary">
                      <Circle className="w-2 h-2 fill-current" />
                    </button>
                    <div className="w-full relative flex items-center h-4">
                      <input 
                        type="range"
                        min="1"
                        max="50"
                        value={brushSize}
                        onChange={(e) => setBrushSize(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-surface-container-high rounded-full appearance-none cursor-pointer accent-secondary [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-secondary [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md"
                      />
                    </div>
                    <button onClick={() => setBrushSize(Math.min(50, brushSize + 1))} className="hover:scale-110 active:scale-90 transition-all text-secondary">
                      <Circle className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        <div className="absolute top-28 right-8 flex flex-col gap-3">
          <button className="p-3 bg-white/60 backdrop-blur shadow-sm rounded-full text-on-surface-variant hover:bg-white transition-colors"><Grid3x3 className="w-6 h-6" /></button>
          <button className="p-3 bg-white/60 backdrop-blur shadow-sm rounded-full text-on-surface-variant hover:bg-white transition-colors"><ZoomIn className="w-6 h-6" /></button>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 rounded-t-[3rem] bg-white/10 backdrop-blur-2xl shadow-lg flex justify-around items-center px-4 pb-8 pt-4">
        {[
          { icon: Pencil, tool: 0 },
          { icon: Square, tool: 1 },
          { icon: CircleIcon, tool: 2 },
          { icon: MousePointer2, tool: 3 },
          { icon: Eraser, tool: 4 }
        ].map(({ icon: Icon, tool }, i) => (
          <button 
            key={i}
            onClick={() => {
              if (activeTool === tool && (tool === 0 || tool === 1 || tool === 2)) {
                setShowColorPicker(!showColorPicker);
              } else {
                setActiveTool(tool);
                if (tool === 0 || tool === 1 || tool === 2) {
                  setShowColorPicker(true);
                } else {
                  setShowColorPicker(false);
                }
              }
              if (tool !== 3) setSelectedShapeId(null);
            }}
            className={`p-4 transition-all duration-300 active:scale-90 rounded-full ${activeTool === tool ? 'bg-surface-container-highest text-secondary scale-110 shadow-md' : 'text-on-surface-variant hover:bg-white/20'}`}
          >
            <Icon className={`w-6 h-6 ${activeTool === tool ? 'fill-current' : ''}`} />
          </button>
        ))}
      </nav>
    </div>
  );
}
