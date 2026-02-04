import { Routes, Route } from "react-router-dom";
import { Meditation } from "./Meditation";
import { YogaClasses } from "./Yogaclasses";
import { Home } from "./Home";
import { About } from "./About";
import { Registration } from "./Register";
import { ContactUs } from "./Contact";
import { Table } from "./Table";

export const Rtes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>} /> 
      <Route path="/about" element={<About/>} /> 
      <Route path="/contact" element={<ContactUs/>} /> 
      <Route path="/register" element={<Registration/>} /> 
      <Route path="/meditation" element={<Meditation />} /> 
      <Route path="/classes" element={<YogaClasses />} /> 
      <Route path="/table" element={<Table/>} />
    </Routes>
  )
}
