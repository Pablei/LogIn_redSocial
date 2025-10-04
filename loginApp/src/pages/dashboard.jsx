import MainLayout from "./MainLayout";
import Navbar from "./Navbar";
import Footer from "./Footer";


export default function Dashboard({ user, onLogout }) {
  return (
    <div>
      <Navbar user={user} onLogout={onLogout}/>
      <MainLayout />
      <Footer />
    </div>
  );
}