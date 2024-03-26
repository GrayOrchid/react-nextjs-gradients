'use client'
import { Gradient } from '@/app/interfaces'
import React, { useState } from 'react'
import GradientBtns from './GradientBtns'
import GradientInfo from './GradientInfo'
import Link from 'next/link'
import { FaArrowAltCircleDown } from "react-icons/fa";
import { motion } from "framer-motion"

interface GradientProps {
  gradient: Gradient,
}

export default function GradientCard({ gradient }: GradientProps) {
  const [deg, setDeg] = useState<any>(0)
  const gradientName = gradient.name.replace(/[\s\p{P}]+/gu, '')

  return (
    <motion.div
      className='gradients__card'
      key={gradient.name}
      style={{
        background: `linear-gradient(${deg}deg,${gradient.colors})`,
      }}
      layout
      animate={{ scale: 1 }}
      initial={{ scale: 0 }}
      transition={{
        duration: .2,
        type: 'tween'
      }}
      exit={{ opacity: 0, scale: 0 }}
    >
      <div className="gradients__card-content">
        <GradientBtns deg={deg} setDeg={setDeg} gradient={gradient} />
        <GradientInfo deg={deg} setDeg={setDeg} gradient={gradient} />
        <Link className='gradients__card-content-open-gradient-page' href={`gradient-page/${gradientName}`}>
          <FaArrowAltCircleDown className='gradients__card-content-open-gradient-page-icon' />
        </Link>
      </div>
    </motion.div>
  )
}
