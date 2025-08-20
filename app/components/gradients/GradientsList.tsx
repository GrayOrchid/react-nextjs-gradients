'use client'
import { Gradient } from "@/app/interfaces"
import GradientCard from "./GradientCard"
import './gradients.css'
import { usePagination } from "@/hooks/UsePagination"
import { AnimatePresence } from "framer-motion"


interface GradientsProps {
    gradients: Gradient[]
}

export default function GradientsList({ gradients }: GradientsProps) {
    const count = usePagination({ propCount: 24 })
    console.log(gradients.length);
    
    return (
        <div className="gradients">
            <div className="gradients__content">
                <AnimatePresence>
                    {
                        gradients.slice(0, count).map((gradient, index) => (
                            <GradientCard gradient={gradient} key={index} />
                        ))
                    }
                </AnimatePresence>
            </div>
        </div>
    );
}
