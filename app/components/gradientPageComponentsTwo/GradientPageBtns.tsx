'use client'
import './gradientPageComponents.css'
import { Gradient } from '@/app/interfaces';
import CssCode from './CssCode';
import { FaEye, FaArrowRotateLeft, FaArrowRotateRight, FaHeart, FaCopy, FaX } from "react-icons/fa6";
import { useDispatch } from 'react-redux';
import { useCheckIsAdded } from '@/hooks/useCheckIsAdded';
import { addToFavoriteList, copyText, removeGradient } from '@/redux/slices/gradientSlice';

interface GradientPageInfoProps {
    gradient: Gradient,
    deg: any,
    setDeg: Function
    showCircularInput: boolean
    setShowCircularInput: Function,
    mappingColors: any
}

export default function GradientPageBtns({ setDeg, deg, gradient, setShowCircularInput, showCircularInput, mappingColors }: GradientPageInfoProps) {
    const { name, colors } = gradient
    const dispatch = useDispatch()
    const isAdded = useCheckIsAdded({ gradient });

    return (
        <div className='gradient-page-btns'>
            <div className="gradient-page-btns__content">
                <FaCopy className='gradient-page-btns__icon' onClick={() => dispatch(copyText(`background: linear-gradient(${deg}deg,${mappingColors})`))} />
                {isAdded ?
                    <FaX className='gradient-page-btns__icon' onClick={() => dispatch(removeGradient(name))} />
                    :
                    <FaHeart className='gradient-page-btns__icon' onClick={() => dispatch(addToFavoriteList(gradient))} />
                }
                <FaEye className='gradient-page-btns__icon' onClick={() => setShowCircularInput(!showCircularInput)} />
                <FaArrowRotateLeft className='gradient-page-btns__icon' onClick={() => setDeg((deg - 90 + 360) % 360)} />
                <FaArrowRotateRight className='gradient-page-btns__icon' onClick={() => setDeg((deg + 90 + 360) % 360)} />
                <CssCode deg={deg} currentGradient={gradient} mappingColors={mappingColors} />
            </div>
        </div>
    )
}
