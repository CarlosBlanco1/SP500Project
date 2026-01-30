import Chart from "./Chart"
import Footer from "./Footer"
import { GraphAndTech } from "./GraphAndTech"
import MarketSnapshot from "./MarketSnapshot"
import NavBar from "./NavBar"
import PredictionPage from "./PredictionPage"
import { TermNewsDisplay } from "./TermNewsDisplay"
// import axios from 'axios'

function App() {

  return (
    <>    
      <NavBar />
      <MarketSnapshot />
      <Chart />
      <GraphAndTech />
      <TermNewsDisplay />
      <PredictionPage />
      <Footer />
    </>
  )
}

export default App
