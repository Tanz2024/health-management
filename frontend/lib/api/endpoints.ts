export const endpoints = {
  doctors: "/doctors",
  doctor: (id: string) => `/doctors/${id}`,
  clinics: "/clinics",
  clinic: (id: string) => `/clinics/${id}`,
  adminClinics: "/admin/clinics",
  adminClinic: (id: string) => `/admin/clinics/${id}`,
  adminClinicVerify: (id: string) => `/admin/clinics/${id}/verify`,
  appointments: "/appointments",
  authLogin: "/auth/login",
  authRegister: "/auth/register",
  authLogout: "/auth/logout"
};
