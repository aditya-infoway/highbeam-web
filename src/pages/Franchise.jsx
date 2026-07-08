import f1 from "../assets/images/f1.jpg"
import f2 from "../assets/images/f2.jpg"
import f3 from "../assets/images/f3.jpg"
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import Footer from "../component/Footer";
export default function Franchise() {
    const validationSchema = Yup.object({
        name: Yup.string().required("Full name is required"),
        email: Yup.string().email("Invalid email").required("Email is required"),
        phone: Yup.string()
            .matches(/^[0-9]{10}$/, "Enter valid 10 digit number")
            .required("Phone number is required"),
        city: Yup.string().required("City is required"),
        message: Yup.string().required("Message is required"),
    });

    const initialValues = {
        name: "",
        email: "",
        phone: "",
        city: "",
        message: "",
    };

    const handleSubmit = (values, { resetForm }) => {
        console.log(values);

        // ✅ SUCCESS TOAST
        toast.success("Enquiry submitted successfully!");

        resetForm();
    };
    return (
        <div className="w-full">

            {/* ================= HERO SECTION ================= */}
            <section
                className="h-[60vh] flex items-center justify-center bg-cover bg-center text-white"
                style={{
                    backgroundImage: `url(${f1})`,
                }}
            >
                <div className="bg-black/60 p-8 rounded-xl text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Become Our Franchise Partner
                    </h1>
                    <p className="text-lg max-w-xl">
                        Start your successful business journey with our trusted brand.
                    </p>
                </div>
            </section>

            {/* ================= TWO IMAGE SECTION ================= */}
            <section className="max-w-full mx-auto  px-1 py-3 grid md:grid-cols-2 gap-3">
                <div>
                    <img src={f2} alt="Franchise Opportunity" className="rounded-2xl rounded-tr-none rounded-br-none shadow-lg w-full h-60 object-cover" />
                </div>
                <div>
                    <img src={f3} alt="Business Growth" className="rounded-2xl rounded-tl-none rounded-bl-none shadow-lg w-full h-60 object-cover" />
                </div>
            </section>

            {/* ================= PLANS SECTION ================= */}
            <section className="bg-gray-50 py-7">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-center gap-6 mb-10">

                        {/* LEFT DECORATION */}
                        <div className="flex items-center">
                            <span className="w-10 h-0.5 bg-red-600 mr-1"></span>
                            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                        </div>

                        {/* CENTER TEXT */}
                        <h2 className="text-3xl font-bold text-center text-red-500 whitespace-nowrap">
                            Franchise Plans
                        </h2>

                        {/* RIGHT DECORATION */}
                        <div className="flex items-center">
                            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                            <span className="w-10 h-0.5 bg-red-600 ml-1"></span>
                        </div>

                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* PLAN 1 */}
                        <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
                            <h3 className="text-xl font-semibold mb-2">Basic Plan</h3>
                            <p className="text-gray-600 mb-4">
                                Ideal for small towns & first-time investors starting their journey in car service business.
                            </p>

                            <ul className="text-sm text-gray-600 space-y-2 mb-6">
                                <li>✔ Setup support & guidance</li>
                                <li>✔ Basic tools & equipment</li>
                                <li>✔ Limited service offerings</li>
                                <li>✔ Training for staff</li>
                                <li>✔ Basic marketing support</li>
                            </ul>

                            <p className="text-2xl font-bold mb-4">₹5 Lakhs</p>

                            <button className="w-full py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition">
                                Explore More
                            </button>
                        </div>

                        {/* PLAN 2 */}
                        <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition border-2 border-black relative">
                            <span className="absolute top-0 right-0 bg-black text-white text-xs px-3 py-1 rounded-bl-xl rounded-tr-xl">
                                MOST POPULAR
                            </span>

                            <h3 className="text-xl font-semibold mb-2">Standard Plan</h3>
                            <p className="text-gray-600 mb-4">
                                Perfect for city-level franchise owners with higher customer demand and growth potential.
                            </p>

                            <ul className="text-sm text-gray-600 space-y-2 mb-6">
                                <li>✔ Everything in Basic Plan</li>
                                <li>✔ Advanced tools & setup</li>
                                <li>✔ Full service offerings</li>
                                <li>✔ Dedicated support team</li>
                                <li>✔ Marketing & branding support</li>
                                <li>✔ Priority customer leads</li>
                            </ul>

                            <p className="text-2xl font-bold mb-4">₹10 Lakhs</p>

                            <button className="w-full py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition">
                                Explore More
                            </button>
                        </div>

                        {/* PLAN 3 */}
                        <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
                            <h3 className="text-xl font-semibold mb-2">Premium Plan</h3>
                            <p className="text-gray-600 mb-4">
                                Best for metro cities with high investment capacity and maximum business scalability.
                            </p>

                            <ul className="text-sm text-gray-600 space-y-2 mb-6">
                                <li>✔ Everything in Standard Plan</li>
                                <li>✔ Premium infrastructure setup</li>
                                <li>✔ All advanced services included</li>
                                <li>✔ Dedicated account manager</li>
                                <li>✔ High-level marketing campaigns</li>
                                <li>✔ Maximum customer reach</li>
                                <li>✔ Business expansion support</li>
                            </ul>

                            <p className="text-2xl font-bold mb-4">₹20 Lakhs</p>

                            <button className="w-full py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition">
                                Explore More
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= ENQUIRY FORM ================= */}
            <section className="max-w-4xl mx-auto px-6 py-7">

                <div className="flex items-center justify-center gap-6 mb-10">

                    {/* LEFT DECORATION */}
                    <div className="flex items-center">
                        <span className="w-10 h-0.5 bg-red-600 mr-1"></span>
                        <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                    </div>

                    {/* CENTER TEXT */}
                    <h2 className="text-3xl font-bold text-center text-red-500 whitespace-nowrap">
                        Franchise Enquiry
                    </h2>

                    {/* RIGHT DECORATION */}
                    <div className="flex items-center">
                        <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                        <span className="w-10 h-0.5 bg-red-600 ml-1"></span>
                    </div>

                </div>
                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    <Form className="bg-white p-8 rounded-2xl shadow-lg grid gap-6">
                        <div>
                            <label>Full Name</label>
                            <Field name="name" placeholder="Full Name" className="border p-3 rounded-xl w-full" />
                            <ErrorMessage name="name" component="p" className="text-red-500 text-sm mt-1" />
                        </div>
                        <div>
                            <label>Email</label>
                            <Field name="email" type="email" placeholder="Email Address" className="border p-3 rounded-xl w-full" />
                            <ErrorMessage name="email" component="p" className="text-red-500 text-sm mt-1" />
                        </div>
                        <div>
                            <label>Phone Number</label>
                            <Field name="phone" placeholder="Phone Number" className="border p-3 rounded-xl w-full" />
                            <ErrorMessage name="phone" component="p" className="text-red-500 text-sm mt-1" />
                        </div>
                        <div>
                            <label>City</label>
                            <Field name="city" placeholder="City" className="border p-3 rounded-xl w-full" />
                            <ErrorMessage name="city" component="p" className="text-red-500 text-sm mt-1" />
                        </div>
                        <div>
                            <label>Message</label>
                            <Field as="textarea" name="message" rows="4" placeholder="Your Message" className="border p-3 rounded-xl w-full" />
                            <ErrorMessage name="message" component="p" className="text-red-500 text-sm mt-1" />
                        </div>
                        <button type="submit" className="bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition">
                            Submit Enquiry
                        </button>
                    </Form>
                </Formik>
            </section>
            <div >
                <Footer />
            </div>
        </div>
    );
}