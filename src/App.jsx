import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Collections from "./components/Collections";
import GovernmentBuses from "./components/GovernmentBuses";
import Footer from "./components/Foter";

function App() {
  return (
    <>
      <Navbar />
      <Collections />
      <Services />
      <GovernmentBuses />
      <Footer />
    </>
  );
}

export default App;