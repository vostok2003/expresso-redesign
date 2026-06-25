import FocusJourney from './FocusJourney'

// Right column — the SVG transformation composition
const HeroVisual = () => (
  <div style={{
    width: '100%',
    height: '100%',
    minHeight: '480px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px 0',
  }}>
    <FocusJourney />
  </div>
)

export default HeroVisual
