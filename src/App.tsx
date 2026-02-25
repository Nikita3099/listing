import etsy from './data/etsy.json'
import Listing from './components/Listing'

function App() {
  return <Listing items={etsy} />
}

export default App