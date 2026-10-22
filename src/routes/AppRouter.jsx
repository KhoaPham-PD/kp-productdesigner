import { lazy, Suspense } from 'react';
import { Routes, Route } from "react-router-dom"; // Bỏ BrowserRouter
import Home from "../pages/home/home";
import PageTransition from "../components/page-transition/PageTransition";
const Nutifood = lazy(() => import("../pages/nutifood/nuti"));
const Nobiware = lazy(() => import("../pages/nobiware/nobiware"));
const SolidChart = lazy(() => import("../pages/solidchart/solidchart"));
const Medigo = lazy(() => import("../pages/medigo/medigo"));
const Otp = lazy(() => import("../pages/otp/otp"));
const Doctor = lazy(() => import("../pages/doctor/doctor"));
const Tipping = lazy(() => import("../pages/tipping/tipping"));
const Cms = lazy(() => import("../pages/cms/cms"));
const Pepsi = lazy(() => import("../pages/pepsi/pepsi"));
const LacLocVang = lazy(() => import("../pages/laclocvang/laclocvang"));

function AppRouter() {
  return (
    <PageTransition>
    <Suspense fallback={null}>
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
    </Suspense>
    </PageTransition>
  );
}

export default AppRouter;
