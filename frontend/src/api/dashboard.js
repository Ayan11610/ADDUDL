// Dashboards (SRDS 2.4, SFR-020): each role reads its own landing page figures.
import { apiFetch } from './client.js';

export const patientDashboard = () => apiFetch('/patient/dashboard');

export const doctorDashboard = () => apiFetch('/doctor/dashboard');

export const adminDashboard = () => apiFetch('/admin/dashboard');
