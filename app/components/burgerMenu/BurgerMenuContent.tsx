import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import BurgerNavList from './BurgerNavList'
import BurgerNavMenuContacts from './BurgerNavMenuContacts'

interface BurgerMenuProps {
    show: boolean
}

export default function BurgerMenuContent({ show }: BurgerMenuProps) {
    return (
        <AnimatePresence>
            {show && (
                <motion.div className='burger-menu__content'
                    onClick={(e) => e.stopPropagation()}
                    initial={{ x: -100, }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: .4 }}
                    exit={{ x: -100, opacity: 0 }}
                >
                    <nav className='burger-menu__nav'>
                        <BurgerNavList />
                        <BurgerNavMenuContacts />
                    </nav>
                </motion.div>)}
        </AnimatePresence>
    )
}
