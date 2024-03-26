'use client'
import './snackBar.css'
import { setIsCopied } from '@/redux/slices/gradientSlice'
import { userAppSelector } from '@/redux/store'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { FaCopy } from "react-icons/fa6";
import { AnimatePresence, motion } from 'framer-motion'


export default function SnackBar() {
    const isCopied = userAppSelector((state) => state.gradients.isCopied)
    const dispatch = useDispatch()

    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch(setIsCopied(false))
        }, 2000);
        return () => clearTimeout(timer)
    }, [isCopied])

    return (
        <AnimatePresence>
            {isCopied && (
                <motion.div className='snackbar'
                    initial={{ y: 200, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 200, opacity: 0 }}
                    transition={{ type: "spring" }}
                >
                    <div className='snackbar__content'>
                        <p className='snackbar__text'>
                            <FaCopy />
                            Скопиравано
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
