import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Zap, Brain, Cpu } from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "Electrical & Electronics",
    description: "Expert hardware design and embedded systems development",
  },
  {
    icon: Zap,
    title: "Full-Stack Development",
    description: "Modern web applications with cutting-edge technologies",
  },
  {
    icon: Brain,
    title: "AI / ML Solutions",
    description: "Intelligent systems and machine learning integration",
  },
  {
    icon: Users,
    title: "4-Member Expert Team",
    description: "A technically strong team delivering real-world solutions.",
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 xl:py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl pointer-events-none">
        <div className="absolute inset-0 bg-neon-violet/5 blur-3xl rounded-full" />
      </div>

      <div className="container mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-12 lg:mb-16"
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            About <span className="text-gradient">Quadcore</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto px-4">
            We are a passionate team of four technical experts delivering real-time, 
            practical, and industry-oriented project solutions.
          </p>
        </motion.div>

        {/* Main about card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glow-card rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 lg:p-12 mb-8 sm:mb-10 lg:mb-12"
        >
          <div className="flex flex-col md:grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            <div className="space-y-4 sm:space-y-6 order-2 md:order-1">
              <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-foreground leading-tight">
                Engineering Excellence Meets Innovation
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Quadcore Solutions brings together expertise in electrical engineering, 
                software development, and artificial intelligence. Our team specializes 
                in creating sophisticated, real-world solutions that bridge the gap 
                between hardware and software.
              </p>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                From IoT devices and embedded systems to full-stack web applications 
                and AI-powered chatbots, we transform complex technical challenges 
                into elegant, functional products.
              </p>
            </div>

            {/* Stats / Highlights */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 order-1 md:order-2">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="glass-effect rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 text-center group hover:border-accent/50 transition-all duration-300"
                >
                  <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 mx-auto mb-2 sm:mb-3 text-accent group-hover:scale-110 transition-transform" />
                  <h4 className="font-display text-xs sm:text-sm font-semibold text-foreground mb-1 sm:mb-2 leading-tight">
                    {feature.title}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-muted-foreground leading-snug line-clamp-2">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
