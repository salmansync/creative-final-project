import { Outlet } from "react-router-dom";
import Header from "./Header";

const RootLayout = () => {
  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#141414]">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;