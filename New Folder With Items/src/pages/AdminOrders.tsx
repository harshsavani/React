import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import AdminLayout from "@/components/admin/AdminLayout";
import OrderManagement from "@/components/admin/OrderManagement";

const AdminOrders = () => {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user || !isAdmin) {
    return <Navigate to="/" />;
  }

  return (
    <AdminLayout>
      <OrderManagement />
    </AdminLayout>
  );
};

export default AdminOrders;
