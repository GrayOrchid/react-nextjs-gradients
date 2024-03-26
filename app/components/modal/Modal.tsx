'use client'
import { AnimatePresence, motion } from 'framer-motion';
import './modal.css'

type ModalProps = {
    children: React.ReactNode;
    open: boolean;
    setOpen: Function
};

export default function Modal({ children, setOpen, open }: ModalProps) {
    return (
        <AnimatePresence>
            {
                open && (
                    <motion.div className='modal' onClick={() => setOpen(false)}
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                    >
                        <motion.div className="modal__body" onClick={(e) => e.stopPropagation()}
                            initial={{ y: 0, opacity: 1 }}
                            transition={{ type: "spring", duration: 1 }}>
                            {children}
                        </motion.div>
                    </motion.div>
                )
            }
        </AnimatePresence>
    )
}
