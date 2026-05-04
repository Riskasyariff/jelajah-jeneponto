"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Compass, LayoutDashboard, MessageSquare, MapPin, Image, Settings, HelpCircle, LogOut } from "lucide-react";
import { toast } from "sonner";

type MenuItem = { name: string; href: string; icon?: React.ReactNode };

const API_BASE = "http://localhost:8081";

const Menu = ({ children, items }: { children: React.ReactNode; items: MenuItem[] }) => {
    const [isOpened, setIsOpened] = useState(false);

    return (
        <div>
            <button
                className="w-full flex items-center justify-between text-gray-600 p-2 rounded-lg hover:bg-gray-50 active:bg-gray-100 duration-150"
                onClick={() => setIsOpened((v) => !v)}
                aria-expanded={isOpened}
                aria-controls="submenu"
            >
                <div className="flex items-center gap-x-2">{children}</div>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className={`w-5 h-5 duration-150 ${isOpened ? "rotate-180" : ""}`}
                    aria-hidden="true"
                >
                    <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>

            {isOpened && (
                <ul id="submenu" className="mx-4 px-2 border-l text-sm font-medium">
                    {items.map((item, idx) => (
                        <li key={idx}>
                            <Link
                                href={item.href}
                                className="flex items-center gap-x-2 text-gray-600 p-2 rounded-lg hover:bg-gray-50 active:bg-gray-100 duration-150"
                            >
                                {item.icon ? <div className="text-gray-500">{item.icon}</div> : null}
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

// Dynamic Menu yang fetch items dari API
const DynamicMenu = ({ children, staticItems }: { children: React.ReactNode; staticItems: MenuItem[] }) => {
    const [isOpened, setIsOpened] = useState(false);
    const [dynamicItems, setDynamicItems] = useState<MenuItem[]>([]);

    const fetchDestinations = useCallback(async () => {
        try {
            const res = await fetch(`${API_BASE}/api/destinations`);
            const data = await res.json();
            if (res.ok && data.data) {
                const items: MenuItem[] = data.data.map((d: { name: string; slug: string }) => ({
                    name: d.name,
                    href: `/admin/destinasi/${d.slug}`,
                }));
                setDynamicItems(items);
            }
        } catch {
            // Silent fail
        }
    }, []);

    useEffect(() => {
        fetchDestinations();
    }, [fetchDestinations]);

    const allItems = [...staticItems, ...dynamicItems];

    return (
        <div>
            <button
                className="w-full flex items-center justify-between text-gray-600 p-2 rounded-lg hover:bg-gray-50 active:bg-gray-100 duration-150"
                onClick={() => setIsOpened((v) => !v)}
                aria-expanded={isOpened}
            >
                <div className="flex items-center gap-x-2">{children}</div>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className={`w-5 h-5 duration-150 ${isOpened ? "rotate-180" : ""}`}
                    aria-hidden="true"
                >
                    <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>

            {isOpened && (
                <ul className="mx-4 px-2 border-l text-sm font-medium">
                    {allItems.map((item, idx) => (
                        <li key={idx}>
                            <Link
                                href={item.href}
                                className="flex items-center gap-x-2 text-gray-600 p-2 rounded-lg hover:bg-gray-50 active:bg-gray-100 duration-150"
                            >
                                {item.icon ? <div className="text-gray-500">{item.icon}</div> : null}
                                <span className="truncate">{item.name}</span>
                            </Link>
                        </li>
                    ))}
                    {dynamicItems.length === 0 && (
                        <li className="p-2 text-xs text-gray-400 italic">Belum ada destinasi</li>
                    )}
                </ul>
            )}
        </div>
    );
};

interface AdminSidebarProps {
    adminName: string;
    onLogout: () => void;
}

const AdminSidebar = ({ adminName, onLogout }: AdminSidebarProps) => {
    const navigation: MenuItem[] = [
        {
            href: "/admin/dashboard",
            name: "Galeri Budaya",
            icon: <LayoutDashboard className="w-5 h-5" />,
        },
        {
            href: "/admin/dashboard",
            name: "Galeri Sejarah",
            icon: <Image className="w-5 h-5" />,
        },
        {
            href: "/admin/galeri",
            name: "Galeri Foto Hero Section",
            icon: <Image className="w-5 h-5" />,
        },
    ];

    const navsFooter: MenuItem[] = [
        {
            href: "#",
            name: "Bantuan",
            icon: <HelpCircle className="w-5 h-5" />,
        },
        {
            href: "#",
            name: "Pengaturan",
            icon: <Settings className="w-5 h-5" />,
        },
    ];

    const nestedNav: MenuItem[] = [
        { name: "Testimoni Baru", href: "/admin/dashboard" },
        { name: "Sudah Disetujui", href: "/admin/dashboard" },
        { name: "Ditolak", href: "/admin/dashboard" },
    ];

    // Static items for destination sub-menu
    const destStaticItems: MenuItem[] = [
        { name: "Semua Destinasi", href: "/admin/destinasi" },
    ];

    const profileRef = useRef<HTMLButtonElement | null>(null);
    const [isProfileActive, setIsProfileActive] = useState(false);

    useEffect(() => {
        const handleProfile = (e: MouseEvent) => {
            if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
                setIsProfileActive(false);
            }
        };
        document.addEventListener("click", handleProfile);
        return () => document.removeEventListener("click", handleProfile);
    }, []);

    return (
        <nav className="fixed top-0 left-0 w-full h-full border-r bg-white space-y-8 sm:w-80 z-40 hidden md:block">
            <div className="flex flex-col h-full px-4">
                {/* Header Profile */}
                <div className="h-20 flex items-center pl-2">
                    <div className="w-full flex items-center gap-x-4">
                        <div className="w-10 h-10 rounded-full bg-jeneponto-emerald text-white flex items-center justify-center font-bold text-lg shrink-0">
                            {adminName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <span className="block text-gray-700 text-sm font-semibold">{adminName}</span>
                            <span className="block mt-px text-gray-600 text-xs">Superadmin</span>
                        </div>

                        <div className="relative flex-1 text-right">
                            <button
                                ref={profileRef}
                                className="p-1.5 rounded-md text-gray-500 hover:bg-gray-50 active:bg-gray-100"
                                onClick={() => setIsProfileActive((v) => !v)}
                                aria-haspopup="menu"
                                aria-expanded={isProfileActive}
                                aria-controls="profile-menu"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    className="w-5 h-5"
                                    aria-hidden="true"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 3a.75.75 0 01.55.24l3.25 3.5a.75.75 0 11-1.1 1.02L10 4.852 7.3 7.76a.75.75 0 01-1.1-1.02l3.25-3.5A.75.75 0 0110 3zm-3.76 9.2a.75.75 0 011.06.04l2.7 2.908 2.7-2.908a.75.75 0 111.1 1.02l-3.25 3.5a.75.75 0 01-1.1 0l-3.25-3.5a.75.75 0 01.04-1.06z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>

                            {isProfileActive && (
                                <div
                                    id="profile-menu"
                                    role="menu"
                                    className="absolute z-10 top-12 right-0 w-64 rounded-lg bg-white shadow-md border text-sm text-gray-600"
                                >
                                    <div className="p-2 text-left">
                                        <span className="block text-gray-500/80 p-2">{adminName}@jeneponto.id</span>
                                        <Link
                                            href="/"
                                            className="block w-full p-2 text-left rounded-md hover:bg-gray-50 active:bg-gray-100 duration-150"
                                            role="menuitem"
                                        >
                                            Ke Halaman Utama
                                        </Link>
                                        <button
                                            className="block w-full p-2 text-left rounded-md hover:bg-gray-50 active:bg-gray-100 duration-150 text-red-500"
                                            onClick={onLogout}
                                        >
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Brand */}
                <div className="px-2 pb-4 border-b mb-2">
                    <Link href="/" className="flex items-center gap-2 group">
                        <Compass className="w-5 h-5 text-jeneponto-emerald group-hover:rotate-12 transition-transform" />
                        <span className="font-heading text-lg font-bold text-gray-800">
                            Jelajah <span className="text-jeneponto-emerald">Jeneponto</span>
                        </span>
                    </Link>
                    <p className="text-xs text-gray-400 mt-1 pl-7">Admin Control Panel</p>
                </div>

                {/* Nav Menu */}
                <div className="overflow-auto flex-1">
                    <ul className="text-sm font-medium flex-1">
                        {navigation.map((item, idx) => (
                            <li key={idx}>
                                <Link
                                    href={item.href}
                                    className="flex items-center gap-x-2 text-gray-600 p-2 rounded-lg hover:bg-gray-50 active:bg-gray-100 duration-150"
                                >
                                    <div className="text-gray-500">{item.icon}</div>
                                    {item.name}
                                </Link>
                            </li>
                        ))}

                        {/* Manajemen Destinasi — expandable with dynamic sub-items */}
                        <li>
                            <DynamicMenu staticItems={destStaticItems}>
                                <MapPin className="w-5 h-5 text-gray-500" />
                                Manajemen Destinasi
                            </DynamicMenu>
                        </li>

                        {/* Filter Ulasan */}
                        <li>
                            <Menu items={nestedNav}>
                                <MessageSquare className="w-5 h-5 text-gray-500" />
                                Filter Ulasan
                            </Menu>
                        </li>
                    </ul>

                    <div className="pt-2 mt-2 border-t">
                        <ul className="text-sm font-medium">
                            {navsFooter.map((item, idx) => (
                                <li key={idx}>
                                    <Link
                                        href={item.href}
                                        className="flex items-center gap-x-2 text-gray-600 p-2 rounded-lg hover:bg-gray-50 active:bg-gray-100 duration-150"
                                    >
                                        <div className="text-gray-500">{item.icon}</div>
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <button
                                    onClick={onLogout}
                                    className="flex items-center gap-x-2 text-red-500 p-2 rounded-lg hover:bg-red-50 active:bg-red-100 duration-150 w-full"
                                >
                                    <LogOut className="w-5 h-5" />
                                    Logout
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default AdminSidebar;
