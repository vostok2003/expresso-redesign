const GlassCard = ({ children, className = '', style = {} }) => (
  <div
    className={`glass-card rounded-3xl ${className}`}
    style={style}
  >
    {children}
  </div>
)

export default GlassCard
