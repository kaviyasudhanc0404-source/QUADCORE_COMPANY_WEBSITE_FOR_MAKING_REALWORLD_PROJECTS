import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Zap, Code, Bot, Wifi, Server, Eye } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Electrical & Electronics Hardware",
    description: "Professional hardware solutions for real-world applications",
    features: [
      "IoT Projects & Smart Devices",
      "Embedded Systems Development",
      "Arduino, ESP32",
      "Automation & Sensor-Based Systems",
    ],
    gradient: "from-neon-violet to-secondary",
    iconBg: "bg-neon-violet/20",
    borderColor: "border-neon-violet/30",
    glowColor: "hover:shadow-[0_0_40px_hsl(var(--neon-violet)/0.3)]",
  },
  {
    icon: Code,
    title: "Full-Stack Development",
    description: "Modern web applications built with cutting-edge technologies",
    features: [
      "React, Node.js, MongoDB Stack",
      "Responsive Web Applications",
      "RESTful APIs & GraphQL",
      "Authentication & Security",
    ],
    gradient: "from-accent to-neon-blue",
    iconBg: "bg-accent/20",
    borderColor: "border-accent/30",
    glowColor: "hover:shadow-[0_0_40px_hsl(var(--accent)/0.3)]",
  },
  {
    icon: Bot,
    title: "AI / ML / Chatbots",
    description: "Intelligent solutions powered by machine learning",
    features: [
      "Machine Learning Models",
      "AI Chatbots (Web & WhatsApp)",
      "Computer Vision Applications",
      "Natural Language Processing",
    ],
    gradient: "from-primary to-destructive",
    iconBg: "bg-primary/20",
    borderColor: "border-primary/30",
    glowColor: "hover:shadow-[0_0_40px_hsl(var(--primary)/0.3)]",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate cards
  useEffect(() => {
    if (!isPaused && isInView) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % services.length);
      }, 3000); // Change card every 3 seconds
      return () => clearInterval(interval);
    }
  }, [isPaused, isInView]);

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 xl:py-32 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-accent/5 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-violet/5 blur-3xl rounded-full" />
      </div>

      <div className="container mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-12 lg:mb-16"
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4">
            Comprehensive technical solutions across hardware, software, and AI domains
          </p>
        </motion.div>

        {/* Desktop Grid (hidden on mobile) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className={`group glow-card rounded-2xl p-6 lg:p-8 border ${service.borderColor} transition-all duration-500 hover:-translate-y-2 ${service.glowColor}`}
            >
              {/* Icon */}
              <div className={`${service.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className={`w-7 h-7 bg-gradient-to-br ${service.gradient} bg-clip-text`} style={{ color: 'hsl(var(--accent))' }} />
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm mb-6">
                {service.description}
              </p>

              {/* Features list */}
              <ul className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3 text-sm">
                    <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient} mt-2 flex-shrink-0`} />
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Hover line effect */}
              <div className={`mt-6 h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${service.gradient} transition-all duration-500 rounded-full`} />
            </motion.div>
          ))}
        </div>

        {/* Mobile Auto-rotating carousel (visible on mobile only) */}
        <div className="md:hidden relative max-w-md mx-auto overflow-hidden">
          <AnimatePresence mode="wait" custom={currentIndex}>
            {(() => {
              const CurrentIcon = services[currentIndex].icon;
              return (
                <motion.div
                  key={currentIndex}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragStart={() => setIsPaused(true)}
                  onDragEnd={(e, { offset, velocity }) => {
                    const swipe = Math.abs(offset.x) * velocity.x;
                    
                    if (swipe < -10000) {
                      // Swiped left - go to next
                      setCurrentIndex((prev) => (prev + 1) % services.length);
                    } else if (swipe > 10000) {
                      // Swiped right - go to previous
                      setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
                    }
                    
                    setIsPaused(false);
                  }}
                  initial={{ x: 300, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -300, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  onTouchStart={() => setIsPaused(true)}
                  onTouchEnd={() => setTimeout(() => setIsPaused(false), 100)}
                  className={`group glow-card rounded-2xl p-6 border ${services[currentIndex].borderColor} transition-all duration-500 ${services[currentIndex].glowColor} cursor-grab active:cursor-grabbing`}
                >
                  {/* Icon */}
                  <div className={`${services[currentIndex].iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <CurrentIcon className={`w-7 h-7 bg-gradient-to-br ${services[currentIndex].gradient} bg-clip-text`} style={{ color: 'hsl(var(--accent))' }} />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {services[currentIndex].title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-6">
                    {services[currentIndex].description}
                  </p>

                  {/* Features list */}
                  <ul className="space-y-3">
                    {services[currentIndex].features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 text-sm">
                        <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${services[currentIndex].gradient} mt-2 flex-shrink-0`} />
                        <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Hover line effect */}
                  <div className={`mt-6 h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${services[currentIndex].gradient} transition-all duration-500 rounded-full`} />
                </motion.div>
              );
            })()}
          </AnimatePresence>

          {/* Navigation dots */}
          <div className="flex justify-center gap-2 mt-6">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-accent w-8' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to service ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
