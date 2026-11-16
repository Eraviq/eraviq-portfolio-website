import { useContext } from "react";
import { AuthContext } from "../auth/authContext";

export function useAdminAuth() {
  return useContext(AuthContext);
}
