import Container from "../Container/Container.jsx";
import React, { useRef, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from "react-router-dom";
import { logoutUser, logoutAdmin } from '../../store/authSlice.js';
import { Menu, X } from "lucide-react";

export default function Header() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const authStatus = useSelector((state) => state.auth.status);
    const isAdmin = useSelector((state) => state.auth.isAdmin);

    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const headerRef = useRef(null);

    // ✅ Set CSS var for header height (used for layout offsets)
    useEffect(() => {
        const setHeaderHeight = () => {
            if (headerRef.current) {
                document.documentElement.style.setProperty('--header-height', `${headerRef.current.offsetHeight}px`);
            }
        };
        setHeaderHeight();
        window.addEventListener('resize', setHeaderHeight);
        return () => window.removeEventListener('resize', setHeaderHeight);
    }, []);

    // ✅ Track scroll position for background change
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // ✅ Logout Handler (combined from LogoutBtn)
    const handleLogout = async () => {
        try {
            const endpoint = isAdmin ? '/api/v1/admin/logout' : '/api/v1/users/logout';
            const response = await fetch(endpoint, { method: 'POST' });
            const result = await response.json();

            if (result?.success) {
                if (isAdmin) dispatch(logoutAdmin());
                else dispatch(logoutUser());
                navigate('/');
            } else {
                console.error("Logout failed:", result?.message);
            }
        } catch (error) {
            console.error("Logout request error:", error);
        }
    };

    // ✅ Navigation items configuration
    const navItems = [
        { name: 'Home', slug: isAdmin ? '/admin-dashboard/admin-panel' : '/', active: true },
        { name: 'Login', slug: '/login', active: !authStatus },
        { name: 'Sign Up', slug: '/register', active: !authStatus },
        { name: 'Admin', slug: '/admin', active: !authStatus }
    ];

    return (
        <header
            ref={headerRef}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 
                ${scrolled
                    ? 'bg-white/90 backdrop-blur-md shadow-lg'
                    : 'bg-gradient-to-r from-orange-500 to-orange-400 shadow-md'}
            `}
        >
            {/* Accessibility Skip Link */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only absolute left-2 top-2 bg-orange-500 text-white px-3 py-1 rounded z-50"
            >
                Skip to main content
            </a>

            <Container>
                <nav className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4">
                    {/* LOGO */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2 group select-none">
                            <div
                                className={`transition-all duration-500 text-2xl md:text-3xl font-extrabold tracking-tight ${
                                    scrolled ? 'text-orange-500' : 'text-white'
                                }`}
                            >
                                Yatra
                                <span
                                    className={`transition-all duration-500 ${
                                        scrolled ? 'text-orange-400' : 'text-orange-100'
                                    }`}
                                >
                                    Express
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* DESKTOP NAVIGATION */}
                    <ul className="hidden md:flex items-center gap-x-4 lg:gap-x-6">
                        {navItems.map(
                            (item) =>
                                item.active && (
                                    <li key={item.name}>
                                        <button
                                            onClick={() => navigate(item.slug)}
                                            className={`relative overflow-hidden group px-5 py-2.5 text-base lg:text-lg font-semibold rounded-full transition-all duration-300 ${
                                                scrolled
                                                    ? 'text-orange-500 hover:text-white hover:shadow-md'
                                                    : 'text-white hover:text-white hover:shadow-lg'
                                            }`}
                                        >
                                            <span className="relative z-10">{item.name}</span>
                                            <span className="absolute inset-0 bg-orange-500 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 ease-in-out"></span>
                                        </button>
                                    </li>
                                )
                        )}

                        {/* PROFILE + LOGOUT (if logged in) */}
                        {authStatus && (
                            <>
                                {!isAdmin && (
                                    <li>
                                        <button
                                            onClick={() => navigate('/profile')}
                                            className={`relative overflow-hidden group px-5 py-2.5 text-base lg:text-lg font-semibold rounded-full transition-all duration-300 ${
                                                scrolled
                                                    ? 'text-orange-500 hover:text-white'
                                                    : 'text-white hover:text-white'
                                            }`}
                                        >
                                            <span className="relative z-10">Profile</span>
                                            <span className="absolute inset-0 bg-orange-500 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300 ease-in-out"></span>
                                        </button>
                                    </li>
                                )}
                                <li>
                                    <button
                                        onClick={handleLogout}
                                        className={`px-5 py-2.5 text-base lg:text-lg font-semibold rounded-full transition-all duration-300 ${
                                            scrolled
                                                ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-md hover:shadow-lg'
                                                : 'bg-white/20 text-white hover:bg-white hover:text-orange-600 shadow-md'
                                        }`}
                                    >
                                        Logout
                                    </button>
                                </li>
                            </>
                        )}
                    </ul>

                    {/* MOBILE MENU ICON */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className={`md:hidden focus:outline-none transition-colors ${
                            scrolled ? 'text-orange-500' : 'text-white'
                        }`}
                    >
                        {menuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </nav>

                {/* MOBILE MENU */}
                {menuOpen && (
                    <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-md px-6 py-4 space-y-3">
                        {navItems.map(
                            (item) =>
                                item.active && (
                                    <button
                                        key={item.name}
                                        onClick={() => {
                                            navigate(item.slug);
                                            setMenuOpen(false);
                                        }}
                                        className="block w-full text-left py-2 text-lg font-medium text-gray-700 hover:text-orange-500 transition-colors duration-200"
                                    >
                                        {item.name}
                                    </button>
                                )
                        )}

                        {authStatus && !isAdmin && (
                            <button
                                onClick={() => {
                                    navigate('/profile');
                                    setMenuOpen(false);
                                }}
                                className="block w-full text-left py-2 text-lg font-medium text-gray-700 hover:text-orange-500 transition-colors duration-200"
                            >
                                Profile
                            </button>
                        )}

                        {authStatus && (
                            <button
                                onClick={() => {
                                    handleLogout();
                                    setMenuOpen(false);
                                }}
                                className="block w-full text-left py-2 mt-2 text-lg font-medium text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-lg transition-all duration-200"
                            >
                                Logout
                            </button>
                        )}
                    </div>
                )}
            </Container>
        </header>
    );
}
