import CircularSlider from "react-circular-slider-svg";
import { motion, AnimatePresence } from "framer-motion"


interface GradientPageCircularInputProps {
    deg: number,
    setDeg: (value: number) => void,
    colors: any
    showCircularInput: boolean,
    arcBackgroundColor:any,
    arcColor:any
}



export default function GradientPageCircularInput({ deg, setDeg, colors, showCircularInput ,arcColor,arcBackgroundColor}: GradientPageCircularInputProps) {
    return (
        <AnimatePresence>
            {showCircularInput && (
                <motion.div className="circular-slider"
                    initial={{ y: 300, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 300, opacity: 0 }}
                    transition={{ type: "spring" }}
                >
                    <CircularSlider
                        size={250}
                        trackWidth={7}
                        minValue={0}
                        maxValue={361}
                        startAngle={1}
                        endAngle={360}
                        arcBackgroundColor={arcColor}
                        angleType={{
                            direction: "cw",
                            axis: "-y"
                        }}
                        handle1={{
                            value: deg,
                            onChange: v => setDeg(Math.floor(v))
                        }}
                        arcColor={arcBackgroundColor}
                    />
                    <h1 className="circular-slider__deg">{deg} deg</h1>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
