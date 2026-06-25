const GradientText = ({ children, className = '' }) => (
  <span
    className={`gradient-text ${className}`}
    style={{
      background: 'linear-gradient(135deg, #7a28ff 0%, #a855f7 50%, #c084fc 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    }}
  >
    {children}
  </span>
)

export default GradientText
