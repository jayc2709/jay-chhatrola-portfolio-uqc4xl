import { Variants } from 'framer-motion';
  
export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6 } }
};

export const staggerContainer: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } }
};

export const staggerFast: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04 } }
};

export const charReveal: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

export const slideInLeft: Variants = {
    hidden: { opacity: 0, x: -32 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export const slideInRight: Variants = {
    hidden: { opacity: 0, x: 32 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

export const fadeInScale: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
};

export const slideInFromBottom: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
};

export const tiltOnHover = {
    rest: { rotate: 0, scale: 1 },
    hover: {
        rotate: -2,
        scale: 1.05,
        transition: { duration: 0.3, ease: 'easeOut' }
    }
};

export const glowOnHover = {
    rest: { boxShadow: '0 0 0 rgba(255, 107, 107, 0)' },
    hover: {
        boxShadow: '0 20px 60px rgba(255, 107, 107, 0.3)',
        transition: { duration: 0.3 }
    }
};

export const staggerFastest: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.05 } }
};
