
import { Routes, Route } from "react-router-dom";
import LabDetail from "./components/LabDetail/LabDetail";
import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/labs/:labKey" element={<LabDetail />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
