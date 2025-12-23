import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useState } from "react";
import AnimatedQLogo from "./AnimatedQLogo";
import { Button } from "./ui/button";
import heroBg from "@/assets/hero-bg.jpg";
const HeroSection = () => {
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
  return <section className="relative min-h-screen flex items-center overflow-hidden" style={{
    backgroundImage: `url(${heroBg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundBlendMode: 'overlay'
  }}>
      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-background/85" />
      
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-violet/10 rounded-full blur-3xl" animate={{
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.5, 0.3]
      }} transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }} />
        <motion.div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" animate={{
        scale: [1.2, 1, 1.2],
        opacity: [0.3, 0.5, 0.3]
      }} transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 2
      }} />
        <motion.div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-violet/10 rounded-full blur-3xl" animate={{
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.5, 0.3]
      }} transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }} />
        <motion.div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" animate={{
        scale: [1.2, 1, 1.2],
        opacity: [0.3, 0.5, 0.3]
      }} transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 2
      }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          ease: "easeOut"
        }} className="space-y-6 sm:space-y-8 relative z-10">
            {/* Logo */}
            <motion.div initial={{
            opacity: 0,
            scale: 0.8
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.6,
            delay: 0.2
          }} className="flex justify-center lg:justify-start">
              <AnimatedQLogo size="lg" />
            </motion.div>

            {/* Heading */}
            <div className="space-y-3 sm:space-y-4 text-center lg:text-left">
              <motion.h1 initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.6,
              delay: 0.3
            }} className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight drop-shadow-[0_0_10px_rgba(0,0,0,0.8)]">
                <span className="text-white font-black">Quadcore</span>
                <br />
                <span className="text-gradient font-black drop-shadow-[0_0_15px_hsl(var(--neon-violet)/0.5)]">Solutions</span>
              </motion.h1>
              
              <motion.p initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.6,
              delay: 0.4
            }} className="font-display text-base sm:text-lg md:text-xl text-accent font-bold tracking-wide drop-shadow-[0_0_8px_hsl(var(--accent)/0.6)]">
                Hardware, Full-Stack & AI-Powered Project Solutions
              </motion.p>
            </div>

            {/* Description */}
            <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.5
          }} className="text-base sm:text-lg text-white/90 font-medium leading-relaxed max-w-lg mx-auto lg:mx-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] text-center lg:text-left">
              Transform your ideas into reality with cutting-edge technology solutions. 
              From IoT and embedded systems to AI-powered applications, we deliver 
              industry-grade projects that push boundaries.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.6
          }} className="flex flex-col sm:flex-row gap-3 sm:gap-4 relative z-10 max-w-lg mx-auto lg:mx-0">
              <Button 
                variant="cta" 
                size="lg"
                className="group relative z-10 w-full sm:w-auto text-sm sm:text-base"
                onClick={() => window.open(googleFormUrl, "_blank")}
              >
                <span className="hidden sm:inline">Submit Project Requirement</span>
                <span className="sm:hidden">Submit Project</span>
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="group relative z-10 w-full sm:w-auto text-sm sm:text-base"
                onClick={() => setShowWhatsAppDialog(true)}
              >
                <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Chat on WhatsApp
              </Button>
            </motion.div>
          </motion.div>

          {/* Right visual */}
          <motion.div initial={{
          opacity: 0,
          x: 50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.4
        }} className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-lg aspect-square">
              {/* Central orb */}
              <motion.div className="absolute inset-10 rounded-full bg-gradient-to-br from-secondary/30 via-accent/20 to-neon-violet/30" animate={{
              scale: [1, 1.05, 1],
              rotate: [0, 5, 0]
            }} transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }} style={{
              boxShadow: "0 0 60px hsl(var(--accent) / 0.3), inset 0 0 60px hsl(var(--neon-violet) / 0.2)"
            }} />
              
              {/* Orbiting rings */}
              <motion.div className="absolute inset-0 rounded-full border border-accent/20" animate={{
              rotate: 360
            }} transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-accent rounded-full shadow-[0_0_20px_hsl(var(--accent))]" />
              </motion.div>
              
              <motion.div className="absolute inset-8 rounded-full border border-neon-violet/20" animate={{
              rotate: -360
            }} transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-neon-violet rounded-full shadow-[0_0_15px_hsl(var(--neon-violet))]" />
              </motion.div>
              
              <motion.div className="absolute inset-16 rounded-full border border-neon-lightning/20" animate={{
              rotate: 360
            }} transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}>
                <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-neon-blue rounded-full shadow-[0_0_10px_hsl(var(--electric-blue))]" />
              </motion.div>

              {/* Central Q */}
              <div className="absolute inset-0 flex items-center justify-center">
                <AnimatedQLogo size="xl" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2" animate={{
      y: [0, 10, 0]
    }} transition={{
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }}>
        <div className="w-6 h-10 border-2 border-accent/30 rounded-full flex items-start justify-center p-2">
          <motion.div className="w-1.5 h-1.5 bg-accent rounded-full" animate={{
          y: [0, 12, 0]
        }} transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }} />
        </div>
      </motion.div>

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
    </section>;
};
export default HeroSection;