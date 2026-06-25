import MainLayout from './layouts/MainLayout'
import Hero from './components/Hero/Hero'

function App() {
  return (
    <MainLayout>
      <Hero />

      {/* Placeholder sections so the page has context */}
      <section id="how-it-works" className="min-h-screen flex items-center justify-center bg-slate-50/60">
        <p className="text-2xl font-semibold text-gray-400">How It Works — coming soon</p>
      </section>
    </MainLayout>
  )
}

export default App
