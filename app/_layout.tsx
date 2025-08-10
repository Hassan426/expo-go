import { AuthProvider } from "@/providers/AuthProvider";
import InitialLayout from "./InitialLayout";

export default function RootLayout() {
  return (
    <AuthProvider>
      <InitialLayout />
    </AuthProvider>
  );
}
