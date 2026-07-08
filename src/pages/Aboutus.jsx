import mission from "../assets/images/AntiRust.jpg"
import gols from "../assets/images/bg.png"
import staff from "../assets/images/staff.jpg"
import { CheckCircle, Target, Users, Award } from 'lucide-react'
import Footer from "../component/Footer";
export default function Aboutus() {
    return (
        <div className="min-h-screen bg-white">
            {/* HERO SECTION */}
            <div className="relative h-screen bg-linear-to-b from-white via-red-50 to-white">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-grid-pattern"></div>

                <div className="relative h-full flex flex-col items-center justify-center px-6">
                    {/* Animated floating elements */}
                    <div className="absolute top-20 left-10 w-32 h-32 bg-red-100 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-40 h-40 bg-red-50 rounded-full blur-3xl animate-pulse delay-1000"></div>

                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-block mb-8">
                            <div className="flex items-center justify-center space-x-2 mb-4">
                                <div className="w-16 h-1 bg-red-600 rounded-full"></div>
                                <span className="text-red-600 font-semibold uppercase tracking-widest text-sm">ABOUT US</span>
                                <div className="w-16 h-1 bg-red-600 rounded-full"></div>
                            </div>

                            <h1 className="text-5xl md:text-8xl font-black text-gray-900 leading-none mb-6">
                                We Drive
                                <span className="block text-transparent bg-clip-text bg-linear-to-b from-red-600 to-orange-500">
                                    Excellence
                                </span>
                            </h1>
                        </div>

                        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
                            Transforming automotive care through innovation, precision, and unwavering commitment to quality.
                        </p>

                        <button className="group relative overflow-hidden px-8 py-4 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition-all duration-300 transform hover:-translate-y-1">
                            <span className="relative z-10">Explore Our Story</span>
                            <div className="absolute inset-0 bg-linear-to-b from-red-700 to-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </button>
                    </div>
                </div>
            </div>

            {/* CONTENT SECTIONS */}
            <div className="py-10 lg:py-10 px-6">
                <div className="max-w-7xl mx-auto space-y-16 md:space-y-24">

                    {/* 1. WHO WE ARE - Circular Design */}
                    <div className="relative">
                        <div className="absolute -top-10 -left-10 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-50"></div>

                        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
                            {/* Left Side - Circular Image with Floating Elements */}
                            <div className="relative w-full  lg:w-2/5">
                                <div className="relative w-80 lg:w-96 h-80 lg:h-96 mx-auto">
                                    {/* Main Circle */}
                                    <div className="absolute inset-0 bg-linear-to-b from-red-600 to-orange-500 rounded-full p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                        <div className="w-full h-full rounded-full overflow-hidden border-8 border-white">
                                            <img
                                                src={gols}
                                                alt="Our Team"
                                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                            />
                                        </div>
                                    </div>

                                    {/* Floating Badges */}
                                    <div className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-float">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                            <span className="font-bold text-gray-900">250+ Experts</span>
                                        </div>
                                    </div>

                                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 animate-float" style={{ animationDelay: '1s' }}>
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-red-600">15+</div>
                                            <div className="text-sm text-gray-600">Years</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side - Content */}
                            <div className="w-full lg:w-3/5">
                                <div className="inline-flex items-center mb-6">
                                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                                        <Users className="w-6 h-6 text-red-600" />
                                    </div>
                                    <span className="text-red-600 font-bold uppercase tracking-widest">01 • WHO WE ARE</span>
                                </div>

                                <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 leading-tight">
                                    We Are <span className="text-red-600">Automotive</span> Innovators
                                </h2>

                                <p className="text-gray-600 text-xl leading-relaxed mb-10">
                                    We are a professional car service company committed to keeping your vehicle safe, reliable, and road-ready. From routine maintenance to advanced repairs, we deliver trusted auto care with precision and passion.
                                </p>

                                <div className="grid grid-cols-2 gap-6">
                                    {['Certified Technicians', 'Modern Equipment', 'Quality Assurance', '24/7 Support'].map((item, index) => (
                                        <div key={index} className="flex items-center space-x-3 p-4 bg-white rounded-xl border border-gray-100 hover:border-red-200 transition-colors">
                                            <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                                            <span className="font-medium text-gray-800">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 2. OUR VISION - Vertical Timeline Design */}
                    <div className="relative">
                        <div className="absolute top-1/2 right-0 w-1/2 h-64 bg-linear-to-b from-red-50 to-transparent blur-3xl"></div>

                        <div className="relative z-10">
                            <div className="text-center mb-20">
                                <div className="inline-flex items-center mb-4">
                                    <Target className="w-6 h-6 text-red-600 mr-2" />
                                    <span className="text-red-600 font-bold uppercase tracking-widest">02 • OUR VISION</span>
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                                    Shaping the <span className="text-red-600">Future</span> of Mobility
                                </h2>
                            </div>

                            <div className="flex flex-col md:flex-row items-center gap-12">
                                {/* Left - Image */}
                                <div className="w-full md:w-2/5">
                                    <div className="relative group">
                                        <div className="absolute -inset-4 bg-linear-to-b from-red-600/20 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                                        <img
                                            src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc"
                                            alt="Vision"
                                            className="relative rounded-2xl shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-500"
                                        />
                                    </div>
                                </div>

                                {/* Right - Timeline */}
                                <div className="w-full md:w-3/5">
                                    <div className="relative">
                                        {/* Vertical Line */}
                                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-linear-to-b from-red-600 to-orange-500"></div>

                                        <div className="space-y-12 pl-8">
                                            {[
                                                { year: "2023", title: "National Expansion", desc: "Expanded to 50+ service centers nationwide" },
                                                { year: "2025", title: "Tech Innovation", desc: "Implementing AI diagnostics & smart maintenance" },
                                                { year: "2027", title: "Global Presence", desc: "Establishing international service network" },
                                                { year: "2030", title: "Industry Leadership", desc: "Setting new standards in automotive care" }
                                            ].map((item, index) => (
                                                <div key={index} className="relative">
                                                    {/* Dot on timeline */}
                                                    <div className="absolute -left-11 top-3 w-6 h-6 bg-red-600 rounded-full border-4 border-white"></div>

                                                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow">
                                                        <div className="flex items-start justify-between mb-4">
                                                            <div>
                                                                <div className="text-3xl font-bold text-red-600 mb-2">{item.year}</div>
                                                                <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                                                            </div>
                                                            <div className="text-6xl font-black text-gray-100 opacity-50">{index + 1}</div>
                                                        </div>
                                                        <p className="text-gray-600">{item.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3. OUR MISSION - Card Stack Design */}
                    <div className="relative">
                        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-orange-50 rounded-full blur-3xl"></div>

                        <div className="relative z-10">
                            <div className="flex flex-col lg:flex-row items-start gap-16">
                                {/* Left - Content */}
                                <div className="w-full lg:w-1/2">
                                    <div className="sticky top-24">
                                        <div className="inline-flex items-center mb-6">
                                            <Award className="w-6 h-6 text-red-600 mr-2" />
                                            <span className="text-red-600 font-bold uppercase tracking-widest">03 • OUR MISSION</span>
                                        </div>

                                        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 leading-tight">
                                            Delivering <span className="text-red-600">Unmatched</span> Value
                                        </h2>

                                        <p className="text-gray-600 text-xl leading-relaxed mb-10">
                                            Our mission is to ensure every vehicle we service performs at its best, providing safety, comfort, and peace of mind to our customers through innovative solutions and exceptional care.
                                        </p>

                                        <div className="flex items-center space-x-4">
                                            <div className="text-4xl font-black text-red-600">100%</div>
                                            <div className="text-gray-600">
                                                <div className="font-bold text-gray-900">Customer Satisfaction</div>
                                                <div className="text-sm">Our primary commitment</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right - Card Stack */}
                                <div className="w-full lg:w-1/2">
                                    <div className="relative h-150">
                                        {/* Card 1 */}
                                        <div className="absolute top-0 left-0 right-0 bg-white p-8 rounded-2xl shadow-xl border border-gray-100 transform hover:-translate-y-2 transition-transform duration-300 z-30">
                                            <div className="text-red-600 text-5xl font-black mb-6">01</div>
                                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Precision Engineering</h3>
                                            <p className="text-gray-600">Every repair meets manufacturer specifications with military-grade precision.</p>
                                        </div>

                                        {/* Card 2 */}
                                        <div className="absolute top-8 left-4 right-4 bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform hover:-translate-y-2 transition-transform duration-300 z-20" style={{ top: '80px' }}>
                                            <div className="text-red-600 text-5xl font-black mb-6">02</div>
                                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Transparent Service</h3>
                                            <p className="text-gray-600">No hidden costs, no surprises. Complete transparency in pricing and process.</p>
                                        </div>

                                        {/* Card 3 */}
                                        <div className="absolute top-16 left-8 right-8 bg-white p-8 rounded-2xl shadow-md border border-gray-100 transform hover:-translate-y-2 transition-transform duration-300 z-10" style={{ top: '160px' }}>
                                            <div className="text-red-600 text-5xl font-black mb-6">03</div>
                                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Safety First</h3>
                                            <p className="text-gray-600">Every vehicle leaves our workshop 100% safe and road-ready for you and your family.</p>
                                        </div>

                                        {/* Background Image */}
                                        <div className="absolute bottom-0 inset-x-0">
                                            <img
                                                src={mission}
                                                alt="Mission"
                                                className="w-full h-64 object-cover rounded-2xl opacity-20"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 4. OUR GOALS - Interactive Radial Design */}
                    <div className="relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-red-50 rounded-full blur-3xl"></div>

                        <div className="relative z-10">
                            <div className="text-center lg:mb-10">
                                <div className="inline-flex items-center mb-4">
                                    <div className="w-6 h-6 bg-red-600 rounded-full mr-2 animate-pulse"></div>
                                    <span className="text-red-600 font-bold uppercase tracking-widest">04 • OUR GOALS</span>
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                                    Driving <span className="text-red-600">Progress</span> Forward
                                </h2>
                            </div>

                            <div className="grid lg:grid-cols-2 gap-16 items-center">
                                {/* Left - Radial Goals */}
                                <div className="relative w-80 lg:w-96 h-80 lg:h-96 mx-auto">
                                    {/* Outer Circle */}
                                    <div className="absolute inset-0 border-4 border-red-100 rounded-full animate-spin-slow"></div>

                                    {/* Inner Circles */}
                                    {[0, 1, 2, 3].map((i) => (
                                        <div
                                            key={i}
                                            className="absolute w-64 h-64 border-2 border-red-200 rounded-full"
                                            style={{
                                                top: `${i * 16}px`,
                                                left: `${i * 16}px`,
                                                animationDelay: `${i * 0.5}s`
                                            }}
                                        ></div>
                                    ))}

                                    {/* Center Content */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="text-4xl font-black text-red-600 mb-2">4</div>
                                            <div className="text-gray-900 font-bold">Core Goals</div>
                                            <div className="text-gray-600 text-sm">for 2024-2030</div>
                                        </div>
                                    </div>

                                    {/* Floating Goal Points */}
                                    {[
                                        { angle: 45, icon: "✓", text: "Reliability" },
                                        { angle: 135, icon: "🔧", text: "Innovation" },
                                        { angle: 225, icon: "❤️", text: "Care" },
                                        { angle: 315, icon: "🌍", text: "Growth" }
                                    ].map((goal, index) => {
                                        const radius = 160;
                                        const x = radius * Math.cos((goal.angle * Math.PI) / 180);
                                        const y = radius * Math.sin((goal.angle * Math.PI) / 180);

                                        return (
                                            <div
                                                key={index}
                                                className="absolute w-20 h-20 bg-white rounded-full shadow-xl border border-gray-100 flex flex-col items-center justify-center transform hover:scale-110 transition-transform duration-300 animate-float"
                                                style={{
                                                    left: `calc(50% + ${x}px - 40px)`,
                                                    top: `calc(50% + ${y}px - 40px)`,
                                                    animationDelay: `${index * 0.5}s`
                                                }}
                                            >
                                                <div className="text-2xl mb-1">{goal.icon}</div>
                                                <div className="text-xs font-bold text-gray-900">{goal.text}</div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Right - Goals List */}
                                <div className="space-y-8">
                                    {[
                                        { number: "01", title: "Service Excellence", desc: "Provide reliable and affordable car services with 99% satisfaction rate", color: "bg-red-100 text-red-600" },
                                        { number: "02", title: "Quality Infrastructure", desc: "Use genuine spare parts and modern diagnostic equipment", color: "bg-orange-100 text-orange-600" },
                                        { number: "03", title: "Customer Safety", desc: "Ensure 100% customer satisfaction and vehicle safety standards", color: "bg-amber-100 text-amber-600" },
                                        { number: "04", title: "National Growth", desc: "Expand service network to 100+ cities by 2030", color: "bg-red-50 text-red-500" }
                                    ].map((goal, index) => (
                                        <div
                                            key={index}
                                            className="group relative overflow-hidden bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className={`${goal.color} w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg shrink-0`}>
                                                    {goal.number}
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{goal.title}</h3>
                                                    <p className="text-gray-600">{goal.desc}</p>
                                                </div>
                                            </div>
                                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-b from-red-600 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* CTA SECTION */}
            <div className="relative bg-linear-to-b from-white to-red-50 lg:py-5 px-6 overflow-hidden">
                <div className="absolute inset-0 bg-dots-red-500/[0.05] bg-dots-pattern"></div>

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <div className="inline-block p-1 bg-linear-to-b from-red-600 to-orange-500 rounded-2xl mb-8">
                        <div className="bg-white px-6 py-2 rounded-xl">
                            <span className="bg-linear-to-b from-red-600 to-orange-500 bg-clip-text text-transparent font-bold">
                                READY TO EXPERIENCE EXCELLENCE?
                            </span>
                        </div>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-2 lg:mb-8">
                        Let's <span className="text-red-600">Accelerate</span> Together
                    </h2>

                    <p className="text-gray-600 text-xl mb-5 lg:mb-12 max-w-2xl mx-auto">
                        Join thousands of car owners who trust us with their vehicles. Experience premium automotive care that goes beyond expectations.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-30 lg:mb-5">
                        <button className="group relative overflow-hidden px-5 lg:px-10 py-2 lg:py-5 bg-red-600 text-white font-bold text-lg rounded-xl hover:bg-red-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl">
                            <span className="relative z-10">Schedule Service Now</span>
                            <div className="absolute inset-0 bg-linear-to-b from-red-700 to-red-800 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </button>

                        <button className="px-5 lg:px-10 py-2 lg:py-5 bg-white text-gray-900 font-bold text-lg rounded-xl border-2 border-gray-200 hover:border-red-600 hover:text-red-600 transition-all duration-300 transform hover:-translate-y-1">
                            Book Free Consultation
                        </button>
                    </div>
                </div>
            </div>

            {/* Add custom animations */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
                .animate-spin-slow {
                    animation: spin-slow 20s linear infinite;
                }
                .bg-grid-pattern {
                    background-size: 50px 50px;
                    background-image: 
                        linear-gradient(to right, rgba(239, 68, 68, 0.05) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(239, 68, 68, 0.05) 1px, transparent 1px);
                }
                .bg-dots-pattern {
                    background-size: 30px 30px;
                    background-image: radial-gradient(circle, rgba(239, 68, 68, 0.1) 1px, transparent 1px);
                }
            `}</style>
            <div >
                <Footer  />

            </div>
        </div>
    );
}