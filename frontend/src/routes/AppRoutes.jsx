// Route table: the public site (F14) under its own frame, the sign-in pages, then each role's area.
// Any address the app does not have shows ERR-01, inside a role's area too (after its sign-in check).
import { Outlet, Route, Routes } from 'react-router-dom';
import AppShell from '../components/layout/AppShell.jsx';
import AdminLoginPage from '../features/auth/AdminLoginPage.jsx';
import EmailVerifiedPage from '../features/auth/EmailVerifiedPage.jsx';
import ForgotPasswordPage from '../features/auth/ForgotPasswordPage.jsx';
import LoginPage from '../features/auth/LoginPage.jsx';
import PasswordUpdatedPage from '../features/auth/PasswordUpdatedPage.jsx';
import RegisterDonePage from '../features/auth/RegisterDonePage.jsx';
import RegisterPage from '../features/auth/RegisterPage.jsx';
import RegisterRolePage from '../features/auth/RegisterRolePage.jsx';
import ResetPasswordPage from '../features/auth/ResetPasswordPage.jsx';
import ResetSentPage from '../features/auth/ResetSentPage.jsx';
import VerifyEmailPage from '../features/auth/VerifyEmailPage.jsx';
import AdminDashboard from '../features/dashboard/AdminDashboard.jsx';
import NotFoundPage from '../features/errors/NotFoundPage.jsx';
import AboutPage from '../features/site/AboutPage.jsx';
import ContactPage from '../features/site/ContactPage.jsx';
import ContactSentPage from '../features/site/ContactSentPage.jsx';
import FaqPage from '../features/site/FaqPage.jsx';
import ForDoctorsPage from '../features/site/ForDoctorsPage.jsx';
import HomePage from '../features/site/HomePage.jsx';
import HowItWorksPage from '../features/site/HowItWorksPage.jsx';
import LegalPage from '../features/site/LegalPage.jsx';
import PublicFindDoctorPage from '../features/site/PublicFindDoctorPage.jsx';
import SiteLayout from '../features/site/SiteLayout.jsx';
import StagesPage from '../features/site/StagesPage.jsx';
import DoctorDashboard from '../features/dashboard/DoctorDashboard.jsx';
import PatientDashboard from '../features/dashboard/PatientDashboard.jsx';
import PasswordTab from '../features/profile/PasswordTab.jsx';
import ScreeningDetailPage from '../features/screening/ScreeningDetailPage.jsx';
import ScreeningHistoryPage from '../features/screening/ScreeningHistoryPage.jsx';
import ScreeningPage from '../features/screening/ScreeningPage.jsx';
import BookPage from '../features/booking/BookPage.jsx';
import DoctorProfilePage from '../features/booking/DoctorProfilePage.jsx';
import FindDoctorPage from '../features/booking/FindDoctorPage.jsx';
import ScansPage from '../features/scans/ScansPage.jsx';
import ScanViewerPage from '../features/scans/ScanViewerPage.jsx';
import UploadPage from '../features/scans/UploadPage.jsx';
import AppointmentDetailPage from '../features/appointments/AppointmentDetailPage.jsx';
import AppointmentsPage from '../features/appointments/AppointmentsPage.jsx';
import CalendarPage from '../features/appointments/CalendarPage.jsx';
import DoctorAppointmentsPage from '../features/appointments/DoctorAppointmentsPage.jsx';
import ReschedulePage from '../features/appointments/ReschedulePage.jsx';
import OverviewTab from '../features/patients/OverviewTab.jsx';
import PatientPage from '../features/patients/PatientPage.jsx';
import PatientScansTab from '../features/patients/PatientScansTab.jsx';
import PatientsPage from '../features/patients/PatientsPage.jsx';
import ProfileTab from '../features/profile/ProfileTab.jsx';
import SettingsPage from '../features/profile/SettingsPage.jsx';
import ApplicationPage from '../features/verifications/ApplicationPage.jsx';
import HistoryTab from '../features/verifications/HistoryTab.jsx';
import PendingTab from '../features/verifications/PendingTab.jsx';
import VerificationsPage from '../features/verifications/VerificationsPage.jsx';
import UserPage from '../features/users/UserPage.jsx';
import UsersPage from '../features/users/UsersPage.jsx';
import UsersTab from '../features/users/UsersTab.jsx';
import RequireAuth from './RequireAuth.jsx';

