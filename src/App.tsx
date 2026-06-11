import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop           from './components/ScrollToTop';
import Navbar                from './components/Navbar';
import HeroSection           from './components/HeroSection';
import StatsSection          from './components/StatsSection';
import ProductSeries         from './components/ProductSeries';
import UseCasesSection       from './components/UseCasesSection';
import ReferencesSection     from './components/ReferencesSection';
import WhyUs                 from './components/WhyUs';
import CatalogForm           from './components/CatalogForm';
import ContactForm           from './components/ContactForm';
import Footer                from './components/Footer';
import WhatsAppButton        from './components/WhatsAppButton';
import VideoSection          from './components/VideoSection';
import MagicWallPage         from './pages/MagicWallPage';
import MyKidsCornerPage      from './pages/MyKidsCornerPage';
import MagicPlayTablePage    from './pages/MagicPlayTablePage';
import MagicScreenPage       from './pages/MagicScreenPage';
import CatalogPage           from './pages/CatalogPage';
import FaqPage               from './pages/FaqPage';
import GalleryPage           from './pages/GalleryPage';
import AboutPage             from './pages/AboutPage';
import OptionsPage           from './pages/OptionsPage';
import CampaignsPage         from './pages/CampaignsPage';
import AdminPanel            from './pages/AdminPanel';
import ContactPage           from './pages/ContactPage';
import HastanelerPage        from './pages/industries/HastanelerPage';
import BeklemePage           from './pages/industries/BeklemePage';
import AlisverisPage         from './pages/industries/AlisverisPage';
import RestoranPage          from './pages/industries/RestoranPage';
import OtellerPage           from './pages/industries/OtellerPage';
import OkullarPage           from './pages/industries/OkullarPage';
import KvkkPage              from './pages/KvkkPage';
import CerezPolitikasiPage   from './pages/CerezPolitikasiPage';
import KullanimKosullariPage from './pages/KullanimKosullariPage';
import NotFoundPage          from './pages/NotFoundPage';

// Ana sayfa
const HomePage = () => (
  <>
    <HeroSection />
    <StatsSection />
    <ProductSeries />
    <VideoSection />
    <UseCasesSection />
    <ReferencesSection />
    <WhyUs />
    <CatalogForm />
    <ContactForm />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"                          element={<HomePage />} />
          <Route path="/katalog"                   element={<CatalogPage />} />
          <Route path="/sss"                       element={<FaqPage />} />
          <Route path="/galeri"                    element={<GalleryPage />} />
          <Route path="/hakkimizda"                element={<AboutPage />} />
          <Route path="/secenekler"                element={<OptionsPage />} />
          <Route path="/kampanyalar"               element={<CampaignsPage />} />
          <Route path="/admin"                     element={<AdminPanel />} />
          <Route path="/iletisim"                  element={<ContactPage />} />
          <Route path="/urunler/magic-wall"        element={<MagicWallPage />} />
          <Route path="/urunler/mykidscorner"      element={<MyKidsCornerPage />} />
          <Route path="/urunler/magic-playtable"   element={<MagicPlayTablePage />} />
          <Route path="/urunler/magic-screen"      element={<MagicScreenPage />} />
          <Route path="/endustriler/hastaneler"    element={<HastanelerPage />} />
          <Route path="/endustriler/bekleme"       element={<BeklemePage />} />
          <Route path="/endustriler/alisveris"     element={<AlisverisPage />} />
          <Route path="/endustriler/restoran"      element={<RestoranPage />} />
          <Route path="/endustriler/oteller"       element={<OtellerPage />} />
          <Route path="/endustriler/okullar"       element={<OkullarPage />} />
          <Route path="/kvkk"                      element={<KvkkPage />} />
          <Route path="/cerez-politikasi"          element={<CerezPolitikasiPage />} />
          <Route path="/kullanim-kosullari"        element={<KullanimKosullariPage />} />
          <Route path="*"                          element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default App;

