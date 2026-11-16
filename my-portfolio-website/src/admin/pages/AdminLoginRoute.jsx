import AuthProvider from "../auth/AuthProvider";
import AdminLoginPage from "./AdminLoginPage";

export default function AdminLoginRoute() {
  return <AuthProvider><AdminLoginPage /></AuthProvider>;
}
