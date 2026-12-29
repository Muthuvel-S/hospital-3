import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { OurStoryPage } from './pages/OurStoryPage';
import { VisionMissionPage } from './pages/VisionMissionPage';
import { ManagementPage } from './pages/ManagementPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { DepartmentDetailPage } from './pages/DepartmentDetailPage';
import { SpecialistsPage } from './pages/SpecialistsPage';
import { DoctorDetailPage } from './pages/DoctorDetailPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { VirtualTourPage } from './pages/VirtualTourPage';
import { RoomsPage } from './pages/RoomsPage';
import { MaternityCarePage } from './pages/MaternityCarePage';
import { HealthPackagesPage } from './pages/HealthPackagesPage';
import { PatientInfoPage } from './pages/PatientInfoPage';
import { InsurancePage } from './pages/InsurancePage';
import { GalleryPage } from './pages/GalleryPage';
import { PatientStoriesPage } from './pages/PatientStoriesPage';
import { NewsEventsPage } from './pages/NewsEventsPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/our-story" element={<OurStoryPage />} />
            <Route path="/vision-mission" element={<VisionMissionPage />} />
            <Route path="/management" element={<ManagementPage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="/departments/:slug" element={<DepartmentDetailPage />} />
            <Route path="/specialists" element={<SpecialistsPage />} />
            <Route path="/specialists/:slug" element={<DoctorDetailPage />} />
            <Route path="/book-appointment" element={<BookAppointmentPage />} />
            <Route path="/virtual-tour" element={<VirtualTourPage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/maternity-care" element={<MaternityCarePage />} />
            <Route path="/health-packages" element={<HealthPackagesPage />} />
            <Route path="/patient-information" element={<PatientInfoPage />} />
            <Route path="/insurance" element={<InsurancePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/patient-stories" element={<PatientStoriesPage />} />
            <Route path="/news-events" element={<NewsEventsPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  );
}
