import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Car,
  BarChart3,
  FileText,
  LogOut,
  TrendingUp,
  DollarSign,
  Calendar,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Clock,
} from "lucide-react";

// ======================== Navbar Component ========================
function Navbar() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <>
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-3 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 shadow-lg backdrop-blur-sm">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-white text-xl font-bold tracking-wide transition-transform duration-300 hover:scale-105"
        >
          <LayoutDashboard size={24} className="drop-shadow-md" />
          <span className="hidden sm:inline">DASHBOARD</span>
        </Link>

        <div className="flex items-center gap-4 md:gap-6">
          <NavIcon to="/customers" icon={<Users size={22} />} label="Customers" />
          <NavIcon to="/vehicles" icon={<Car size={22} />} label="Vehicles" />
          <NavIcon to="/sales" icon={<BarChart3 size={22} />} label="Sales" />
          <NavIcon to="/reports" icon={<FileText size={22} />} label="Reports" />

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </nav>

      {showModal && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 transition-all duration-300"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white p-6 rounded-2xl w-80 text-center shadow-2xl transform transition-all duration-300 scale-100 opacity-100 animate-fadeInUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex justify-center">
              <div className="bg-red-100 p-3 rounded-full">
                <LogOut className="text-red-500" size={28} />
              </div>
            </div>
            <h2 className="text-xl font-bold mb-2 text-gray-800">Confirm Logout</h2>
            <p className="text-gray-600 mb-6">Are you sure you want to sign out?</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-200 hover:bg-gray-300 px-5 py-2 rounded-xl font-medium transition-all duration-200 transform hover:scale-105"
              >
                Cancel
              </button>
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.2s ease-out forwards;
        }
      `}</style>
    </>
  );
}

const NavIcon = ({ to, icon, label }) => (
  <Link
    to={to}
    className="relative group flex items-center justify-center text-white transition-all duration-300 transform hover:scale-110 hover:drop-shadow-lg"
    aria-label={label}
  >
    {icon}
    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
      {label}
    </span>
  </Link>
);

// ======================== Home / Dashboard Component ========================
const Home = () => {
  const [stats] = useState({
    totalRevenue: "$124,592",
    revenueChange: "+12.5%",
    totalCustomers: 1248,
    customersChange: "+8.2%",
    activeVehicles: 342,
    vehiclesChange: "+3.1%",
    pendingSales: 23,
    salesChange: "-2.4%",
  });

  const recentSales = [
    { id: 1, customer: "John Doe", vehicle: "Toyota Camry", amount: "$32,500", status: "Completed", date: "2024-03-15" },
    { id: 2, customer: "Jane Smith", vehicle: "Honda CR-V", amount: "$28,900", status: "Pending", date: "2024-03-14" },
    { id: 3, customer: "Robert Johnson", vehicle: "Ford F-150", amount: "$45,200", status: "Completed", date: "2024-03-13" },
    { id: 4, customer: "Emily Davis", vehicle: "Tesla Model 3", amount: "$52,800", status: "Processing", date: "2024-03-12" },
    { id: 5, customer: "Michael Brown", vehicle: "Chevrolet Silverado", amount: "$41,300", status: "Completed", date: "2024-03-11" },
  ];

  const upcomingAppointments = [
    { id: 1, customer: "Sarah Wilson", time: "10:00 AM", type: "Test Drive", vehicle: "BMW X5" },
    { id: 2, customer: "David Lee", time: "11:30 AM", type: "Service", vehicle: "Audi A4" },
    { id: 3, customer: "Maria Garcia", time: "2:00 PM", type: "Delivery", vehicle: "Mercedes C-Class" },
    { id: 4, customer: "James Taylor", time: "3:30 PM", type: "Test Drive", vehicle: "Lexus RX" },
  ];

  useEffect(() => {
    console.log("Dashboard mounted");
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Welcome back
          </h1>
          <p className="text-gray-600 mt-1">
            Here's what's happening with your business today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <DollarSign className="text-green-600" size={24} />
              </div>
              <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                stats.revenueChange.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {stats.revenueChange}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Total Revenue</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalRevenue}</p>
            <p className="text-xs text-gray-400 mt-2">vs last month</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users className="text-blue-600" size={24} />
              </div>
              <span className="text-sm font-medium px-2 py-1 rounded-full bg-green-100 text-green-700">
                {stats.customersChange}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Total Customers</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalCustomers}</p>
            <p className="text-xs text-gray-400 mt-2">active accounts</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Car className="text-purple-600" size={24} />
              </div>
              <span className="text-sm font-medium px-2 py-1 rounded-full bg-green-100 text-green-700">
                {stats.vehiclesChange}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Active Vehicles</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.activeVehicles}</p>
            <p className="text-xs text-gray-400 mt-2">in inventory</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-orange-100 p-3 rounded-lg">
                <TrendingUp className="text-orange-600" size={24} />
              </div>
              <span className="text-sm font-medium px-2 py-1 rounded-full bg-red-100 text-red-700">
                {stats.salesChange}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Pending Sales</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.pendingSales}</p>
            <p className="text-xs text-gray-400 mt-2">awaiting confirmation</p>
          </div>
        </div>

        {/* Charts and Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Sales Overview</h2>
              <select className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 3 months</option>
              </select>
            </div>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg border border-gray-200">
              <div className="text-center">
                <BarChart3 className="mx-auto text-gray-400 mb-2" size={48} />
                <p className="text-gray-500">Chart visualization will appear here</p>
                <p className="text-xs text-gray-400 mt-1">Integrate with Recharts or Chart.js</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Today's Schedule</h2>
              <Calendar size={20} className="text-gray-400" />
            </div>
            <div className="space-y-3">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                  <div className="min-w-[70px]">
                    <span className="text-sm font-medium text-gray-900">{appointment.time}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{appointment.customer}</p>
                    <p className="text-xs text-gray-500">{appointment.type} • {appointment.vehicle}</p>
                  </div>
                  <ChevronRight size={16} className="text-gray-400" />
                </div>
              ))}
            </div>
            <button className="mt-4 w-full text-center text-sm text-orange-600 hover:text-orange-700 font-medium py-2 border-t border-gray-100 pt-4">
              View Full Schedule →
            </button>
          </div>
        </div>

        {/* Recent Sales Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Sales</h2>
            <Link to="/sales" className="text-sm text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1">
              View All
              <ChevronRight size={16} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentSales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{sale.customer}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{sale.vehicle}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{sale.amount}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        sale.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        sale.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {sale.status === 'Completed' && <CheckCircle size={12} className="mr-1" />}
                        {sale.status === 'Pending' && <Clock size={12} className="mr-1" />}
                        {sale.status === 'Processing' && <AlertCircle size={12} className="mr-1" />}
                        {sale.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{sale.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="text-orange-600 hover:text-orange-700 font-medium">View Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions Footer */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/customers" className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-md transition-all duration-300 hover:border-orange-200 group">
            <Users className="mx-auto text-gray-500 group-hover:text-orange-500 mb-2" size={24} />
            <p className="text-sm font-medium text-gray-700 group-hover:text-orange-600">Manage Customers</p>
          </Link>
          <Link to="/vehicles" className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-md transition-all duration-300 hover:border-orange-200 group">
            <Car className="mx-auto text-gray-500 group-hover:text-orange-500 mb-2" size={24} />
            <p className="text-sm font-medium text-gray-700 group-hover:text-orange-600">Vehicle Inventory</p>
          </Link>
          <Link to="/sales" className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-md transition-all duration-300 hover:border-orange-200 group">
            <BarChart3 className="mx-auto text-gray-500 group-hover:text-orange-500 mb-2" size={24} />
            <p className="text-sm font-medium text-gray-700 group-hover:text-orange-600">Sales Reports</p>
          </Link>
          <Link to="/reports" className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-md transition-all duration-300 hover:border-orange-200 group">
            <FileText className="mx-auto text-gray-500 group-hover:text-orange-500 mb-2" size={24} />
            <p className="text-sm font-medium text-gray-700 group-hover:text-orange-600">Generate Reports</p>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Home;