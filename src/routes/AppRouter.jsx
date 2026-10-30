import { Routes, Route } from "react-router-dom"; // Bỏ BrowserRouter
import Home from "../pages/home/home";
import Nutifood from "../pages/nutifood/nuti";
import Nobiware from "../pages/nobiware/nobiware";
import SolidChart from "../pages/solidchart/solidchart";
import Medigo from "../pages/medigo/medigo";
import Otp from "../pages/otp/otp";
import Doctor from "../pages/doctor/doctor";
import Tipping from "../pages/tipping/tipping";
import Cms from "../pages/cms/cms";
import Pepsi from "../pages/pepsi/pepsi";
import LacLocVang from "../pages/laclocvang/laclocvang";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/nuti" element={<Nutifood />} />
      <Route path="/nobiware" element={<Nobiware />} />
      <Route path="/solidchart" element={<SolidChart />} />
      <Route path="/medigo" element={<Medigo />} />
      <Route path="/otp" element={<Otp />} />
      <Route path="/doctor" element={<Doctor />} />
      <Route path="/tipping" element={<Tipping />} />
      <Route path="/cms" element={<Cms />} />
      <Route path="/pepsi" element={<Pepsi />} />
      <Route path="/laclocvang" element={<LacLocVang />} />
    </Routes>
  );
}

export default AppRouter;
