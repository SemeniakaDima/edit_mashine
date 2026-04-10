import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { CustomersPage } from "./pages/CustomersPage";
import { Dashboard } from "./pages/Dashboard";
import { DeliveryRoutesPage } from "./pages/DeliveryRoutesPage";
import { EmployeesPage } from "./pages/EmployeesPage";
import { FinancePage } from "./pages/FinancePage";
import { LoyaltyCardsPage } from "./pages/LoyaltyCardsPage";
import { MachineDetail } from "./pages/MachineDetail";
import { Machines } from "./pages/Machines";
import { MaintenancePage } from "./pages/MaintenancePage";
import { PaymentGuide } from "./pages/PaymentGuide";
import { ProductsPage } from "./pages/ProductsPage";
import { Transactions } from "./pages/Transactions";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="machines" element={<Machines />} />
        <Route path="machines/:id" element={<MachineDetail />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="customers" element={<CustomersPage />} />
        <Route path="loyalty-cards" element={<LoyaltyCardsPage />} />
        <Route path="employees" element={<EmployeesPage />} />
        <Route path="routes" element={<DeliveryRoutesPage />} />
        <Route path="maintenance" element={<MaintenancePage />} />
        <Route path="finance" element={<FinancePage />} />
        <Route path="payments" element={<PaymentGuide />} />
        <Route path="cards" element={<Navigate to="/loyalty-cards" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
