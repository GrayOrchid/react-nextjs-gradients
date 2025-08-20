import ColorInput from "../colorInput/ColorInput"
import RangeInput from "../rangeInput/RangeInput"

const CreateGenerateInputsListItem = ({ handleChangeColor, color, index, hadnldeRemoveColor, colorsLength }: any) => {
    return (
        <div className="create-gradient-inputs-list--item">
            {colorsLength > 2 && (<span className="create-gradient-inputs-list--item-remove" onClick={() => hadnldeRemoveColor(color.id)}>X</span>
            )}
            <ColorInput value={color.color} handleChangeColor={handleChangeColor} index={index} />
            <RangeInput value={color.percent} handleChangeColor={handleChangeColor} index={index} color={color.color} />
        </div>
    )
}
export default CreateGenerateInputsListItem