'use client'
import React, { useState } from 'react'
import { FaCode } from "react-icons/fa";
import Modal from '../modal/Modal';
import { Gradient } from '@/app/interfaces';
import { FaCopy } from 'react-icons/fa6';
import { useDispatch } from 'react-redux';
import { copyText } from '@/redux/slices/gradientSlice';


interface GradientPageInfoProps {
    currentGradient: Gradient,
    deg: any,
    mappingColors:any
}

export default function CssCode({ deg, currentGradient,mappingColors }: GradientPageInfoProps) {
    const dispatch = useDispatch()
    const [open, setOpen] = useState<boolean>(false);
    
        
    return (
        <>
            <FaCode className='gradient-page-btns__icon' onClick={() => setOpen(true)} />
            <div className='css-code'>
                <Modal open={open} setOpen={setOpen}>
                    <div className='css-code__content'>
                        <p className='css-code__title'>Css Code</p>
                        <div className='css-code__item'>
                            <span className='css-code__text __2aa198'>background:</span>
                            <span className='css-code__text __ffa751'>{currentGradient.colors[0].color}</span>
                            <span className='css-code__text '>;</span>
                        </div>
                        <div className='css-code__item'>
                            <span className='css-code__text __2aa198'>background:</span>
                            <span className='css-code__text __476da5'>-webkit-linear-gradient</span>
                            <span className='css-code__text'>{'('}</span>
                            <span className='css-code__text __a811da'>{deg}deg,</span>
                            <span className='css-code__text __ffa751'>{mappingColors}</span>
                            <span className='css-code__text'>{')'}</span>
                            <span className='css-code__text '>;</span>
                        </div>
                        <div className='css-code__item'>
                            <span className='css-code__text __2aa198'>background:</span>
                            <span className='css-code__text __476da5'>linear-gradient</span>
                            <span className='css-code__text'>{'('}</span>
                            <span className='css-code__text __a811da'>{deg}deg,</span>
                            <span className='css-code__text __ffa751'>{mappingColors}</span>
                            <span className='css-code__text'>{')'}</span>
                            <span className='css-code__text '>;</span>
                        </div>
                        <div className='css-code__content-copy-btn'
                            onClick={() => dispatch(copyText(`
                            background:${currentGradient.colors[0].color};
                            background: linear-gradient(${deg}deg,${mappingColors});
                            background: -webkit-linear-gradient(${deg}deg,${mappingColors});
                        `))}
                        >
                            <p className='css-code__content-copy-btn-text'>Скопировать</p>
                            <FaCopy className='css-code__content-copy-btn-icon' />
                        </div>
                    </div>
                </Modal>
            </div>
        </>
    )
}
