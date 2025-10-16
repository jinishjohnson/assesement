"use client"  
import { useState } from "react";

const Address = [
  {
    img: "./assets/location.png",
    title: "Address",
    description: "123 Main St,BtmLayout stage1,bengaluru",
  },
  {
    img: "./assets/phone-call.png",
    title: "Phone",
    description: "+91 9876543210",
  },
  {
    img: "./assets/mail.png",
    title: "Email",
    description: "clixhora@info.com",
  },
];

const contactData = [
  {
    title: "Contact Us",
    description:
      "We’d love to hear from you! Whether you have a question, feedback, or just want to say hello, feel free to reach out.",
  },
];

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);
    formData.append("access_key", "cb46bc35-79a6-4f14-bd36-963a96972927");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setResult("Form Submitted Successfully");
        event.target.reset();
      } else {
        setResult(data.message || "Submission failed");
      }
    } catch (error) {
      setResult("Network error. Please try again.");
    }
  };

  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left Panel */}
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-3xl p-8 text-gray-900 shadow-xl">
            <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
            {Address.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 mb-6 last:mb-0">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-7 h-7 mt-1 drop-shadow-md"
                />
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-base opacity-90">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Panel */}
          <div>
            {contactData.map((item, idx) => (
              <div key={idx} className="mb-6">
                <h1 className="text-4xl font-extrabold text-gray-800 mb-2">
                  {item.title}
                </h1>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}

            <form
              className="bg-white rounded-3xl shadow-xl p-8 space-y-5"
              onSubmit={onSubmit}
            >
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="Name"
                  placeholder="Name *"
                  required
                  className="w-full bg-gray-100 px-5 py-3 rounded-full border border-transparent focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
                />
                <input
                  type="email"
                  name="Email"
                  placeholder="Email *"
                  required
                  className="w-full bg-gray-100 px-5 py-3 rounded-full border border-transparent focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="Contact no."
                  placeholder="Phone"
                  className="w-full bg-gray-100 px-5 py-3 rounded-full border border-transparent focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="How can we help?"
                  required
                  className="w-full bg-gray-100 px-5 py-3 rounded-full border border-transparent focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
                />
              </div>

              <textarea
                name="Message"
                placeholder="Your message *"
                required
                rows={5}
                className="w-full bg-gray-100 px-5 py-3 rounded-2xl border border-transparent focus:outline-none focus:ring-2 focus:ring-yellow-400 transition resize-none"
              />

              <button
                type="submit"
                className="bg-blue-700 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-800 shadow-lg transform hover:-translate-y-0.5 transition"
              >
                Send Message
              </button>

              {result && (
                <p className="text-green-700 font-medium mt-3">{result}</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;