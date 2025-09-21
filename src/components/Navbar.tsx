"use client";


import Link from "next/link";


export default function Navbar() {
return (
<nav className="bg-green-700 text-white py-3">
<div className="max-w-6xl mx-auto flex items-center justify-between px-4">
<div className="font-bold">TCAS69</div>
<div className="flex gap-4">
<Link href="/" className="hover:underline">Home</Link>
<Link href="/about" className="hover:underline">About</Link>
<Link href="/contact" className="hover:underline">Contact</Link>
<Link href="/form" className="hover:underline">Form</Link>
<Link href="/teacher" className="hover:underline">Teacher</Link>
</div>
</div>
</nav>
);
}