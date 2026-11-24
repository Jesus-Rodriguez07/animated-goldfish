
import Header from "../components/user/Header.jsx";
import Trolleys from "../components/user/Trolleys.jsx";
import Rutas from "../components/user/Rutas.jsx";
import { useState } from "react";

function RoutesPage() {
  const [trolley, setTrolley] = useState(1);
  return (
    <main>
      <Header />
      <Trolleys trolley={trolley} setTrolley={setTrolley} />

      <Rutas trolley={trolley} setTrolley={setTrolley} />

    </main>
  );
}

export default RoutesPage;
