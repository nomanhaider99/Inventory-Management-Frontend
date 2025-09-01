import Footer from "../layouts/Footer"
import Navbar from "../layouts/Navbar"
import Hero from "../ui/Hero"

const Landing = () => {
  return (
    <div className="w-full h-screen flex flex-col justify-between gap-4 tracking-tight selection:bg-zinc-950 selection:text-zinc-50 md:px-10 px-2">
      <Navbar />
      <Hero />
      <Footer />
    </div>
  )
}

export default Landing