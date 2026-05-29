import React, { useState } from 'react';
import {
    Search, Users, Star, UserX, Heart,
    ChevronDown, Eye, Edit, ArrowUpRight,
    Mail, Phone, Calendar, Briefcase, Clock,
    Menu, X, Home, Building2, ClipboardList,
    Pill, Truck, FileText, Key, Settings, Stethoscope, Syringe,
    MoreHorizontal
} from 'lucide-react';

const UserManagementDashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [roleFilter, setRoleFilter] = useState('all');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const sidebarItems = [
        { name: 'Dashboard', icon: <Home size={20} />, active: false },
        { name: 'Organization', icon: <Building2 size={20} />, active: false },
        { name: 'User Management', icon: <Users size={20} />, active: true },
        { name: 'Services', icon: <ClipboardList size={20} />, active: false },
        { name: 'Consultation', icon: <Stethoscope size={20} />, active: false },
        { name: 'Lab test Booking', icon: <Syringe size={20} />, active: false },
        { name: 'Medicine Orders', icon: <Pill size={20} />, active: false },
        { name: 'Ambulance booking', icon: <Truck size={20} />, active: false },
        { name: 'Vendor & Partners', icon: <Building2 size={20} />, active: false },
        { name: 'Report', icon: <FileText size={20} />, active: false },
        { name: 'User Access', icon: <Key size={20} />, active: false },
        { name: 'Setting', icon: <Settings size={20} />, active: false },
    ];

    const stats = [
        { label: 'Total User', value: '6', icon: <Users size={24} />, bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
        { label: 'Prime User', value: '5', icon: <Star size={24} />, bgColor: 'bg-amber-50', textColor: 'text-amber-600' },
        { label: 'Non-Prime User', value: '10', icon: <UserX size={24} />, bgColor: 'bg-gray-50', textColor: 'text-gray-600' },
        { label: 'Total Family members', value: '49', icon: <Heart size={24} />, bgColor: 'bg-rose-50', textColor: 'text-rose-600' },
    ];

    const users = [
        {
            id: 1,
            name: 'EVA LOPEZ',
            role: 'Patient',
            status: 'Active',
            userType: 'Normal User',
            email: 'eva.lopez@email.com',
            phone: '+1 (555) 555-5555',
            joined: '2025-07-18',
            lastActive: '2026-03-21',
            appointments: 8,
        },
        {
            id: 2,
            name: 'Cecilia Smith',
            role: 'Patient',
            status: 'Inactive',
            userType: 'Normal User',
            email: 'cecilia.smith@email.com',
            phone: '+1 (555) 333-3333',
            joined: '2024-05-22',
            lastActive: '2025-12-30',
            appointments: 5,
        },
        {
            id: 3,
            name: 'David Kim',
            role: 'Nurse',
            status: 'Active',
            userType: 'Support Staff',
            email: 'david.kim@hospital.org',
            phone: '+1 (555) 444-4444',
            joined: '2022-11-03',
            lastActive: '2026-03-22',
            appointments: 30,
        },
        {
            id: 4,
            name: 'Sarah Johnson',
            role: 'Patient',
            status: 'Active',
            userType: 'Prime User',
            email: 'sarah.j@email.com',
            phone: '+1 (555) 777-7777',
            joined: '2025-01-15',
            lastActive: '2026-04-01',
            appointments: 12,
        },
        {
            id: 5,
            name: 'Michael Chen',
            role: 'Doctor',
            status: 'Active',
            userType: 'Support Staff',
            email: 'michael.chen@hospital.org',
            phone: '+1 (555) 888-8888',
            joined: '2021-08-20',
            lastActive: '2026-04-02',
            appointments: 45,
        },
        {
            id: 6,
            name: 'Lisa Wang',
            role: 'Patient',
            status: 'Inactive',
            userType: 'Normal User',
            email: 'lisa.wang@email.com',
            phone: '+1 (555) 999-9999',
            joined: '2024-12-10',
            lastActive: '2026-02-14',
            appointments: 3,
        },
    ];

    const statusOptions = [
        { value: 'all', label: 'All Status' },
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
    ];

    const roleOptions = [
        { value: 'all', label: 'All Status' },
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: '13-17 years', label: '13-17 years' },
        { value: '18-35 years', label: '18-35 years' },
        { value: '36-59 years', label: '36-59 years' },
        { value: '60+', label: '60+ years' },

    ];

    const filteredUsers = users.filter((user) => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.role.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
        const matchesRole = roleFilter === 'all' || user.role === roleFilter;
        return matchesSearch && matchesStatus && matchesRole;
    });

    const getStatusBadge = (status) => {
        return status === 'Active'
            ? <span className="px-2 py-1 text-xs font-medium rounded-full bg-emerald-100 text-emerald-700">Active</span>
            : <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-700">Inactive</span>;
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className={`fixed lg:relative z-40 w-72 bg-linear-to-b from-slate-800 to-slate-900 text-white h-full transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <div className="p-6 border-b border-slate-700/50">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-linear-to-r from-teal-400 to-emerald-400 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">j</span>
                            </div>
                            <span className="text-xl font-bold bg-linear-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                                jiva™ HEALTH
                            </span>
                        </div>
                        <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-lg hover:bg-slate-700">
                            <X size={20} />
                        </button>
                    </div>
                </div>

                <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100%-80px)]">
                    {sidebarItems.map((item, idx) => (
                        <a
                            key={idx}
                            href="#"
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${item.active
                                ? 'bg-linear-to-r from-teal-500/20 to-emerald-500/20 text-teal-300 border-l-4 border-teal-400'
                                : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                                }`}
                        >
                            <span className={item.active ? 'text-teal-400' : 'text-slate-400 group-hover:text-white'}>
                                {item.icon}
                            </span>
                            <span className="text-sm font-medium">{item.name}</span>
                        </a>
                    ))}
                </nav>
            </aside>

            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
            )}

            {/* Main Content */}
            <div className="flex-1 min-w-0 overflow-x-hidden">
                {/* Mobile menu button */}
                <div className="lg:hidden fixed top-4 left-4 z-20">
                    <button onClick={() => setSidebarOpen(true)} className="p-2 bg-white rounded-lg shadow-md">
                        <Menu size={22} />
                    </button>
                </div>

                {/* Hero Section with Stats Cards */}
                <div className="bg-white border-b border-gray-200">
                    <div className="px-4 sm:px-6 lg:px-8 py-6">
                        {/* 4 Fixed Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-gray-500 font-medium mb-1">{stat.label}</p>
                                            <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                                        </div>
                                        <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center ${stat.textColor}`}>
                                            {stat.icon}
                                        </div>
                                    </div>
                                    <div className="mt-3 flex items-center gap-1 text-xs text-green-600">
                                        <ArrowUpRight size={14} />
                                        <span>+12% from last month</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Search Bar and Filters */}
                        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                            <div className="relative flex-1 max-w-2xl">
                                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search by patient, doctor, or specialty..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all bg-gray-50"
                                />
                            </div>

                            <div className="flex gap-3">
                                <div className="relative">
                                    <select
                                        value={roleFilter}
                                        onChange={(e) => setRoleFilter(e.target.value)}
                                        className="appearance-none pl-4 pr-10 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 bg-gray-50 text-gray-700 cursor-pointer"
                                    >
                                        {roleOptions.map((option) => (
                                            <option key={option.value} value={option.value}>{option.label}</option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                                </div>

                                <div className="relative">
                                    <select
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                        className="appearance-none pl-4 pr-10 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 bg-gray-50 text-gray-700 cursor-pointer"
                                    >
                                        {statusOptions.map((option) => (
                                            <option key={option.value} value={option.value}>{option.label}</option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Users Table Section - Rows Format */}
                <div className="px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-800">Users List</h2>
                        <p className="text-sm text-gray-500">{filteredUsers.length} users found</p>
                    </div>

                    {/* Table View */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                        {/* Table Header */}
                        <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            <div className="col-span-2">User</div>
                            <div className="col-span-2">Contact</div>
                            <div className="col-span-2">Role & Status</div>
                            <div className="col-span-2">Joined Details</div>
                            <div className="col-span-2 text-center">Appointments</div>
                            <div className="col-span-2 text-right">Actions</div>
                        </div>

                        {/* Table Rows */}
                        <div className="divide-y divide-gray-100">
                            {filteredUsers.map((user) => (
                                <div key={user.id} className="grid grid-cols-1 lg:grid-cols-12 gap-4 px-6 py-5 hover:bg-gray-50 transition-colors">
                                    {/* User Info */}
                                    <div className="lg:col-span-2 flex items-center gap-3">
                                        <div className="w-10 h-10 bg-linear-to-r from-teal-400 to-emerald-400 rounded-xl flex items-center justify-center text-white font-bold shrink-0">
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-800">{user.name}</p>
                                            <p className="text-xs text-gray-400">{user.userType}</p>
                                        </div>
                                    </div>

                                    {/* Contact */}
                                    <div className="lg:col-span-2">
                                        <div className="flex items-center gap-2 text-sm">
                                            <Mail size={14} className="text-gray-400 shrink-0" />
                                            <span className="text-gray-600 truncate">{user.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm mt-1">
                                            <Phone size={14} className="text-gray-400 shrink-0" />
                                            <span className="text-gray-600">{user.phone}</span>
                                        </div>
                                    </div>

                                    {/* Role & Status */}
                                    <div className="lg:col-span-2">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700">{user.role}</span>
                                            {getStatusBadge(user.status)}
                                        </div>
                                    </div>

                                    {/* Joined Details */}
                                    <div className="lg:col-span-2">
                                        <div className="flex items-center gap-2 text-sm">
                                            <Calendar size={14} className="text-gray-400" />
                                            <span className="text-gray-600">Joined: {user.joined}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm mt-1">
                                            <Clock size={14} className="text-gray-400" />
                                            <span className="text-gray-600">Last: {user.lastActive}</span>
                                        </div>
                                    </div>

                                    {/* Appointments */}
                                    <div className="lg:col-span-2">
                                        <div className="flex items-center gap-2">
                                            <Briefcase size={18} className="text-teal-500" />
                                            <div>
                                                <p className="text-xl font-bold text-gray-800">{user.appointments}</p>
                                                <p className="text-xs text-gray-400">Total</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="lg:col-span-2 flex items-center justify-start lg:justify-end gap-2">
                                        <button className="px-3 py-1.5 text-xs font-medium text-amber-600 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors flex items-center gap-1">
                                            <Star size={12} /> Upgrade
                                        </button>
                                        <button className="p-1.5 text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                                            <Eye size={16} />
                                            View
                                        </button>
                                        <button className="p-1.5 text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                                            <Edit size={16} />
                                            Edit
                                        </button>
                                        <button className="p-1.5 text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors lg:hidden">
                                            <MoreHorizontal size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Empty State */}
                        {filteredUsers.length === 0 && (
                            <div className="text-center py-16">
                                <Users size={48} className="text-gray-300 mx-auto mb-3" />
                                <p className="text-gray-500">No users found matching your criteria</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserManagementDashboard;