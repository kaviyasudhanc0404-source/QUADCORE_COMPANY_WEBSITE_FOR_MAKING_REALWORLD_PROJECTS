import { motion } from "framer-motion";

interface AnimatedQLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeClasses = {
  sm: "w-12 h-12",
  md: "w-20 h-20",
  lg: "w-32 h-32",
  xl: "w-48 h-48",
};

const AnimatedQLogo = ({ size = "lg", className = "" }: AnimatedQLogoProps) => {
  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      {/* Outer rotating ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-neon-cyan/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{
          boxShadow: "0 0 20px hsl(var(--neon-cyan) / 0.3)",
        }}
      />
      
      {/* Middle rotating ring - reverse */}
      <motion.div
        className="absolute inset-2 rounded-full border border-neon-violet/40"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        style={{
          boxShadow: "0 0 15px hsl(var(--neon-violet) / 0.3)",
        }}
      />
      
      {/* Inner pulsing circle */}
      <motion.div
        className="absolute inset-4 rounded-full bg-gradient-to-br from-secondary/20 to-accent/20"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{
          boxShadow: "inset 0 0 30px hsl(var(--accent) / 0.2)",
        }}
      />
      
      {/* The Q letter */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          filter: [
            "drop-shadow(0 0 10px hsl(var(--accent) / 0.8))",
            "drop-shadow(0 0 25px hsl(var(--accent) / 1))",
            "drop-shadow(0 0 10px hsl(var(--accent) / 0.8))",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span 
          className="font-display font-bold text-gradient"
          style={{
            fontSize: size === "xl" ? "5rem" : size === "lg" ? "3.5rem" : size === "md" ? "2rem" : "1.25rem",
          }}
        >
          Q
        </span>
      </motion.div>
      
      {/* Lightning accents */}
      <motion.div
        className="absolute -top-1 left-1/2 w-0.5 h-3 bg-accent rounded-full"
        animate={{
          opacity: [0, 1, 0],
          scaleY: [0.5, 1, 0.5],
        }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
      />
      <motion.div
        className="absolute -bottom-1 left-1/2 w-0.5 h-3 bg-neon-violet rounded-full"
        animate={{
          opacity: [0, 1, 0],
          scaleY: [0.5, 1, 0.5],
        }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
      />
      <motion.div
        className="absolute top-1/2 -left-1 w-3 h-0.5 bg-accent rounded-full"
        animate={{
          opacity: [0, 1, 0],
          scaleX: [0.5, 1, 0.5],
        }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute top-1/2 -right-1 w-3 h-0.5 bg-neon-violet rounded-full"
        animate={{
          opacity: [0, 1, 0],
          scaleX: [0.5, 1, 0.5],
        }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0.75 }}
      />
    </div>
  );
};

export default AnimatedQLogo;
