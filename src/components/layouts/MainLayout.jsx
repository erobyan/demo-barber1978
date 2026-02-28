import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-barber-black">
            <Navbar />
            <main className="flex-grow pt-20"> {/* pt-20 to offset fixed navbar */}
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
