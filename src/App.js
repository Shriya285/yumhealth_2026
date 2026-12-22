import { useEffect } from "react"
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"
// Our theme loads after Bootstrap so it wins
import "@fontsource/playfair-display/700.css"
import "@fontsource/raleway/400.css"
import "@fontsource/raleway/600.css"
import "@fontsource/raleway/700.css"
import "bootstrap/dist/css/bootstrap.min.css"
import "./App.css"
import { NavBar } from "./components/Navbar"
import { Home } from "./components/Home"
import Login_1 from "./components/Login"
import Recipes from "./components/Recipes"
import About from "./components/About"
import Footer from "./components/Footer"
import Faqs from "./components/Faqs"
import RecipeDisplay from "./components/RecipeDisplay"
import NotFound from "./components/NotFound"
import { AuthProvider } from "./context/AuthContext"

// Client-side navigation keeps the old scroll position, so reset it on each new page.
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname])
  return null
}

function AppContent() {
  return (
    <div className="App">
      <ScrollToTop />
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipe/:id" element={<RecipeDisplay />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/About-us" element={<About />} />
          <Route path="/login" element={<Login_1 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  // startTransition is off on purpose: it delays URL updates, which drops typed characters
  return (
    <Router future={{ v7_startTransition: false, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  )
}

export default App
