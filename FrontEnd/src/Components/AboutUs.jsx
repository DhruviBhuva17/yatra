import React from 'react';

export default function AboutUs() {
    return (
        <section className="w-full py-16 bg-gradient-to-r from-white to-orange-100" id="about-us">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl text-orange-600 font-semibold mb-10 text-center">About Us</h2>
                <div className="flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="md:w-1/2 w-full mb-8 md:mb-0">
                        <p className="text-lg text-gray-700 mb-4">Welcome to <span className="text-orange-500 font-bold">Yatra.com</span>, where innovation meets excellence. We are a team of dedicated professionals committed to delivering top-notch services and innovative solutions to our clients.</p>
                        <p className="text-lg text-gray-700 mb-4">Our mission is to exceed your expectations by providing exceptional quality and service. We believe in the power of technology to transform businesses and improve lives. Our solutions are designed with the user in mind, ensuring a seamless and enjoyable experience.</p>
                        <p className="text-lg text-gray-700 mb-4">At the heart of our company is a team of passionate and skilled professionals who are driven by a desire to make a positive impact. We work collaboratively to achieve our goals and continuously strive for excellence in everything we do. Meet some of the people who make it all happen:</p>
                    </div>
                    <div className="flex flex-row flex-wrap justify-center md:w-1/2 w-full gap-4">
                        <img className="w-56 h-56 rounded-lg shadow-lg transition-transform hover:scale-110 hover:rotate-3" src="/photos/aboutUs_image1.jpg" alt="Team Member 1" loading="lazy" />
                        <img className="w-56 h-56 rounded-lg shadow-lg transition-transform hover:scale-110 hover:-rotate-3" src="/photos/aboutUs_image2.jpg" alt="Team Member 2" loading="lazy" />
                    </div>
                </div>
                <div className="w-full flex flex-col items-center mt-12">
                    <h3 className="text-3xl text-orange-600 font-semibold mb-4">What Our Clients Say</h3>
                    <div className="bg-white p-6 rounded-lg shadow-lg mb-6 w-10/12 md:w-1/2">
                        <p className="text-gray-700 mb-4">"The team at Yatra.com has been exceptional. Their innovative solutions have transformed our business, and their commitment to excellence is evident in everything they do." <span className="font-bold text-orange-500">- John Doe, CEO of TechCorp</span></p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-lg mb-6 w-10/12 md:w-1/2">
                        <p className="text-gray-700 mb-4">"We couldn't be happier with the service provided by Yatra.com. They truly understand our needs and consistently deliver outstanding results." <span className="font-bold text-orange-500">- Jane Smith, Marketing Director at Innovate Inc.</span></p>
                    </div>
                </div>
            </div>
        </section>
    );
}
