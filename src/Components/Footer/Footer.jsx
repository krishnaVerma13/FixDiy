import React from "react";
// Import Font Awesome icons
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons';

const footerData = {
    address: {
        name: "Fix Diy",
        street: "Shop No 10, Bhavishya India Tower, Gaur City 2, Infront Of 10th Ave., Sector 16C, Greater Noida West",
        pincode: "Pincode - 201318",
        email: "FixDiy@09.in",
        gstin: "GSTIN: 09ABBFP1931A1ZR",
        refundInfo: "All online refunds are processed within 7 working days."
    },
    quickLinks: [
        {info:"Home", url:"/"},
        {info:"About Us", url:"/about"},
        {info:"Contact", url:"/contact"},
        {info:"Help Center", url:"/comming_soon"},
    ],
    information: [
        {info:"Shipping", url:"/shipping"},
        {info:"Cancellation", url:"/cancellation"},
        {info:"Privacy", url:"/privacy_policy"},
        {info:"Return Policy", url:"/return_policy"},
        {info:"Terms & Conditions", url:"/terms_and_condition"}
    ],
       
    socialLinks: [
        { icon: faFacebook, url: "https://www.facebook.com/Pawsitive2510" },
        { icon: faInstagram, url: "https://www.instagram.com/pawsitivepetcare._/" },
        { icon: faTwitter, url: "#" }
    ]
};

export default function Widget() {
    return (
        <footer className="bg-[#212020] text-white p-8 md:p-16 rounded-t-lg">
            <div className="container mx-auto ">
                <div className="flex flex-col md:flex-row justify-between mb-6 space-y-8 md:space-y-0 md:space-x-16">
                    {/* Address Section */}
                    <div className="flex-1 text-sm font-thin">
                        <h2 className="text-4xl font-bold mb-3 font-sen">{footerData.address.name}</h2>
                        <p className="mb-1 font-sen">{footerData.address.street}</p>
                        <p className="mb-1 font-sen">{footerData.address.pincode}</p>
                        <p className="mb-1 font-sen">
                            Email:{" "}
                            <a href={`mailto:${footerData.address.email}`} className="text-primary hover:underline font-sen">
                                {footerData.address.email}
                            </a>
                        </p>
                        <p className="mb-1 font-sen">{footerData.address.gstin}</p>
                        <p className="text-sm font-sen text-white font-medium mt-2">{footerData.address.refundInfo}</p>
                    </div>

                    {/* Quick Links */}
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-3 font-sen ">Quick Links</h3>
                        <ul className="space-y-2">
                            {footerData.quickLinks.map((Pg, index) => (
                                <li key={index}>
                                    <a href={Pg.url} className="hover:text-white text-sm md:text-base font-sen">
                                        {Pg.info}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Information */}
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-3 font-sen ">Information</h3>
                        <ul className="space-y-2">
                            {footerData.information.map((doc, index) => (
                                <li key={index}>
                                    <a href={doc.url} className=" font-sen hover:text-white text-sm md:text-base">
                                        {doc.info}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-3 font-sen">Follow</h3>
                        <div className="flex space-x-4">
                            {footerData.socialLinks.map((social, index) => (
                                <a key={index} href={social.url} className= "font-sen hover:text-white text-xl md:text-2xl">
                                    <FontAwesomeIcon icon={social.icon} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
