
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./Components/first/Welcome";
import Login from "./Components/login/Login";
import Profession from "./Components/pages/Profession";
import MainPage from "./Components/pages/MainPage";
import MyWardrobe from "./Components/pages/MyWardrobe";
import CreateOutfit from "./Components/pages/CreateOutfit";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profession" element={<Profession />} />
        <Route path="/home" element={<MainPage />} /> 
        <Route path="/wardrobe" element={<MyWardrobe />} /> 
        <Route path="/create-outfit" element={<CreateOutfit />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

