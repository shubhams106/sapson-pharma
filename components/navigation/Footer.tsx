import React from "react";
import Image from "next/image";
import { Instagram, Facebook } from "lucide-react";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="w-full bg-gray-800 dark:bg-dark-100 text-gray-300 px-6 py-4">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

                {/* Left: Logo */}
                <div className="flex items-center">
                    <Image
                        src="/images/Sapson-logo.png"
                        width={150}
                        height={150}
                        alt="Sapson Logo"
                        priority
                    />
                </div>

                {/* Center: Navigation */}
                <nav className="flex gap-6 text-sm font-medium">
                    <Link href="/" className="hover:text-white transition">
                        Gallery
                    </Link>
                    <Link href="/ask-query" className="hover:text-white transition">
                        Get a Quote
                    </Link>
                    <Link href="/products" className="hover:text-white transition">
                        Products
                    </Link>

                </nav>

                {/* Right: Social */}
                <div className="flex items-center gap-3 text-sm">
                    <span className="text-gray-400">Follow us:</span>

                    <a href="#" className="hover:text-white transition">
                        <Instagram size={18} />
                    </a>

                    <a href="#" className="hover:text-white transition">
                        <Facebook size={18} />
                    </a>
                </div>

            </div>
        </footer>
    );
};

export default Footer;