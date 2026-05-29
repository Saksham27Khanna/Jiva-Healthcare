import React, { useState } from 'react';
import {
    User, Users, Settings, ClipboardList, Calendar,
    Pill, Truck, Building2, FileText, Key,
    X, Bell, Home, Stethoscope, Syringe, Heart
} from 'lucide-react';

const Sidebar = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const navItems = [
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

    return (
        <>
            {/* Mobile overlay */}
            <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" style={{ display: 'none' }}></div>

            {/* Sidebar */}
            <aside
                className={`fixed left-0 top-0 h-full bg-linear-to-b from-slate-800 to-slate-900 text-white shadow-2xl transition-all duration-300 z-50
          ${isCollapsed ? 'w-20' : 'w-72'}`}
            >


                {/* Logo Section - Top of Sidebar */}
                <div className={`p-6 border-b border-slate-700/50 flex items-center gap-3 ${isCollapsed ? 'justify-center px-2' : ''}`}>
                    <div className="w-10 h-10 bg-linear-to-r from-teal-400 to-emerald-400 rounded-xl flex items-center justify-center shadow-lg shrink-0">
                        <span className="text-white font-bold text-xl">j</span>
                    </div>
                    {!isCollapsed && (
                        <span className="text-xl font-bold bg-linear-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent whitespace-nowrap">
                            jiva™ HEALTH
                        </span>
                    )}
                </div>

                {/* Navigation Items */}
                <nav className="p-2  overflow-y-hidden h-200">
                    {navItems.map((item, idx) => (
                        <a
                            key={idx}
                            href="#"
                            className={`flex items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200 group
                ${isCollapsed ? 'justify-center px-2' : ''}
                ${item.active
                                    ? 'bg-linear-to-r from-teal-500/20 to-emerald-500/20 text-teal-300 border-l-4 border-teal-400'
                                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                                }`}
                            title={isCollapsed ? item.name : ''}
                        >
                            <span className={`${item.active ? 'text-teal-400' : 'text-slate-400 group-hover:text-white'} shrink-0`}>
                                {item.icon}
                            </span>
                            {!isCollapsed && <span className="text-sm font-medium">{item.name}</span>}
                        </a>
                    ))}
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;