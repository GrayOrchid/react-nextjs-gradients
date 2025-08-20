'use client'
import '../gradientPage.css'
import gradientsArray from '@/app/gradientsArray'
import { Gradient } from '@/app/interfaces';
import { useParams } from 'next/navigation'
import { useState } from 'react';
import GradientPageBtns from '@/app/components/gradientPageComponentsTwo/GradientPageBtns';
import GradientPageCircularInput from '@/app/components/gradientPageComponentsTwo/GradientPageCircularInputs';

export default function GradientPage() {
    const router = useParams()
    const [deg, setDeg] = useState<any>(0)
    const [showCircularInput, setShowCircularInput] = useState<boolean>(true)
    const gradient: Gradient = gradientsArray.find((e) => e.name.replace(/[\s\p{P}]+/gu, '') === router.name)!;
    const mappingColor = gradient?.colors.map((color) => (
        `${color.color}${color.percent ? ` ${color.percent}%` : ''}`
    )).join(', ');

    return (
        <div className='gradient-page' style={{
            background: `linear-gradient(${deg}deg,${mappingColor})`,
        }}>
            <GradientPageBtns gradient={gradient} deg={deg} setDeg={setDeg} showCircularInput={showCircularInput} setShowCircularInput={setShowCircularInput} mappingColors={mappingColor} />

            <div className='gradient-page--circular'>
                <GradientPageCircularInput deg={deg} setDeg={setDeg} colors={gradient?.colors} showCircularInput={showCircularInput} arcBackgroundColor={gradient.colors[0].color} arcColor={gradient.colors[1].color} />
            </div>
        </div>
    )
}
