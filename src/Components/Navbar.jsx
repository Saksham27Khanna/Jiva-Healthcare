import React from 'react';
import { Search, Bell, UserCircle, Menu, Moon } from 'lucide-react';

const Navbar = () => {
    return (
        <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
            <div className="px-4 lg:px-8 py-3">
                <div className="flex items-center justify-between">
                    {/* Logo and Menu Button */}
                    <div className="flex items-center gap-3">
                        <button className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
                            <Menu size={22} />
                        </button>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-linear-to-r from-teal-400 to-emerald-400 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">J</span>
                            </div>
                            <span className="text-xl font-bold bg-linear-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                                jiva™ HEALTH
                            </span>
                        </div>
                    </div>

                    {/* Search Bar - Desktop */}
                    <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all bg-gray-50"
                            />
                        </div>
                    </div>

                    {/* Right Icons */}
                    <div className="flex items-center gap-3">
                        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <Moon size={22} className="text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
                            <Bell size={20} className="text-gray-600" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <UserCircle size={22} className="text-gray-600" />
                        </button>
                    </div>
                </div>

                {/* Search Bar - Mobile */}
                <div className="lg:hidden mt-3">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all bg-gray-50"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;