/** Reusable max-width container */
const Container = ({ children, className = '' }) => (
  <div className={`w-full max-w-[1400px] mx-auto px-8 lg:px-20 ${className}`}>
    {children}
  </div>
)

export default Container
