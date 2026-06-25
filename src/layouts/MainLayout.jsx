import Navbar from '../components/Navbar/Navbar'

const MainLayout = ({ children }) => (
  <div style={{ position: 'relative', minHeight: '100vh', background: '#FCFBFF', fontFamily: 'Poppins, sans-serif' }}>
    <Navbar />
    <main>{children}</main>
  </div>
)

export default MainLayout
