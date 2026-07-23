import { BrowserRouter, Routes, Route } from "react-router-dom";
import KelvoLanding from "./pages/KelvoLanding";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<KelvoLanding />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