// Settings with Profile and Password tabs (patients and doctors, UC-03). Admins only view their
// account there (decided 5 Dec 2026).
const settings = (
  <Route path="settings" element={<SettingsPage />}>
    <Route index element={<ProfileTab />} />
    <Route path="password" element={<PasswordTab />} />
  </Route>
);
// Patient pages: the screening (F8, UC-05) with its history and read-only detail, find a doctor,
// booking (F11), the appointment list, detail and reschedule (F12, UC-06), the MRI upload, scan list
// and viewer (F9, F10, UC-07) and settings.
const patientPages = (
  <>
    <Route path="appointments" element={<AppointmentsPage />} />
    <Route path="appointments/book" element={<FindDoctorPage />} />
    <Route path="appointments/book/:doctorId" element={<BookPage />} />
    <Route path="appointments/doctors/:doctorId" element={<DoctorProfilePage />} />
    <Route path="appointments/:appointmentId" element={<AppointmentDetailPage area="patient" />} />
    <Route path="appointments/:appointmentId/reschedule" element={<ReschedulePage />} />
    <Route path="scans" element={<ScansPage area="patient" />} />
    <Route path="scans/upload" element={<UploadPage area="patient" />} />
    <Route path="scans/:scanId" element={<ScanViewerPage area="patient" />} />
    <Route path="screening" element={<ScreeningPage />} />
    <Route path="screening/history" element={<ScreeningHistoryPage />} />
    <Route path="screening/:screeningId" element={<ScreeningDetailPage />} />
    {settings}
  </>
);
// Doctor pages: appointments with requests, the week calendar and the detail (F12, UC-06), their
// patients with the profile's Overview and Scans tabs (F13, D11), the MRI upload, scan list and
// viewer for their patients (F9, F10, UC-07) and settings.
const doctorPages = (
  <>
    <Route path="appointments" element={<DoctorAppointmentsPage />} />
    <Route path="appointments/calendar" element={<CalendarPage />} />
    <Route path="appointments/:appointmentId" element={<AppointmentDetailPage area="doctor" />} />
    <Route path="patients" element={<PatientsPage />} />
    <Route path="patients/:patientId" element={<PatientPage />}>
      <Route index element={<OverviewTab />} />
      <Route path="scans" element={<PatientScansTab />} />
    </Route>
    <Route path="scans" element={<ScansPage area="doctor" />} />
    <Route path="scans/upload" element={<UploadPage area="doctor" />} />
    <Route path="scans/:scanId" element={<ScanViewerPage area="doctor" />} />
    {settings}
  </>
);
// Admin pages: verifications (F5, UC-04 Verify Doctor), users (F6, UC-04 View User Details and
// Update Account Status) and the view-only account.
const adminPages = (
  <>
    <Route path="verifications" element={<VerificationsPage />}>
      <Route index element={<PendingTab />} />
      <Route path="approved" element={<HistoryTab key="APPROVED" status="APPROVED" />} />
      <Route path="rejected" element={<HistoryTab key="REJECTED" status="REJECTED" />} />
    </Route>
    <Route path="verifications/:doctorId" element={<ApplicationPage />} />
    <Route path="users" element={<UsersPage />}>
      <Route index element={<UsersTab key="PATIENT" role="PATIENT" />} />
      <Route path="doctors" element={<UsersTab key="DOCTOR" role="DOCTOR" />} />
    </Route>
    <Route path="users/:userId" element={<UserPage />} />
    <Route path="settings" element={<SettingsPage />}>
      <Route index element={<ProfileTab />} />
    </Route>
  </>
);

const AREAS = [
  { path: '/patient', role: 'PATIENT', home: <PatientDashboard />, pages: patientPages },
  { path: '/doctor', role: 'DOCTOR', home: <DoctorDashboard />, pages: doctorPages },
  { path: '/admin', role: 'ADMIN', home: <AdminDashboard />, pages: adminPages },
];

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/stages" element={<StagesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/for-doctors" element={<ForDoctorsPage />} />
        <Route path="/find-a-doctor" element={<PublicFindDoctorPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact/sent" element={<ContactSentPage />} />
        <Route path="/disclaimer" element={<LegalPage key="disclaimer" page="disclaimer" />} />
        <Route path="/privacy" element={<LegalPage key="privacy" page="privacy" />} />
        <Route path="/terms" element={<LegalPage key="terms" page="terms" />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/register" element={<RegisterRolePage />} />
      <Route path="/register/done" element={<RegisterDonePage />} />
      <Route path="/register/:role" element={<RegisterPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/email-verified" element={<EmailVerifiedPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/forgot-password/sent" element={<ResetSentPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/password-updated" element={<PasswordUpdatedPage />} />
      {AREAS.map(({ path, role, home, pages }) => (
        <Route
          key={path}
          path={path}
          element={(
            <RequireAuth role={role}>
              <Outlet />
            </RequireAuth>
          )}
        >
          <Route element={<AppShell />}>
            <Route index element={home} />
            {pages}
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      ))}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
