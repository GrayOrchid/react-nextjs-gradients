'use client'
import { useParams } from 'next/navigation'
import './createGradient.css'
import { useEffect, useState } from "react"
import CreateGenerateInputsList from '../components/createGradientInputs/CreateGradientInputsList'
import GradientPageCircularInput from '../components/gradientPageComponentsTwo/GradientPageCircularInputs'
import GlassmorphismCard from '../components/glassmorphismCard/GlassmorphismCard'
import GradientPageBtns from '../components/gradientPageComponentsTwo/GradientPageBtns'
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
const Page = () => {
    const router = useParams()
    const [deg, setDeg] = useState<any>(253)
    const [showCircularInput, setShowCircularInput] = useState<boolean>(true)
    const [showInterface, setShowInterface] = useState(true)
    const [name, setName] = useState<string>('Enter U Gradient Name')
    const [colorsData, setColorsData] = useState<any>({
        deg: deg,
        name: 'NEW',
        colors: [
            {
                id: 0,
                color: '#000000',
                percent: 22
            },
            {
                id: 1,
                color: '#d01616',
                percent: 52
            }
        ]
    });


    const handleAddColor = () => {
        const newColor = {
            color: '#000000',
            percent: 0,
            id: uuidv4(),
        };
        setColorsData({
            ...colorsData,
            colors: [...colorsData.colors, newColor]
        });
    };

    const hadnldeRemoveColor = (id: any) => {
        const newColors = colorsData.colors.filter((color: any) => id !== color.id);
        setColorsData({ ...colorsData, colors: newColors });
    };
    useEffect(() => {
        colorsData.deg = deg
    }, [deg])

    const mappingColor = colorsData?.colors.map((color: any) => (`${color.color} ${color.percent}%`)).join(', ');
    return (
        <div className='create-gradient-page' style={{
            background: `linear-gradient(${colorsData.deg}deg, ${mappingColor})`
        }}>
            <GradientPageBtns gradient={colorsData} deg={deg} setDeg={setDeg} showCircularInput={showInterface} setShowCircularInput={setShowInterface} mappingColors={mappingColor} />
            <div className='create-gradient-page--interface'>
                <AnimatePresence>
                    {showInterface && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                        >
                            <GlassmorphismCard>
                                <div className='create-gradient-page--content'>
                                    <input className='create-gradient-page--content-name' value={name} onChange={(e)=>setName(e.target.value)} />
                                    <GradientPageCircularInput deg={deg} setDeg={setDeg} arcBackgroundColor={colorsData.colors[0].color} arcColor={colorsData.colors[1].color} showCircularInput={showCircularInput} colors={undefined} />
                                    <CreateGenerateInputsList colorsData={colorsData} setColorsData={setColorsData} hadnldeRemoveColor={hadnldeRemoveColor} />
                                    {
                                        colorsData.colors.length <= 6 && (
                                            <button className='create-gradient-page--add-btn' onClick={handleAddColor}>Add Color</button>
                                        )
                                    }
                                </div>
                            </GlassmorphismCard>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

export default Page;