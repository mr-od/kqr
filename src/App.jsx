import React, { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  Store,
  Users,
  Receipt,
  Settings,
  LogOut,
  Menu,
  X,
  QrCode,
  Plus,
  Edit2,
  Trash2,
  Copy,
  Download,
  Check,
  Search,
  Mail,
  Lock,
  TrendingUp,
  Eye,
} from "lucide-react";

const KuytQRDemo = () => {
  const [currentView, setCurrentView] = useState("login");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedMerchant, setSelectedMerchant] = useState(null);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("profile");
  const canvasRef = useRef(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    businessName: "",
    bankCode: "058",
    accountNumber: "",
    accountName: "",
  });

  const merchants = [
    {
      id: 1,
      businessName: "Mama Nkechi Restaurant",
      bankCode: "058",
      bankName: "Guaranty Trust Bank",
      accountNumber: "0123456789",
      accountName: "Nkechi Okafor",
    },
    {
      id: 2,
      businessName: "Ade Electronics",
      bankCode: "011",
      bankName: "First Bank of Nigeria",
      accountNumber: "0987654321",
      accountName: "Adewale Johnson",
    },
    {
      id: 3,
      businessName: "Lagos Fashion Hub",
      bankCode: "057",
      bankName: "Zenith Bank",
      accountNumber: "0112233445",
      accountName: "Chioma Adeleke",
    },
  ];

  const transactions = [
    {
      id: 1,
      reference: "KQR-2024-ABC123",
      merchant: "Mama Nkechi Restaurant",
      amount: 5500,
      status: "completed",
      date: "2024-01-15T10:30:00",
    },
    {
      id: 2,
      reference: "KQR-2024-DEF456",
      merchant: "Ade Electronics",
      amount: 45000,
      status: "pending",
      date: "2024-01-15T09:15:00",
    },
    {
      id: 3,
      reference: "KQR-2024-GHI789",
      merchant: "Lagos Fashion Hub",
      amount: 12500,
      status: "completed",
      date: "2024-01-14T16:45:00",
    },
  ];

  const banks = [
    { code: "058", name: "Guaranty Trust Bank" },
    { code: "011", name: "First Bank of Nigeria" },
    { code: "057", name: "Zenith Bank" },
    { code: "044", name: "Access Bank" },
    { code: "033", name: "United Bank for Africa" },
  ];

  useEffect(() => {
    if (showQRModal && selectedMerchant && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const size = 280;
      canvas.width = size;
      canvas.height = size;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = "#16a34a";

      const moduleSize = size / 29;
      for (let i = 0; i < 29; i++) {
        for (let j = 0; j < 29; j++) {
          if (Math.random() > 0.5) {
            ctx.fillRect(i * moduleSize, j * moduleSize, moduleSize, moduleSize);
          }
        }
      }
    }
  }, [showQRModal, selectedMerchant]);

  const handleLogin = (e) => {
    e.preventDefault();
    setCurrentView("dashboard");
  };

  const handleAddMerchant = (e) => {
    e.preventDefault();
    // Demo-only: form is not persisted
    setShowAddModal(false);
  };

  const getStatusBadge = (status) => {
    const badges = {
      completed: "bg-green-100 text-green-800",
      pending: "bg-amber-100 text-amber-800",
      failed: "bg-red-100 text-red-800",
    };
    return badges[status] || badges.pending;
  };

  const menuItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "merchants", icon: Store, label: "Merchants" },
    { id: "consumers", icon: Users, label: "Consumers" },
    { id: "transactions", icon: Receipt, label: "Transactions" },
    { id: "settings", icon: Settings, label: "Settings" },
  ];

  const filteredMerchants = merchants.filter((merchant) =>
    merchant.businessName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (currentView === "login") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <QrCode className="text-green-600" size={48} />
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
                KuytQR
              </h1>
            </div>
            <p className="text-gray-600">Multi-Merchant Payment Platform 🇳🇬</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-green-600">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Sign In</h2>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="demo@kuytqr.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg font-medium hover:from-green-700 hover:to-emerald-700 transition-all"
              >
                Sign In to Demo
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs text-gray-500">Demo Mode - No real authentication required</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center space-x-3">
              <QrCode className="text-green-600" size={32} />
              <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
                KuytQR
              </h1>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-500">
              <X size={24} />
            </button>
          </div>

          <div className="p-4 border-b bg-gradient-to-r from-green-50 to-emerald-50">
            <p className="text-sm font-medium text-gray-800">Demo User</p>
            <p className="text-xs text-gray-600">demo@kuytqr.com</p>
            <span className="inline-block mt-2 px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
              Merchant
            </span>
          </div>

          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setCurrentView(item.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="p-4 border-t">
            <button
              onClick={() => setCurrentView("login")}
              className="flex items-center space-x-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-all"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      <div className="lg:ml-64">
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between p-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-600">
              <Menu size={24} />
            </button>
            <div className="ml-auto text-sm text-gray-600">
              {new Date().toLocaleDateString("en-NG", {
                weekday: "short",
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </div>
          </div>
        </header>

        <main className="p-6">
          {currentView === "dashboard" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                <p className="text-gray-600 mt-1">Welcome back! Here is what is happening today.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-600">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Merchants</p>
                      <p className="text-3xl font-bold text-green-600">{merchants.length}</p>
                    </div>
                    <Store className="text-green-600" size={40} />
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-600">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Consumers</p>
                      <p className="text-3xl font-bold text-blue-600">48</p>
                    </div>
                    <Users className="text-blue-600" size={40} />
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-emerald-600">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Transactions</p>
                      <p className="text-3xl font-bold text-emerald-600">{transactions.length}</p>
                    </div>
                    <Receipt className="text-emerald-600" size={40} />
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-amber-600">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Revenue</p>
                      <p className="text-2xl font-bold text-amber-600">₦63,000</p>
                    </div>
                    <TrendingUp className="text-amber-600" size={40} />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-800">New merchant registered</p>
                      <p className="text-sm text-gray-600">5 minutes ago</p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                      New
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-800">Payment completed</p>
                      <p className="text-sm text-gray-600">15 minutes ago</p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                      Success
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentView === "merchants" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">Merchants</h1>
                  <p className="text-gray-600 mt-1">Manage your merchant accounts</p>
                </div>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:from-green-700 hover:to-emerald-700 transition-all flex items-center space-x-2"
                >
                  <Plus size={20} />
                  <span>Add Merchant</span>
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-md p-4">
                <div className="relative">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search merchants..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMerchants.map((merchant) => (
                  <div
                    key={merchant.id}
                    className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-600"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">{merchant.businessName}</h3>
                        <p className="text-sm text-gray-600">{merchant.bankName}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800">
                          <Edit2 size={18} />
                        </button>
                        <button className="text-red-600 hover:text-red-800">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="text-sm">
                        <span className="font-medium">Account:</span> {merchant.accountNumber}
                      </p>
                      <p className="text-sm">
                        <span className="font-medium">Name:</span> {merchant.accountName}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedMerchant(merchant);
                        setShowQRModal(true);
                      }}
                      className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-all flex items-center justify-center space-x-2"
                    >
                      <QrCode size={18} />
                      <span>Generate QR</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentView === "transactions" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">Transactions</h1>
                  <p className="text-gray-600 mt-1">View and manage all transactions</p>
                </div>
                <button className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-6 py-3 rounded-lg font-medium hover:from-emerald-700 hover:to-green-700 transition-all flex items-center space-x-2">
                  <Download size={20} />
                  <span>Export</span>
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                          Reference
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                          Merchant
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                          Amount
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                          Status
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {transactions.map((txn) => (
                        <tr key={txn.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-mono text-gray-800">{txn.reference}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-800">{txn.merchant}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-bold text-gray-800">
                              ₦{txn.amount.toLocaleString("en-NG")}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusBadge(
                                txn.status
                              )}`}
                            >
                              {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button className="text-emerald-600 hover:text-emerald-800">
                              <Eye size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {currentView === "consumers" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">Consumers</h1>
                  <p className="text-gray-600 mt-1">Manage your consumer accounts</p>
                </div>
                <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-cyan-700 transition-all flex items-center space-x-2">
                  <Plus size={20} />
                  <span>Add Consumer</span>
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <Users className="mx-auto text-gray-400 mb-4" size={64} />
                <p className="text-gray-500 text-lg">Consumer management features coming soon!</p>
              </div>
            </div>
          )}

          {currentView === "settings" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
                <p className="text-gray-600 mt-1">Manage your account settings and preferences</p>
              </div>

              <div className="grid lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1">
                  <div className="bg-white rounded-xl shadow-md p-4">
                    <nav className="space-y-2">
                      {["Profile", "Security", "Notifications"].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab.toLowerCase())}
                          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                            activeTab === tab.toLowerCase()
                              ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white"
                              : "text-gray-700 hover:bg-gray-100"
                          }`}
                        >
                          <span className="font-medium">{tab}</span>
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <div className="bg-white rounded-xl shadow-md p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Profile Information</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          defaultValue="Demo User"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          defaultValue="demo@kuytqr.com"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:from-green-700 hover:to-emerald-700 transition-all">
                        Update Profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
            <div
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
              onClick={() => setShowAddModal(false)}
            />

            <div className="inline-block w-full max-w-lg my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl z-50">
              <div className="flex items-center justify-between px-6 py-4 border-b">
                <h3 className="text-xl font-bold text-gray-900">Add Merchant</h3>
                <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleAddMerchant} className="px-6 py-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    placeholder="Enter business name"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bank</label>
                  <select
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    value={formData.bankCode}
                    onChange={(e) => setFormData({ ...formData, bankCode: e.target.value })}
                  >
                    {banks.map((bank) => (
                      <option key={bank.code} value={bank.code}>
                        {bank.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
                    <input
                      type="text"
                      maxLength={10}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      placeholder="0123456789"
                      value={formData.accountNumber}
                      onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Account Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      placeholder="Name on account"
                      value={formData.accountName}
                      onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium hover:from-green-700 hover:to-emerald-700 transition-all"
                  >
                    Save Merchant
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {showQRModal && selectedMerchant && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
            <div
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
              onClick={() => setShowQRModal(false)}
            />

            <div className="inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl z-50">
              <div className="flex items-center justify-between px-6 py-4 border-b">
                <h3 className="text-xl font-bold text-gray-900">
                  QR Code - {selectedMerchant.businessName}
                </h3>
                <button onClick={() => setShowQRModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>

              <div className="px-6 py-4">
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200 mb-4">
                  <p className="text-sm font-medium text-blue-900 mb-2">Merchant Info:</p>
                  <p className="text-xs text-blue-800">
                    <strong>Business:</strong> {selectedMerchant.businessName}
                    <br />
                    <strong>Bank:</strong> {selectedMerchant.bankName}
                    <br />
                    <strong>Account:</strong> {selectedMerchant.accountNumber}
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-4">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl shadow-lg border-4 border-green-100">
                    <canvas ref={canvasRef} className="w-full h-auto" />
                  </div>

                  <div className="flex space-x-3 w-full">
                    <button className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-3 rounded-lg font-medium hover:from-green-700 hover:to-emerald-700 transition-all flex items-center justify-center space-x-2">
                      <Download size={20} />
                      <span>Download</span>
                    </button>
                    <button
                      onClick={() => {
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="flex-1 bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-medium hover:bg-gray-200 transition-all flex items-center justify-center space-x-2"
                    >
                      {copied ? <Check size={20} /> : <Copy size={20} />}
                      <span>{copied ? "Copied!" : "Copy Data"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KuytQRDemo;
