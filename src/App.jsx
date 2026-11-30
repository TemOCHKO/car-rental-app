import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary';
import { Layout } from './components/Layout/Layout';

import { HomePage } from './pages/HomePage/HomePage';
import { GalleryPage } from './pages/GalleryPage/GalleryPage';
import { ContactPage } from './pages/ContactPage/ContactPage';
import { CarCataloguePage } from './pages/CarCataloguePage/CarCataloguePage';
import { CarDetailsPage } from './pages/CarDetailsPage/CarDetailsPage';

import './App.css'

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          {/* Layout wraps all child routes via <Outlet /> */}
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="/cars" element={<CarCataloguePage />} />
            <Route path="/cars/:id" element={<CarDetailsPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="contacts" element={<ContactPage/>} />
            
            {/* Fallback route for invalid URLs */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary> 
  ); 
}

export default App
