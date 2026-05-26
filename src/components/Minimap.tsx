import { useEffect, useRef } from 'react';
import * as Colyseus from 'colyseus.js';

interface MinimapProps {
  room: Colyseus.Room<any>;
}

export function Minimap({ room }: MinimapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      // Clear background
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // The map size is 2000x2000, canvas size is 192x192
      const scale = canvas.width / 2000;

      // Draw resources
      ctx.fillStyle = '#eab308'; // yellow-500
      room.state.resources.forEach((resource: any) => {
        ctx.beginPath();
        ctx.arc(resource.x * scale, resource.y * scale, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw players
      room.state.players.forEach((player: any, sessionId: string) => {
        if (sessionId === room.sessionId) {
          ctx.fillStyle = '#3b82f6'; // blue-500 for self
          ctx.beginPath();
          ctx.arc(player.x * scale, player.y * scale, 4, 0, Math.PI * 2);
          ctx.fill();
          
          // Draw view frustum (approximate)
          ctx.strokeStyle = 'rgba(59, 130, 246, 0.3)';
          ctx.lineWidth = 1;
          ctx.strokeRect(
            (player.x - window.innerWidth / 2) * scale,
            (player.y - window.innerHeight / 2) * scale,
            window.innerWidth * scale,
            window.innerHeight * scale
          );
        } else {
          ctx.fillStyle = '#ef4444'; // red-500 for enemies
          ctx.beginPath();
          ctx.arc(player.x * scale, player.y * scale, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [room]);

  return (
    <canvas
      ref={canvasRef}
      width={192}
      height={192}
      className="w-full h-full"
    />
  );
}
