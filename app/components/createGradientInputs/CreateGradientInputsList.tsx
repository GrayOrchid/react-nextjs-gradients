import { ChangeEvent } from "react";
import CreateGenerateInputsListItem from "./CreateGradientInputsListItem";
import './createGradientInputs.css'
const CreateGenerateInputsList = ({ colorsData ,setColorsData,hadnldeRemoveColor}: any) => {
    
    const handleChangeColor = (e: ChangeEvent<HTMLInputElement>, index: number, type: string) => {
        const newValue = type === 'percent' ? parseInt(e.target.value) : e.target.value;

        const updatedColors = colorsData.colors.map((color:any, i:number) => {
            if (i === index) {
                return { ...color, [type]: newValue };
            }
            return color;
        });

        setColorsData({
            ...colorsData,
            colors: updatedColors
        });
    };


    return (
        <div className="create-gradient-inputs-list">
            {
                colorsData.colors.map((color: any, index: number) => (
                    <CreateGenerateInputsListItem handleChangeColor={handleChangeColor} color={color} index={index} hadnldeRemoveColor={hadnldeRemoveColor} colorsLength={colorsData.colors.length}/>
                ))
            }
        </div>
    )
}

export default CreateGenerateInputsList