import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Mail, MessageCircle, MapPin, Send, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedQLogo from "./AnimatedQLogo";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showWhatsAppDialog, setShowWhatsAppDialog] = useState(false);

  const email = "quadcoresolutions2k25@gmail.com";
  
  const whatsappContacts = [
    {
      name: "Surenthar",
      phone: "919345681556",
      specialty: "Hardware Projects",
      message: "Hi%20Surenthar,%20I%20would%20like%20to%20get%20in%20touch"
    },
    {
      name: "Sudhan",
      phone: "918870294044",
      specialty: "Software Projects",
      message: "Hi%20Sudhan,%20I%20would%20like%20to%20get%20in%20touch"
    }
  ];

  const contactCards = [
    {
      onClick: () => {
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`, '_blank');
      },
      icon: Mail,
      title: "Email Us",
      description: email,
      color: "accent",
      bgColor: "bg-accent/10",
      borderColor: "hover:border-accent/50",
    },
    {
      href: null,
      onClick: () => setShowWhatsAppDialog(true),
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Direct Chat Available",
      color: "neon-violet",
      bgColor: "bg-neon-violet/10",
      borderColor: "hover:border-neon-violet/50",
    },
    {
      href: null,
      icon: MapPin,
      title: "Location",
      description: "Erode, Tamilnadu",
      color: "primary",
      bgColor: "bg-primary/10",
      borderColor: "hover:border-primary/50",
    },
  ];

  // Auto-rotate cards on mobile
  useEffect(() => {
    if (!isPaused && isInView) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % contactCards.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isPaused, isInView, contactCards.length]);

  return (
    <footer id="contact" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-card/50 via-transparent to-transparent pointer-events-none" />
      
      {/* Glowing divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-2xl h-px bg-gradient-to-r from-transparent via-accent to-transparent"
      />

      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Ready to bring your project to life? Contact us today.
          </p>
        </motion.div>

        {/* Desktop Grid (hidden on mobile) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
          {/* Email Card */}
          <motion.button
            onClick={() => {
              window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`, '_blank');
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glow-card rounded-2xl p-6 text-center group hover:border-accent/50 transition-all duration-300 cursor-pointer w-full"
          >
            <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">Email Us</h3>
            <p className="text-muted-foreground text-sm break-all">{email}</p>
          </motion.button>

          {/* WhatsApp Card */}
          <motion.button
            onClick={() => setShowWhatsAppDialog(true)}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glow-card rounded-2xl p-6 text-center group hover:border-neon-violet/50 transition-all duration-300 cursor-pointer w-full"
          >
            <div className="w-14 h-14 rounded-full bg-neon-violet/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-6 h-6 text-neon-violet" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">WhatsApp</h3>
            <p className="text-muted-foreground text-sm">Direct Chat Available</p>
          </motion.button>

          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glow-card rounded-2xl p-6 text-center md:col-span-2 lg:col-span-1 hover:border-primary/50 transition-all duration-300 cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">Location</h3>
            <p className="text-muted-foreground text-sm">Erode, Tamilnadu</p>
          </motion.div>
        </div>

        {/* Mobile Auto-rotating carousel (visible on mobile only) */}
        <div className="md:hidden relative max-w-md mx-auto mb-16 overflow-hidden px-12">
          {/* Left Arrow */}
          <button
            onClick={() => {
              setCurrentIndex((prev) => (prev - 1 + contactCards.length) % contactCards.length);
              setIsPaused(true);
              setTimeout(() => setIsPaused(false), 100);
            }}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-accent/20 hover:border-accent/50 transition-all duration-300"
            aria-label="Previous contact"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => {
              setCurrentIndex((prev) => (prev + 1) % contactCards.length);
              setIsPaused(true);
              setTimeout(() => setIsPaused(false), 100);
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-accent/20 hover:border-accent/50 transition-all duration-300"
            aria-label="Next contact"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>

          <AnimatePresence mode="wait">
            {(() => {
              const currentCard = contactCards[currentIndex];
              const CurrentIcon = currentCard.icon;
              const CardWrapper = motion.div;
              const cardProps = currentCard.onClick
                ? {
                    onClick: (e: any) => {
                      currentCard.onClick();
                    }
                  }
                : {};

              return (
                <CardWrapper
                  key={currentIndex}
                  {...cardProps}
                  drag={false}
                  initial={{ x: 300, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -300, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className={`glow-card rounded-2xl p-6 text-center group ${currentCard.borderColor} transition-all duration-300 cursor-pointer block`}
                >
                  <div className={`w-14 h-14 rounded-full ${currentCard.bgColor} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <CurrentIcon className={`w-6 h-6 text-${currentCard.color}`} />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">{currentCard.title}</h3>
                  <p className="text-muted-foreground text-sm break-all">{currentCard.description}</p>
                </CardWrapper>
              );
            })()}
          </AnimatePresence>

          {/* Navigation dots */}
          <div className="flex justify-center gap-2 mt-6">
            {contactCards.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-accent w-8' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to contact option ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Footer bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="border-t border-border/30 pt-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo and brand */}
            <div className="flex items-center gap-4">
              <AnimatedQLogo size="sm" />
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">Quadcore Solutions</h3>
                <p className="text-xs text-muted-foreground">Hardware • Full-Stack • AI</p>
              </div>
            </div>

            {/* Copyright */}
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Quadcore Solutions. All rights reserved.
            </p>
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
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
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
    </footer>
  );
};

export default ContactSection;
