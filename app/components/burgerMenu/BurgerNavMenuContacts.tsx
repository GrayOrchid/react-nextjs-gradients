import { Contacts } from '@/app/interfaces'
import React from 'react'
import { FaVk, FaTelegram, FaGithub } from "react-icons/fa";
import { motion } from 'framer-motion'
import { listVariants } from '@/app/animations';

export default function BurgerNavMenuContacts() {
    const contacts: Contacts[] = [
        {
            item: <FaGithub />,
            link: 'https://github.com/GrayOrchid'
        },
        {
            item: <FaTelegram />,
            link: 'https://t.me/HeWillSmileAgain'
        },
        {
            item: <FaVk />,
            link: 'https://vk.com/cyberabrek'
        },
    ]

    return (
        <ul className='burger-menu__contacts-list'>
            {
                contacts.map((e, index) => (
                    <motion.li className='burger-menu__contacts-list-item'
                        key={index}
                        variants={listVariants}
                        animate='visible'
                        initial='hidden'
                        custom={index}
                    >
                        <a className='burger-menu__contacts-list-link' href={e.link} >
                            {e.item}
                        </a>
                    </motion.li>
                ))
            }
        </ul>
    )
}
