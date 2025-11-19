import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ShinyText({ 
  children, 
  className = "",
  shimmerWidth = 100,
  duration = 3,
  disabled = false,
  ...props 
}) {
  return (
    <motion.span
      className={cn(
        "relative inline-block overflow-hidden",
        disabled && "pointer-events-none",
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {!disabled && (
        <motion.span
          className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/80 to-transparent"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black, transparent)",
          }}
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{
            duration: duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      )}
    </motion.span>
  );
}

export default ShinyText;
