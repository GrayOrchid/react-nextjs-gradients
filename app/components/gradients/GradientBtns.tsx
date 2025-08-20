'use client'
import { addToFavoriteList, copyText, gradients, removeGradient } from '@/redux/slices/gradientSlice';
import { FaArrowRotateLeft, FaArrowRotateRight, FaHeart, FaCopy, FaX } from "react-icons/fa6";
import { useDispatch } from 'react-redux'
import { useCheckIsAdded } from '@/hooks/useCheckIsAdded';
import { Gradient } from '@/app/interfaces';


interface GradientBtnsProps {
    deg: any,
    setDeg: Function
    gradientName: string,
    gradient: Gradient,
    colors: any
}

export default function GradientBtns({ deg, gradient, setDeg, colors }: GradientBtnsProps) {
    const dispatch = useDispatch()
    const isAdded = useCheckIsAdded({ gradient });
    const { name } = gradient
    return (
        <div className='gradients__card-btns'>
            <div className="gradients__card-btns-row">
                <FaArrowRotateLeft className='gradients__card-btn' onClick={() => setDeg((deg - 90 + 360) % 360)} />
                <FaArrowRotateRight className='gradients__card-btn' onClick={() => setDeg((deg + 90 + 360) % 360)} />
            </div>
            <div className="gradients__card-btns-row">
                {isAdded ?
                    <FaX className='gradients__card-btn' onClick={() => dispatch(removeGradient(name))} />
                    :
                    <FaHeart className='gradients__card-btn' onClick={() => dispatch(addToFavoriteList(gradient))} />
                }
                <FaCopy className='gradients__card-btn' onClick={() => dispatch(copyText(`
                                background:${gradient.colors[0].color};
                                background: linear-gradient(${deg}deg,${colors});
                                background: -webkit-linear-gradient(${deg}deg,${colors});
               `))} />
            </div>
        </div>
    )
}



