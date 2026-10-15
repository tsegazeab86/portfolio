import { motion } from 'framer-motion'

const variants = {
  hidden: (dir) => ({ opacity: 0, y: dir === 'up' ? 32 : 0, x: dir === 'left' ? -32 : dir === 'right' ? 32 : 0 }),
  visible: { opacity: 1, y: 0, x: 0 },
}

export default function Reveal({ children, delay = 0, direction = 'up', className, as = 'div' }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      custom={direction}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}
