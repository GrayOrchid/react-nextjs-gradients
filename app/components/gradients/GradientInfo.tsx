'use client'
import { Gradient } from '@/app/interfaces'
import { copyText } from '@/redux/slices/gradientSlice'
import { useDispatch } from 'react-redux'

interface GradientInfoProps {
    deg: any,
    setDeg: Function,
    gradient: Gradient,
}

export default function GradientInfo({ deg, gradient }: GradientInfoProps) {
    const dispatch = useDispatch();
    
    return (
        <div className='gradients__card-info'>
             <h3 className="gradients__card-info-title">{gradient.name}</h3>
           <div className="gradients__card-info-colors">
                {gradient.colors.map((color:any, index) => (
                    <p className="gradients__card-info-color" key={index} onClick={() => dispatch(copyText(color.color))}>{color.color}</p>
                ))}
            </div>
             <span className='gradients__card-info-deg'>
                {deg} deg
            </span> 
        </div>
    )
}
