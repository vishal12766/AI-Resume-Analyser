import Hero from '../components/Hero'
import Navbar from '../components/navbar'
import Features from '../components/features'
import Process from '../components/process';
import Footer from '../components/footer';


function HomePage() {
  return (
    <div className="bg-black h-full px-[150px] text-white">
      <Navbar/>
      <Hero/>
      <Features/>
      <Process/>
      <Footer/>
    </div>
  );
}

export default HomePage;