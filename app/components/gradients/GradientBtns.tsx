'use client'
import { Gradient } from '@/app/interfaces';
import { addToFavoriteList, copyText, removeGradient } from '@/redux/slices/gradientSlice';
import { FaArrowRotateLeft, FaArrowRotateRight, FaHeart, FaCopy, FaX } from "react-icons/fa6";
import { useDispatch } from 'react-redux'
import { useCheckIsAdded } from '@/hooks/useCheckIsAdded';


interface GradientBtnsProps {
    deg: any,
    setDeg: Function
    gradient: Gradient
}

export default function GradientBtns({ deg, gradient, setDeg }: GradientBtnsProps) {
    const { name, colors } = gradient
    const dispatch = useDispatch()
    const isAdded = useCheckIsAdded({ gradient });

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
                                background:${colors[0]};
                                background: linear-gradient(${deg}deg,${colors});
                                background: -webkit-linear-gradient(${deg}deg,${colors});
               `))} />
            </div>
        </div>
    )
}



