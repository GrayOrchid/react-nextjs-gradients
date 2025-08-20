import { Navigation } from '@/app/interfaces'
import Link from 'next/link'
import React from 'react'
import { motion } from 'framer-motion'
import { listVariants } from '@/app/animations'


export default function BurgerNavList() {
    const navItems: Navigation[] = [
        {
            text: 'На главную',
            link: '/',
        },
                {
            text: 'Создать гредиент',
            link: '/create-gradient',
        },
        {
            text: 'Избранное',
            link: '/favorites',
        },
       
        // {
        //     text: 'О нас',
        //     link: '/',
        // },
    ]

    return (
        <ul className='burger-menu__nav-list'>
            {
                navItems.map((item, index) => (
                    <motion.li className="burger-menu__nav-list-item"
                        key={index}
                        variants={listVariants}
                        animate='visible'
                        initial='hidden'
                        custom={index}
                    >
                        <Link className='burger-menu__nav-list-item-link' href={item.link}>{item.text}</Link>
                    </motion.li>
                ))
            }
        </ul>
    )
}
