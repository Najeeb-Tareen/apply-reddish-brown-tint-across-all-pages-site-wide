export default function GlobalBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Base dark gradient with warm undertone */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at top, #1a0f0a 0%, #0a0504 100%)'
        }}
      />
      
      {/* Primary reddish-brown tint overlay - strong and visible */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          background: 'linear-gradient(to bottom, rgba(139, 69, 19, 0.7) 0%, rgba(160, 82, 45, 0.6) 20%, rgba(139, 69, 19, 0.65) 40%, rgba(160, 82, 45, 0.6) 60%, rgba(139, 69, 19, 0.65) 80%, rgba(160, 82, 45, 0.7) 100%)',
          mixBlendMode: 'screen'
        }}
      />
      
      {/* Additional warm brown layer for depth */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: 'linear-gradient(135deg, rgba(101, 67, 33, 0.6) 0%, rgba(139, 69, 19, 0.5) 25%, rgba(160, 82, 45, 0.6) 50%, rgba(139, 69, 19, 0.5) 75%, rgba(101, 67, 33, 0.6) 100%)',
          mixBlendMode: 'multiply'
        }}
      />
      
      {/* Radial warm glow overlays for enhanced depth */}
      <div 
        className="absolute inset-0 opacity-35"
        style={{
          background: 'radial-gradient(ellipse at center top, rgba(205, 133, 63, 0.8) 0%, transparent 40%), radial-gradient(ellipse at center, rgba(160, 82, 45, 0.7) 0%, transparent 50%), radial-gradient(ellipse at center bottom, rgba(139, 69, 19, 0.8) 0%, transparent 40%)',
          mixBlendMode: 'screen'
        }}
      />
      
      {/* Warm glow at edges - left and right */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(circle at 0% 50%, rgba(184, 115, 51, 0.8) 0%, transparent 35%), radial-gradient(circle at 100% 50%, rgba(205, 133, 63, 0.8) 0%, transparent 35%)'
        }}
      />
      
      {/* Subtle texture overlay for richness */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          background: 'repeating-linear-gradient(0deg, rgba(139, 69, 19, 0.1) 0px, transparent 2px, transparent 4px, rgba(160, 82, 45, 0.1) 6px)',
          mixBlendMode: 'overlay'
        }}
      />
    </div>
  );
}
