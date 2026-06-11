import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Her route değişiminde sayfayı en üste taşır
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
