import React from "react";
import { Router, Route, BrowserRouter, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About"
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import Services from "./Pages/Services";
import Plumbing from "./Components/InfoPage/Plumbing";
import Electrician from "./Components/InfoPage/Electrician";
import Carpenting from "./Components/InfoPage/Carpenting";
import HouseCleaning from "./Components/InfoPage/HouseCleaning";
import Appointment from "./Components/InfoPage/Appointment";
import LeakTap from "./Components/Fix-It-Yourself/LeakTap";
import CloggedShower from "./Components/Fix-It-Yourself/CloggedShower";
import CloggedSink from "./Components/Fix-It-Yourself/CloggedSink";
import Sinkpipe from "./Components/Fix-It-Yourself/Sinkpipe";
import SlowDrainage from "./Components/Fix-It-Yourself/SlowDrainage";
import CeilingLight from "./Components/Fix-It-Yourself/electric/ceilingLight";
import FanInstall from "./Components/Fix-It-Yourself/electric/FanInstall";
import SetupBox from "./Components/Fix-It-Yourself/electric/SetupBox";
import WaterPump from "./Components/Fix-It-Yourself/electric/WaterPump";
import FunCondenser from "./Components/Fix-It-Yourself/electric/FanCondenser";
import UserPage from "./Pages/UserPage";
import LooseJoin from "./Components/Fix-It-Yourself/carpenter/LooseJoin";
import Dants from "./Components/Fix-It-Yourself/carpenter/Dants";
import Furnitures from "./Components/Fix-It-Yourself/carpenter/Furnitures";
import LooseNails from "./Components/Fix-It-Yourself/carpenter/LooseNails";
import CreakingSound from "./Components/Fix-It-Yourself/carpenter/CreakingSound";
import Sport from "./Components/Fix-It-Yourself/housecleaning/Sport";
import Laundry from "./Components/Fix-It-Yourself/housecleaning/Laundry";
import Dermits from "./Components/Fix-It-Yourself/housecleaning/Dermits";
import WaterStains from "./Components/Fix-It-Yourself/housecleaning/WaterStains";
import HairEverywhere from "./Components/Fix-It-Yourself/housecleaning/HairEverywhere";
import DirtyWindows from "./Components/Fix-It-Yourself/housecleaning/DirtyWindows";
import TermsAndConduction from "./Pages/TermsAndConduction";
import ServiceProvider from "./Pages/ServiceProvider";
import AdminLogin from "./admin/page/AdminLogin";
import AdminHomePg from "./admin/page/AdminHomePg";
import UserTable from "./admin/components/tables/UserTable";
import BookingTable from "./admin/components/tables/BookingTable";
import ServiceProviderTable from "./admin/components/tables/ServiceProviderTable";
import MessageTable from "./admin/components/tables/MessageTable";

function App() {
  return (
    <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/services" element={<Services />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/serviceprovider" element={<ServiceProvider />} />
      <Route path="/plumbing" element={<Plumbing />} />
      <Route path="/electrician" element={<Electrician />} />
      <Route path="/carpenting" element={<Carpenting />} />
      <Route path="/housecleaning" element={<HouseCleaning />} />
      <Route path="/appointment" element={<Appointment />} />
      <Route path="/fixit/leaktap" element={<LeakTap />} />
      <Route path="/fixit/shower" element={<CloggedShower />} />
      <Route path="/fixit/sink" element={<CloggedSink />} />
      <Route path="/fixit/sinkpipe" element={<Sinkpipe />} />
      <Route path="/fixit/slowdeainage" element={<SlowDrainage />} />
      <Route path="/fixit/ceilinglight" element={<CeilingLight />} />
      <Route path="/fixit/faninstall" element={<FanInstall />} />
      <Route path="/fixit/setupbox" element={<SetupBox />} />
      <Route path="/fixit/waterpump" element={<WaterPump />} />
      <Route path="/fixit/funcondenser" element={<FunCondenser />} />
      <Route path="/fixit/loosejoin" element={<LooseJoin/>} />
      <Route path="/fixit/dants" element={<Dants/>} />
      <Route path="/fixit/furnitures" element={<Furnitures/>} />
      <Route path="/fixit/loosenails" element={<LooseNails/>} />
      <Route path="/fixit/creakingsound" element={<CreakingSound/>} />
      <Route path="/fixit/sport" element={<Sport/>} />
      <Route path="/fixit/laundry" element={<Laundry/>} />
      <Route path="/fixit/dermits" element={<Dermits/>} />
      <Route path="/fixit/waterstains" element={<WaterStains/>} />
      <Route path="/fixit/haireverywhere" element={<HairEverywhere/>} />
      <Route path="/fixit/dirtywindows" element={<DirtyWindows/>} />
      <Route path="/termsandconduction" element={<TermsAndConduction/>} />
      <Route path="/adminlogin" element={<AdminLogin />} />
      <Route path="/adminhomepg" element={<AdminHomePg />} />
      <Route path="/adminhomepg/usertable" element={<UserTable />} />
      <Route path="/adminhomepg/bookingtable" element={<BookingTable />} />
      <Route path="/adminhomepg/serviceprovidertable" element={<ServiceProviderTable />} />
      <Route path="/adminhomepg/messagetable" element={<MessageTable />} />
      
      <Route path="/userpage" element={<UserPage />} />
    </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App;