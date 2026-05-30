import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import Home from '../pages/Home/Home';
import Menu from '../pages/Menu/Menu';
import About from '../pages/About/About';
import Gallery from '../pages/Gallery/Gallery';
import Contact from '../pages/Contact/Contact';
import OrderOnline from '../pages/OrderOnline/OrderOnline';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<Menu />} />
        <Route path="about" element={<About />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="order" element={<OrderOnline />} />
      </Route>
    </Routes>
  );
}
