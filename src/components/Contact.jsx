import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="py-24 bg-white dark:bg-[#1a0c0e]" id="contact">
      <div className="container mx-auto px-6 md:px-10 max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="mb-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-primary text-sm font-medium">Contact Us</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#181112] dark:text-white">
                Let's create something delicious together
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Have questions about our services or ready to book an event? Our team is here to help.
              </p>
            </div>

            <div className="space-y-6">
              <ContactInfo 
                icon={<FaMapMarkerAlt className="text-primary text-xl" />}
                title="Our Location"
                lines={["123 Culinary Avenue, Foodie District", "New York, NY 10001"]}
              />
              
              <ContactInfo 
                icon={<FaPhone className="text-primary text-xl" />}
                title="Phone"
                lines={["+1 (555) 123-4567"]}
              />
              
              <ContactInfo 
                icon={<FaEnvelope className="text-primary text-xl" />}
                title="Email"
                lines={["hello@venuscatering.com"]}
              />
              
              <ContactInfo 
                icon={<FaClock className="text-primary text-xl" />}
                title="Hours"
                lines={["Monday - Friday: 9:00 AM - 9:00 PM", "Saturday - Sunday: 10:00 AM - 10:00 PM"]}
              />
              
              <SocialIcons />
            </div>
          </div>

          <div className="lg:col-span-7 relative h-[600px] w-full">
            <div className="relative w-full h-full">
              <div className="absolute top-0 right-0 w-[85%] h-[75%] rounded-2xl overflow-hidden shadow-2xl z-10">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                  alt="Chef preparing food"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactInfo = ({ icon, title, lines }) => (
  <div className="flex items-start gap-4">
    <div className="bg-primary/10 p-3 rounded-lg">
      {icon}
    </div>
    <div>
      <h4 className="font-semibold text-[#181112] dark:text-white">{title}</h4>
      {lines.map((line, index) => (
        <p key={index} className="text-gray-600 dark:text-gray-400">{line}</p>
      ))}
    </div>
  </div>
);

const SocialIcons = () => (
  <div className="flex items-center gap-4 pt-4">
    {[
      { icon: <FaInstagram className="text-lg" />, label: 'Instagram' },
      { icon: <FaFacebookF className="text-lg" />, label: 'Facebook' },
      { icon: <FaTwitter className="text-lg" />, label: 'Twitter' }
    ].map((social) => (
      <a 
        key={social.label}
        href="#" 
        className="bg-gray-100 dark:bg-gray-800 p-3 rounded-full hover:bg-primary hover:text-white transition-colors"
        aria-label={social.label}
      >
        {social.icon}
      </a>
    ))}
  </div>
);

export default Contact;
