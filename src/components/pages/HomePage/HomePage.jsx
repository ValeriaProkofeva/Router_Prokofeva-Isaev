import Footers from "../../Footer/Footer"
import Header from "../../Header/Header"
import Artic from "./components/Block1/Article/Article"
import Brandes from "./components/Brands/Brands"
import Compar from "./components/Compare/Compare"
import Liner from "./components/Line/Line"
import Review from "./components/reviews/Reviews"

function HomePage() {
 
  return (
    <>
      <Header></Header>
      <Artic></Artic>
      <Liner></Liner>
      <Brandes></Brandes>
      <Compar></Compar>
      <Review></Review>
      <Footers></Footers>
    </>
  )
}

export default HomePage
