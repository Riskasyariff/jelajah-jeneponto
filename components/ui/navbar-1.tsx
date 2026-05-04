"use client"

import * as React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Menu, X, Compass } from "lucide-react"

const navLinks = [
    { label: "Destinasi", href: "/#destinasi" },
    { label: "Sejarah", href: "/#sejarah" },
    { label: "Budaya", href: "/#budaya" },
    { label: "Jelajahi", href: "/#cta" },
]

const Navbar1 = () => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => setIsOpen(!isOpen)

    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center w-full py-4 px-4">
            <div className="flex items-center justify-between px-6 py-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg w-full max-w-3xl relative z-10">
                {/* Logo */}
                <a href="/#hero" className="flex items-center gap-2">
                    <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        whileHover={{ rotate: 10 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Compass className="size-7 text-jeneponto-emerald" />
                    </motion.div>
                    <span className="font-heading text-lg font-bold text-jeneponto-deep-green">
                        Jelajah <span className="text-jeneponto-emerald">Jeneponto</span>
                    </span>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-6">
                    {navLinks.map((item) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <a
                                href={item.href}
                                className="text-sm text-gray-700 hover:text-jeneponto-emerald transition-colors font-medium"
                            >
                                {item.label}
                            </a>
                        </motion.div>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <motion.button className="md:hidden flex items-center" onClick={toggleMenu} whileTap={{ scale: 0.9 }}>
                    <Menu className="h-6 w-6 text-gray-900" />
                </motion.button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed inset-0 bg-white z-50 pt-24 px-6 md:hidden"
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    >
                        <motion.button
                            className="absolute top-6 right-6 p-2"
                            onClick={toggleMenu}
                            whileTap={{ scale: 0.9 }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <X className="h-6 w-6 text-gray-900" />
                        </motion.button>
                        <div className="flex flex-col space-y-6">
                            {navLinks.map((item, i) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 + 0.1 }}
                                    exit={{ opacity: 0, x: 20 }}
                                >
                                    <a
                                        href={item.href}
                                        className="text-base text-gray-900 font-medium hover:text-jeneponto-emerald transition-colors"
                                        onClick={toggleMenu}
                                    >
                                        {item.label}
                                    </a>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}


export { Navbar1 }
