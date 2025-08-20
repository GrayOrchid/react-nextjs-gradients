import './rangeInput.css'
import { Range } from "react-range";
import { ChangeEvent } from 'react';

const RangeInput = ({ handleChangeColor, index, value,color }: any) => {
  return (
    <Range
      label="Select your value"
      step={1}
      min={0}
      max={100}
      values={[value]}
      onChange={(values) => {
        const syntheticEvent = {
          target: { value: values[0].toString() }
        } as ChangeEvent<HTMLInputElement>;
        handleChangeColor(syntheticEvent, index, 'percent');
      }}
      renderTrack={({ props, children }) => (
        <div
          {...props}
          style={{
            ...props.style,
            height: "10px", 
            width: "200px",
            borderRadius: "5px",
           background: 'rgba(0, 0, 0, 0.1)',
            position: 'relative',
          }}
        >
          <div style={{
            position: 'absolute',
            height: '100%',
            width: `${value}%`, 
            backgroundColor: color, 
            borderRadius: "5px",
          }} />
          {children}
        </div>
      )}
      renderThumb={({ props }) => (
        <div
          {...props}
          key={props.key}
          style={{
            ...props.style,
            height: "25px", 
            width: "25px",
            backgroundColor: color, 
            border: 'none', 
            borderRadius: "50%",
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.15)',
            outline:'none',
          }}
        />
      )}
    />
  );
};

export default RangeInput;