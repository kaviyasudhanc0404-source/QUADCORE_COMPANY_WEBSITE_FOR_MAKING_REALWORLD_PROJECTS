import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, MessageCircle, FileText, Sparkles, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "./ui/button";

const PricingSection = () => {
  const ref = useRef(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [showWhatsAppDialog, setShowWhatsAppDialog] = useState(false);

  const googleFormUrl = "https://forms.gle/86rnf5avm5FjHHM28";
  
  const whatsappContacts = [
    {
      name: "Surenthar",
      phone: "919345681556",
      specialty: "Hardware Projects",
      message: "Hi%20Surenthar,%20I%20would%20like%20to%20discuss%20a%20hardware%20project"
    },
    {
      name: "Sudhan",
      phone: "918870294044",
      specialty: "Software Projects",
      message: "Hi%20Sudhan,%20I%20would%20like%20to%20discuss%20a%20software%20project"
    }
  ];

  const pricingFactors = [
    { icon: "🔧", title: "Complexity", desc: "Technical requirements & scope" },
    { icon: "⚡", title: "Hardware", desc: "Components & equipment needed" },
    { icon: "🤖", title: "AI Features", desc: "ML models & integrations" },
  ];

  // Auto-scroll functionality - only forward (clockwise)
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % pricingFactors.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, pricingFactors.length]);

  // Scroll to card on index change
  useEffect(() => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.scrollWidth / pricingFactors.length;
      scrollRef.current.scrollTo({
        left: cardWidth * currentIndex,
        behavior: 'smooth'
      });
    }
  }, [currentIndex, pricingFactors.length]);

  const handleDotClick = (targetIndex: number) => {
    // Always move forward (clockwise) to reach target
    if (targetIndex !== currentIndex) {
      setCurrentIndex(targetIndex);
    }
  };

  return (
    <section id="pricing" className="py-16 sm:py-20 lg:py-24 xl:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent pointer-events-none" />
      
      {/* Animated orbs */}
      <motion.div
        className="absolute top-1/3 right-10 w-64 h-64 bg-primary/10 blur-3xl rounded-full pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-12 lg:mb-16"
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            Project <span className="text-gradient-red">Pricing</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4">
            Tailored solutions with transparent, project-based pricing
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glow-card rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 lg:p-12 border border-primary/20 relative overflow-hidden">
            {/* Decorative corner elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/20 to-transparent" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-accent/10 to-transparent" />

            <div className="relative z-10">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-primary flex-shrink-0" />
                <h3 className="font-display text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-foreground leading-tight">
                  Custom Project Quotation
                </h3>
              </div>

              <div className="space-y-4 sm:space-y-6 text-muted-foreground">
                <p className="text-sm sm:text-base lg:text-lg leading-relaxed">
                  Every project is unique, and so is our pricing. The cost of your project 
                  depends on several key factors:
                </p>

                {/* Desktop Grid (hidden on mobile) */}
                <div className="hidden md:grid md:grid-cols-3 gap-4">
                  {pricingFactors.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                      className="glass-effect rounded-xl p-5 text-center hover:border-accent/30 transition-colors"
                    >
                      <span className="text-3xl mb-3 block">{item.icon}</span>
                      <h4 className="font-display font-semibold text-foreground mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Mobile Horizontal Scroll with Controls (visible on mobile only) */}
                <div className="md:hidden">
                  <div className="relative">
                    <div 
                      ref={scrollRef}
                      className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4"
                    >
                      {pricingFactors.map((item, index) => (
                        <motion.div
                          key={item.title}
                          initial={{ opacity: 0, x: 50 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                          className="glass-effect rounded-lg p-4 text-center hover:border-accent/30 transition-colors snap-center flex-shrink-0 w-[70vw] max-w-[260px]"
                        >
                          <span className="text-3xl mb-2 block">{item.icon}</span>
                          <h4 className="font-display font-semibold text-foreground mb-1 text-sm">
                            {item.title}
                          </h4>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Navigation Controls */}
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    {/* Scroll indicator dots */}
                    {pricingFactors.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => handleDotClick(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          currentIndex === index 
                            ? 'bg-accent w-6' 
                            : 'bg-muted-foreground/30'
                        }`}
                        aria-label={`Go to card ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-base">
                  To receive an accurate quote for your project, please submit your requirements 
                  through our form or reach out directly via WhatsApp. We'll analyze your needs 
                  and provide a detailed proposal.
                </p>
              </div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-col gap-3 sm:gap-4 mt-6 sm:mt-8 w-full"
              >
                <Button 
                  variant="cta" 
                  size="lg"
                  className="group w-full justify-center text-sm sm:text-base px-4 sm:px-8"
                  onClick={() => window.open(googleFormUrl, "_blank")}
                >
                  <FileText className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                  <span className="truncate">Submit Project Requirement</span>
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1 flex-shrink-0" />
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  className="group w-full justify-center text-sm sm:text-base px-4 sm:px-8"
                  onClick={() => setShowWhatsAppDialog(true)}
                >
                  <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                  <span>Chat on WhatsApp</span>
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* WhatsApp Contact Selection Dialog */}
      {showWhatsAppDialog && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowWhatsAppDialog(false)}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-2xl p-6 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-2xl font-bold mb-2 text-foreground">Choose Your Contact</h3>
            <p className="text-muted-foreground mb-6 text-sm">Select a team member based on your project type</p>
            
            <div className="space-y-3">
              {whatsappContacts.map((contact) => (
                <button
                  key={contact.phone}
                  onClick={() => {
                    window.open(`https://wa.me/${contact.phone}?text=${contact.message}`, "_blank");
                    setShowWhatsAppDialog(false);
                  }}
                  className="w-full glow-card rounded-xl p-4 text-left hover:border-accent/50 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <MessageCircle className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{contact.name}</h4>
                      <p className="text-sm text-muted-foreground">{contact.specialty}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setShowWhatsAppDialog(false)}
              className="mt-4 w-full py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Cancel
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default PricingSection;
