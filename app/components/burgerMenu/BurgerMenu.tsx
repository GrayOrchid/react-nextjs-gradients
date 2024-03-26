'use client'
import './burgerMenu.css'
import React, { useEffect, useState } from 'react'
import BurgerMenuButton from './BurgerMenuButton'
import { AnimatePresence, motion } from 'framer-motion'
import BurgerMenuContent from './BurgerMenuContent'
import { useParams } from 'next/navigation'

export default function BurgerMenu() {
    const [show, setShow] = useState<boolean>(false)
    const params = useParams()
    const DOMbody = typeof window !== 'undefined' ? document.querySelector('body') : null;

    useEffect(() => {
        show ? DOMbody?.classList.add('--remove-scroll') : DOMbody?.classList.remove('--remove-scroll')
    }, [show])

    useEffect(() => {
        setTimeout(() => {
            setShow(false)
        }, 500);
    }, [params])


    return (
        <>
            <BurgerMenuButton setShow={setShow} show={show} />
            <AnimatePresence>
                {show && (
                    <motion.div className='burger-menu'
                        onClick={() => setShow(!show)}
                        initial={{ opacity: 0, }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, }}
                        transition={{ duration: .2, }}
                    >
                        <BurgerMenuContent show={show} />
                    </motion.div >
                )}
            </AnimatePresence>
        </>

    )
}
