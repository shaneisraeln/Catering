import { FaCheckCircle, FaUtensils, FaUsers, FaStar } from 'react-icons/fa';

const ExecutionExcellence = () => {
  const features = [
    {
      icon: <FaUtensils className="text-3xl text-primary" />,
      title: "Culinary Mastery",
      description: "Our chefs bring years of experience and creativity to every dish, ensuring a memorable dining experience."
    },
    {
      icon: <FaUsers className="text-3xl text-primary" />,
      title: "Professional Service",
      description: "Our staff is trained to provide impeccable service, ensuring your event runs smoothly from start to finish."
    },
    {
      icon: <FaStar className="text-3xl text-primary" />,
      title: "Attention to Detail",
      description: "We pay attention to every detail, from presentation to timing, to exceed your expectations."
    }
  ];

  const stats = [
    { number: "500+", label: "Events Catered" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "50+", label: "Menu Options" },
    { number: "24/7", label: "Support" }
  ];

  return (
    <section className="py-24 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-6 md:px-10 max-w-[1280px]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#181112] dark:text-white">
            Execution Excellence
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            We take pride in our meticulous planning and flawless execution, ensuring your event is nothing short of perfect.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#181112] dark:text-white">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl font-bold text-primary mb-2">{stat.number}</p>
                <p className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-bold text-[#181112] dark:text-white mb-3">Ready to plan your event?</h3>
                <p className="text-gray-600 dark:text-gray-400 max-w-lg">
                  Let's discuss how we can make your next event truly special with our exceptional catering services.
                </p>
              </div>
              <button className="bg-primary hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg whitespace-nowrap transition-colors">
                Get a Free Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExecutionExcellence;
