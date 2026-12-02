import { motion } from "motion/react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Reveal({ children, className = "", ...props }) {
  return (
    <motion.div
      {...props}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -40px 0px" }}
      variants={containerVariants}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({ children, className = "", ...props }) {
  return (
    <motion.div {...props} className={className} variants={itemVariants}>
      {children}
    </motion.div>
  )
}
