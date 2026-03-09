import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from '@/components/layout/Layout';
import { Home } from '@/pages/Home';
import { OurServices } from '@/pages/OurServices';
import { Gallery } from '@/pages/Gallery';
import { GalleryDetail } from '@/pages/GalleryDetail';
import { AboutUs } from '@/pages/AboutUs';
import { GetAQuote } from '@/pages/GetAQuote';
import { ContactUs } from '@/pages/ContactUs';
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'our-services', element: <OurServices /> },
      { path: 'gallery', element: <Gallery /> },
      { path: 'gallery/:category', element: <GalleryDetail /> },
      { path: 'about-us', element: <AboutUs /> },
      { path: 'get-a-quote', element: <GetAQuote /> },
      { path: 'contact-us', element: <ContactUs /> },
    ],
  },
]);

export function App() {
  return (
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  );
}
