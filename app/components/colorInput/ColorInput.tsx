import './colorInput.css'
const ColorInput = ({handleChangeColor,index,value}:any)=>{
    console.log(value);
    
    return(
        <input  className="color-input" type='color'  value={value} onChange={(e)=>handleChangeColor(e,index,'color')}/>
    )
}

export default ColorInput