import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { CardsPage } from "./pages/CardsPage";
import { Dashboard } from "./pages/Dashboard";
import { MachineDetail } from "./pages/MachineDetail";
import { Machines } from "./pages/Machines";
import { PaymentGuide } from "./pages/PaymentGuide";
import { Transactions } from "./pages/Transactions";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="machines" element={<Machines />} />
        <Route path="machines/:id" element={<MachineDetail />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="cards" element={<CardsPage />} />
        <Route path="payments" element={<PaymentGuide />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
