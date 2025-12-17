import { LoginView } from "@/features/auth/views/LoginView";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <LoginView />
    </div>
  );
}
