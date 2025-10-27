import Header from "@/components/common/Header";
import { Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
