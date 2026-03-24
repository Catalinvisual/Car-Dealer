import ContactForm from "@/components/contact/ContactForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["+1 123 456 789", "+1 987 654 321"],
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@cardealer.com", "support@cardealer.com"],
      color: "bg-red-50 text-primary",
    },
    {
      icon: MapPin,
      title: "Our Location",
      details: ["Emmeloord, Netherlands"],
      color: "bg-green-50 text-green-600",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon - Sat: 09AM - 06PM", "Sunday: Closed"],
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="bg-white">
      {/* Page Header / Hero */}
      <section className="bg-[#1e1e24] py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <img 
             src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
             alt="Office Building" 
             className="w-full h-full object-cover"
           />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <nav className="flex justify-center gap-2 text-sm font-medium">
            <a href="/" className="hover:text-primary transition-colors text-gray-400">Home</a>
            <span className="text-primary">/</span>
            <span>Contact</span>
          </nav>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h2>
                <p className="text-gray-500 mb-8 leading-relaxed">
                  Have questions about a vehicle or our services? Our team is here to help you every step of the way. 
                </p>
                
                <div className="space-y-6">
                  {contactInfo.map((info, idx) => {
                    const Icon = info.icon;
                    return (
                      <div key={idx} className="flex gap-4 group">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 duration-300 ${info.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 mb-1">{info.title}</h4>
                          {info.details.map((detail, dIdx) => (
                            <p key={dIdx} className="text-sm text-gray-500">{detail}</p>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Map Holder */}
              <div className="rounded-2xl overflow-hidden h-64 shadow-xl border border-gray-100 group">
                {/* Embed Google Map for Emmeloord, Netherlands */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19375.52445853509!2d5.736636746813475!3d52.71078516067757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c88688c2f1f54d%3A0x6a0f44e13788753a!2sEmmeloord%2C%20Netherlands!5e0!3m2!1sen!2sus!4v1711187423456!5m2!1sen!2sus"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Contact Form Main */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
