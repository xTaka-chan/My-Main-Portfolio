import React, { useState } from 'react';
import { 
  ArrowLeft, Users, DollarSign, Activity, ShoppingBag, Menu, Bell, Search, 
  Server, Database, Code2, BarChart3, PieChart, Package, Settings as SettingsIcon, 
  Filter, MoreVertical, Save, ToggleLeft, Edit, Trash, Download, Plus, CheckCircle
} from 'lucide-react';

const DashboardDemo: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeView, setActiveView] = useState('Overview');

  // Navigation Items
  const navItems = [
    { name: 'Overview', icon: Activity },
    { name: 'Analytics', icon: BarChart3 },
    { name: 'Customers', icon: Users },
    { name: 'Products', icon: Package },
    { name: 'Settings', icon: SettingsIcon },
  ];

  // --- Sub-Components for Views ---

  const OverviewView = () => (
    <div className="animate-fade-in space-y-6">
       {/* Stats Grid */}
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
                { label: 'Total Revenue', val: '$45,231', icon: DollarSign, color: 'bg-green-100 text-green-600' },
                { label: 'Active Users', val: '2,345', icon: Users, color: 'bg-blue-100 text-blue-600' },
                { label: 'New Orders', val: '+456', icon: ShoppingBag, color: 'bg-purple-100 text-purple-600' },
                { label: 'Server Load', val: '12%', icon: Server, color: 'bg-orange-100 text-orange-600' },
            ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-lg ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-medium bg-slate-100 px-2 py-1 rounded text-slate-600">+2.5%</span>
                    </div>
                    <h3 className="text-slate-500 text-sm font-medium mb-1">{stat.label}</h3>
                    <p className="text-2xl font-bold text-slate-800">{stat.val}</p>
                </div>
            ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Revenue Chart with API Simulation */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-800">Revenue Analytics</h3>
                    <div className="flex gap-2">
                            <span className="text-xs px-2 py-1 bg-slate-100 rounded text-slate-500">Last 7 Days</span>
                    </div>
                </div>
                
                <div className="h-64 flex items-end justify-between gap-2 px-2 flex-1">
                    {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                        <div key={i} className="w-full bg-red-50 rounded-t-lg hover:bg-red-100 transition-colors relative group">
                            <div 
                                className="absolute bottom-0 w-full bg-red-500 rounded-t-lg transition-all duration-500" 
                                style={{ height: `${h}%` }}
                            ></div>
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                ${h * 100}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between mt-4 text-xs text-slate-400 font-medium uppercase tracking-wide">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                </div>
            </div>

            {/* API Logs Widget (Simulating Backend) */}
            <div className="bg-slate-900 text-slate-300 rounded-xl shadow-sm border border-slate-800 p-0 overflow-hidden flex flex-col h-full">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-green-500" /> API Requests (Live)
                    </h3>
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                </div>
                <div className="flex-1 p-4 font-mono text-xs space-y-3 overflow-y-auto max-h-[300px]">
                    <div className="flex gap-2">
                        <span className="text-green-400">[200]</span>
                        <span className="text-yellow-400">GET</span>
                        <span className="text-slate-400">/api/v1/user/auth</span>
                        <span className="ml-auto text-slate-500">45ms</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="text-green-400">[200]</span>
                        <span className="text-blue-400">POST</span>
                        <span className="text-slate-400">/api/v1/analytics/stats</span>
                        <span className="ml-auto text-slate-500">120ms</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="text-green-400">[200]</span>
                        <span className="text-yellow-400">GET</span>
                        <span className="text-slate-400">/api/v1/products</span>
                        <span className="ml-auto text-slate-500">85ms</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="text-green-400">[200]</span>
                        <span className="text-yellow-400">GET</span>
                        <span className="text-slate-400">/api/v1/orders/recent</span>
                        <span className="ml-auto text-slate-500">92ms</span>
                    </div>
                    <div className="flex gap-2 border-t border-slate-800 pt-2 mt-2 opacity-50">
                        <span className="text-slate-500 italic">Listening for requests...</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Recent Users List */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-800">New Registered Users (Eloquent)</h3>
                <button className="text-sm text-red-600 hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="text-slate-500 border-b border-slate-100">
                        <tr>
                            <th className="pb-3 pl-2">User</th>
                            <th className="pb-3">Role</th>
                            <th className="pb-3">Status</th>
                            <th className="pb-3 text-right pr-2">Last Login</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {[1, 2, 3].map((u) => (
                            <tr key={u} className="hover:bg-slate-50 transition-colors">
                                <td className="py-3 pl-2">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-slate-200 rounded-full overflow-hidden">
                                            <img src={`https://i.pravatar.cc/100?img=${u + 15}`} alt="User" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-700">User {u}</p>
                                            <p className="text-xs text-slate-400">user{u}@example.com</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-3 text-slate-600">{u === 1 ? 'Admin' : 'Editor'}</td>
                                <td className="py-3">
                                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-100">Active</span>
                                </td>
                                <td className="py-3 text-right pr-2 text-slate-400 font-mono text-xs">2 mins ago</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );

  const AnalyticsView = () => (
    <div className="animate-fade-in space-y-6">
        <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-slate-800">Performance Metrics</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors">
                <Download className="w-4 h-4" /> Export Report
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-indigo-500" /> Traffic Sources
                </h3>
                <div className="space-y-4">
                    {[
                        { label: 'Direct', pct: 45, color: 'bg-indigo-500' },
                        { label: 'Social Media', pct: 30, color: 'bg-purple-500' },
                        { label: 'Organic Search', pct: 15, color: 'bg-pink-500' },
                        { label: 'Referral', pct: 10, color: 'bg-slate-400' },
                    ].map((item) => (
                        <div key={item.label}>
                            <div className="flex justify-between text-sm mb-1 text-slate-600">
                                <span>{item.label}</span>
                                <span className="font-bold">{item.pct}%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className={`h-full ${item.color}`} style={{ width: `${item.pct}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800 mb-6">User Retention</h3>
                <div className="h-48 flex items-end gap-2">
                    {[30, 45, 35, 50, 40, 60, 55, 70, 65, 80].map((h, i) => (
                         <div key={i} className="flex-1 bg-indigo-50 hover:bg-indigo-100 rounded-t transition-colors relative group">
                            <div className="absolute bottom-0 w-full bg-indigo-500 rounded-t transition-all duration-700" style={{ height: `${h}%` }}></div>
                         </div>
                    ))}
                </div>
                <div className="text-center mt-4 text-xs text-slate-400">Weekly Cohort Analysis</div>
            </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Page Speed Insights</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 rounded-lg border border-green-100 text-center">
                    <div className="text-3xl font-bold text-green-600 mb-1">0.8s</div>
                    <div className="text-xs text-green-800 font-medium">LCP (Largest Contentful Paint)</div>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">0.1s</div>
                    <div className="text-xs text-blue-800 font-medium">FID (First Input Delay)</div>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg border border-orange-100 text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-1">0</div>
                    <div className="text-xs text-orange-800 font-medium">CLS (Cumulative Layout Shift)</div>
                </div>
            </div>
        </div>
    </div>
  );

  const CustomersView = () => (
    <div className="animate-fade-in space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-2xl font-bold text-slate-800">Customer Management</h2>
            <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-none">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Search customers..." className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/20 text-sm" />
                </div>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2 text-sm font-medium">
                    <Plus className="w-4 h-4" /> Add New
                </button>
            </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Total Spent</th>
                            <th className="px-6 py-4">Last Order</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {[
                            { name: 'Sarah Connor', email: 'sarah@skynet.com', status: 'Active', spent: '$1,240', last: '2 days ago' },
                            { name: 'John Wick', email: 'john@continental.com', status: 'Active', spent: '$5,600', last: '1 day ago' },
                            { name: 'Ellen Ripley', email: 'ripley@nostromo.space', status: 'Inactive', spent: '$0', last: '3 months ago' },
                            { name: 'Tony Stark', email: 'tony@stark.com', status: 'Active', spent: '$99,000', last: '1 min ago' },
                            { name: 'Bruce Wayne', email: 'bruce@wayne.corp', status: 'Suspended', spent: '$450', last: '1 week ago' },
                        ].map((user, idx) => (
                            <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500 text-xs">
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-700">{user.name}</p>
                                            <p className="text-xs text-slate-400">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                                        user.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 
                                        user.status === 'Inactive' ? 'bg-slate-100 text-slate-500 border-slate-200' :
                                        'bg-red-50 text-red-700 border-red-200'
                                    }`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-mono text-slate-600">{user.spent}</td>
                                <td className="px-6 py-4 text-slate-500">{user.last}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1 text-slate-400 hover:text-blue-600 transition-colors"><Edit className="w-4 h-4" /></button>
                                        <button className="p-1 text-slate-400 hover:text-red-600 transition-colors"><Trash className="w-4 h-4" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="p-4 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
                <span>Showing 5 of 124 customers</span>
                <div className="flex gap-1">
                    <button className="px-3 py-1 border rounded hover:bg-slate-50">Previous</button>
                    <button className="px-3 py-1 border rounded hover:bg-slate-50">Next</button>
                </div>
            </div>
        </div>
    </div>
  );

  const ProductsView = () => (
    <div className="animate-fade-in space-y-6">
        <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-slate-800">Product Inventory</h2>
            <button className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors flex items-center gap-2 text-sm font-medium">
                <Plus className="w-4 h-4" /> Add Product
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><Package className="w-6 h-6" /></div>
                <div>
                    <p className="text-sm text-slate-500">Total Products</p>
                    <p className="text-2xl font-bold text-slate-800">1,240</p>
                </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-red-100 text-red-600 rounded-lg"><Activity className="w-6 h-6" /></div>
                <div>
                    <p className="text-sm text-slate-500">Low Stock</p>
                    <p className="text-2xl font-bold text-slate-800">12</p>
                </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-green-100 text-green-600 rounded-lg"><DollarSign className="w-6 h-6" /></div>
                <div>
                    <p className="text-sm text-slate-500">Avg. Margin</p>
                    <p className="text-2xl font-bold text-slate-800">65%</p>
                </div>
            </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
             <div className="p-4 border-b border-slate-200 flex flex-wrap gap-4">
                <button className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-200">All Products</button>
                <button className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-50">Published</button>
                <button className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-50">Drafts</button>
                <button className="ml-auto flex items-center gap-2 text-sm text-slate-500"><Filter className="w-4 h-4" /> Filter</button>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Product Name</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4">Stock</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {[
                            { name: 'Mechanical Keyboard', cat: 'Electronics', price: '$120.00', stock: 45, status: 'In Stock' },
                            { name: 'Ergonomic Chair', cat: 'Furniture', price: '$350.00', stock: 12, status: 'Low Stock' },
                            { name: 'USB-C Hub', cat: 'Electronics', price: '$45.00', stock: 150, status: 'In Stock' },
                            { name: 'Monitor Arm', cat: 'Accessories', price: '$85.00', stock: 0, status: 'Out of Stock' },
                        ].map((prod, idx) => (
                            <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-slate-800">{prod.name}</td>
                                <td className="px-6 py-4 text-slate-500">{prod.cat}</td>
                                <td className="px-6 py-4 font-mono text-slate-600">{prod.price}</td>
                                <td className="px-6 py-4 text-slate-500">{prod.stock} units</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        prod.status === 'In Stock' ? 'bg-green-100 text-green-700' : 
                                        prod.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-red-100 text-red-700'
                                    }`}>
                                        {prod.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-slate-600"><MoreVertical className="w-4 h-4" /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
        </div>
    </div>
  );

  const SettingsView = () => (
    <div className="animate-fade-in space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">System Settings</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-4">Profile Settings</h3>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center font-bold text-xl text-slate-500">JG</div>
                        <div>
                            <button className="text-sm text-white bg-slate-800 px-3 py-1 rounded-md hover:bg-slate-700 transition-colors mb-1">Change Avatar</button>
                            <p className="text-xs text-slate-400">JPG, GIF or PNG. Max 1MB.</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Display Name</label>
                            <input type="text" defaultValue="Jerry Gecto" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                            <input type="email" defaultValue="jerry@gecto.dev" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-4">Security</h3>
                    <div className="flex items-center justify-between py-3 border-b border-slate-100">
                        <div>
                            <p className="text-sm font-medium text-slate-700">Two-Factor Authentication</p>
                            <p className="text-xs text-slate-500">Add an extra layer of security.</p>
                        </div>
                        <button className="text-green-600"><ToggleLeft className="w-8 h-8 rotate-180" /></button>
                    </div>
                    <div className="flex items-center justify-between py-3">
                        <div>
                            <p className="text-sm font-medium text-slate-700">API Access</p>
                            <p className="text-xs text-slate-500">Allow external apps to access data.</p>
                        </div>
                        <button className="text-slate-300"><ToggleLeft className="w-8 h-8" /></button>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-800">General Configuration</h3>
                        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                            <Save className="w-4 h-4" /> Save Changes
                        </button>
                    </div>
                    
                    <div className="space-y-6">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Site Name</label>
                                <input type="text" defaultValue="LaraAdmin Enterprise" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Support Email</label>
                                <input type="email" defaultValue="support@laraadmin.com" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                            </div>
                         </div>
                         <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Maintenance Mode</label>
                            <div className="p-4 border border-orange-200 bg-orange-50 rounded-lg flex items-start gap-3">
                                <Server className="w-5 h-5 text-orange-600 mt-0.5" />
                                <div>
                                    <p className="text-sm font-bold text-orange-800">System Offline</p>
                                    <p className="text-xs text-orange-700 mt-1">Activate this to prevent users from accessing the site during updates.</p>
                                    <div className="mt-3">
                                        <label className="inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" />
                                            <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                         </div>
                    </div>
                </div>

                <div className="bg-slate-900 text-slate-300 p-6 rounded-xl border border-slate-800 shadow-sm">
                    <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Database className="w-4 h-4" /> Database & Environment</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-mono">
                         <div className="p-3 bg-slate-800 rounded border border-slate-700">
                            <span className="text-slate-500 block mb-1">DB_CONNECTION</span>
                            <span className="text-green-400">mysql</span>
                         </div>
                         <div className="p-3 bg-slate-800 rounded border border-slate-700">
                            <span className="text-slate-500 block mb-1">APP_ENV</span>
                            <span className="text-yellow-400">production</span>
                         </div>
                         <div className="p-3 bg-slate-800 rounded border border-slate-700">
                            <span className="text-slate-500 block mb-1">CACHE_DRIVER</span>
                            <span className="text-blue-400">redis</span>
                         </div>
                         <div className="p-3 bg-slate-800 rounded border border-slate-700">
                            <span className="text-slate-500 block mb-1">QUEUE_CONNECTION</span>
                            <span className="text-purple-400">sqs</span>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );

  // --- Main Render ---

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      {/* Sidebar - Mobile hidden, Desktop fixed */}
      <div className="hidden md:flex flex-col w-64 bg-slate-900 text-white fixed h-full">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-bold">L</div>
          <span className="text-xl font-bold">LaraAdmin</span>
        </div>
        
        {/* Backend Status Widget */}
        <div className="px-6 pb-4">
            <div className="bg-slate-800 rounded-lg p-3 border border-slate-700">
                <div className="flex items-center gap-2 text-xs font-semibold text-green-400 mb-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    System Online
                </div>
                <div className="text-xs text-slate-400 space-y-1">
                    <p className="flex justify-between"><span>Laravel:</span> <span className="text-slate-300">v10.0</span></p>
                    <p className="flex justify-between"><span>PHP:</span> <span className="text-slate-300">v8.2</span></p>
                </div>
            </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <button 
                key={item.name} 
                onClick={() => setActiveView(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                    activeView === item.name 
                    ? 'bg-red-600/10 text-red-500 border border-red-600/20' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
            >
              <item.icon className={`w-5 h-5 ${activeView === item.name ? 'opacity-100' : 'opacity-70'}`} />
              {item.name}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
            <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
                <ArrowLeft className="w-4 h-4" /> Back to Portfolio
            </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:ml-64 min-h-screen flex flex-col">
        {/* Topbar */}
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-full">
                <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-semibold text-slate-800">{activeView}</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex px-3 py-1 bg-slate-100 rounded-full text-xs font-mono text-slate-500 items-center gap-2 border border-slate-200">
                <Database className="w-3 h-3" /> Connection: MySQL
            </div>
            <button className="p-2 text-slate-400 hover:text-red-600 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xs border border-red-200">
                JG
            </div>
          </div>
        </header>

        {/* Dynamic Dashboard Content */}
        <main className="flex-1 p-6 overflow-y-auto">
            {activeView === 'Overview' && <OverviewView />}
            {activeView === 'Analytics' && <AnalyticsView />}
            {activeView === 'Customers' && <CustomersView />}
            {activeView === 'Products' && <ProductsView />}
            {activeView === 'Settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
};

export default DashboardDemo;