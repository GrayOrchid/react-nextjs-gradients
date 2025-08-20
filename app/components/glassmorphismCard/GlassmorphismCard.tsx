import './glassmorphismCard.css'
import { ReactNode } from "react"

type Props = {
    size?:string,
    children:ReactNode
}


const GlassmorphismCard = ({size,children}:Props)=>{
return (
    <div className="glassmorphism-card">
        {children}
    </div>
)
}
export default GlassmorphismCard
