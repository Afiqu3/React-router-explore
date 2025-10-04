import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import React from 'react';

const Footer = () => {
    return (
        <div className='bg-black'>
            <div className='max-w-7xl mx-auto text-white px-20 pt-20 pb-7.5'>
            <div className='grid sm:grid-cols-5 grid-cols-1 gap-4 border-b-1 border-gray-700 pb-4'>
                <div>
                    <h3 className='text-xl font-bold mb-3'>Green Earth</h3>
                    <p className='text-sm text-[#a1a1aa]'>Green Earth is a global tree plantation initiative dedicated to fighting climate change. </p>
                </div>
                <div>
                    <h3 className='text-xl font-bold mb-3'>Company</h3>
                    <ul className='text-sm text-[#a1a1aa] space-y-2'>
                        <li>About Us</li>
                        <li>Our Mission</li>
                        <li>Contact Saled</li>
                    </ul>
                </div>
                <div>
                     <h3 className='text-xl font-bold mb-3'>Services</h3>
                    <ul className='text-sm text-[#a1a1aa] space-y-2'>
                        <li>Products & Services</li>
                        <li>Customer Stories</li>
                        <li>Download Apps</li>
                    </ul>
                </div>
                <div>
                    <h3 className='text-xl font-bold mb-3'>Information</h3>
                    <ul className='text-sm text-[#a1a1aa] space-y-2'>
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                        <li>Join Us</li>
                    </ul>
                </div>
                <div>
                    <h3 className='text-xl font-bold mb-3'>Social Links</h3>
                    <ul className='text-sm text-[#a1a1aa] space-y-2'>
                        <li className='flex items-center'><Twitter className='bg-white rounded-full mr-2 text-black'></Twitter>Green Earth System</li>
                        <li className='flex items-center'><Facebook className='bg-white rounded-full mr-2 text-black'></Facebook>Green Earth System</li>
                        <li className='flex items-center'><Instagram className='bg-white rounded-full mr-2 text-black'></Instagram>Green Earth System</li>
                        <li className='flex items-center'><Linkedin className='bg-white rounded-full mr-2 text-black w-5 h-5'></Linkedin>Green Earth System</li>
                    </ul>
                </div>
            </div>
            <div className='text-center text-xs mt-3'>
                <p>© 2025 Green Earth System. All rights reserved.</p>
            </div>
        </div>
        </div>
    );
};

export default Footer;