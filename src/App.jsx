// # IMPORT ROUTER
import { BrowserRouter, Routes, Route } from "react-router-dom";

// PAGINE
import HomePage from "./components/pages/HomePage";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
