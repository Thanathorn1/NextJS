import "../styles/globals.css";
import Navbar from "../components/Navbar";


export const metadata = {
title: "TCAS69 Portfolio",
description: "Portfolio form for TCAS69",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="th">
<body className="bg-gray-50 min-h-screen">
<Navbar />
<main className="p-6">{children}</main>
</body>
</html>
);
}