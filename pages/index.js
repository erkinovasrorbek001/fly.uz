import Wrapper from "@/components/Wrapper/Wrapper"
import Header from "@/components/Header/Header"
import Slider from "@/components/Slider/Slider"
import Slick from "@/components/Slick/Slick"
import Card from "@/components/Card/Card"
import Contact from "@/components/Contact/Contact"
import Avia from "@/components/Avia/Avia"
import Footer from "@/components/Footer/Footer"

function index() {
  return (
    <div>
     <Wrapper/>
     <Slider/>
     <Header/>
     <Slick/>
     <Card/>
     <Contact/>
     <Avia/>
     <Footer/>
    </div>
  )
}

export default index