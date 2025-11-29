import React, { useEffect, useState } from 'react';
import { MemberNode } from '../types';

export const NetworkGraph: React.FC = () => {
  const [nodes, setNodes] = useState<MemberNode[]>([]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  useEffect(() => {
    // Generate static nodes in a circular pattern around a center hub
    const newNodes: MemberNode[] = [];
    const center = { x: 400, y: 300 };
    const count = 12;
    const radius = 200;

    // Hub
    newNodes.push({ id: 'hub', x: center.x, y: center.y, size: 40, type: 'HUB' });

    // Members
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      newNodes.push({
        id: `member-${i}`,
        x: center.x + Math.cos(angle) * radius,
        y: center.y + Math.sin(angle) * radius,
        size: 15,
        type: 'MEMBER'
      });
    }
    setNodes(newNodes);
  }, []);

  const hub = nodes.find(n => n.type === 'HUB');

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 text-center mb-16 relative z-10">
        <h2 className="text-4xl font-display font-bold text-slate-900">The Community Graph</h2>
        <p className="text-slate-500 mt-4">Every member is a node. Every transaction is a connection.</p>
      </div>

      <div className="relative w-full max-w-4xl mx-auto h-[600px] flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 800 600">
          <defs>
             <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" stopColor="#0D6EFD" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#0D6EFD" stopOpacity="0" />
             </radialGradient>
          </defs>

          {/* Connections */}
          {hub && nodes.filter(n => n.type !== 'HUB').map((node, i) => (
            <g key={`link-${node.id}`}>
               <line 
                x1={hub.x} 
                y1={hub.y} 
                x2={node.x} 
                y2={node.y} 
                stroke="#E2E8F0" 
                strokeWidth="2" 
               />
               {/* Pulsing data packet */}
               <circle r="3" fill="#0D6EFD">
                  <animateMotion 
                    dur={`${3 + (i % 3)}s`} 
                    repeatCount="indefinite"
                    path={`M${node.x},${node.y} L${hub.x},${hub.y}`}
                  />
               </circle>
            </g>
          ))}

          {/* Nodes */}
          {nodes.map((node) => (
            <g 
              key={node.id} 
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ cursor: 'pointer' }}
            >
              {/* Glow for hub */}
              {node.type === 'HUB' && (
                 <circle cx={node.x} cy={node.y} r={node.size * 3} fill="url(#grad1)">
                     <animate attributeName="r" values={`${node.size * 2.5};${node.size * 3.5};${node.size * 2.5}`} dur="4s" repeatCount="indefinite" />
                 </circle>
              )}
              
              <circle
                cx={node.x}
                cy={node.y}
                r={node.size}
                fill={node.type === 'HUB' ? '#0D6EFD' : (hoveredNode === node.id ? '#10B981' : '#FFFFFF')}
                stroke={node.type === 'HUB' ? 'none' : '#0D6EFD'}
                strokeWidth={node.type === 'HUB' ? 0 : 2}
                className="transition-all duration-300"
              />

              {/* Tooltip for members */}
              {hoveredNode === node.id && node.type === 'MEMBER' && (
                <g>
                   <rect x={node.x - 60} y={node.y - 80} width="120" height="60" rx="8" fill="white" stroke="#E2E8F0" filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.1))" />
                   <text x={node.x} y={node.y - 55} textAnchor="middle" fontSize="10" fill="#64748B">Member Balance</text>
                   <text x={node.x} y={node.y - 35} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#0F172A">₦2,450.00</text>
                </g>
              )}
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
};