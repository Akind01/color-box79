import Button from '@mui/material/Button';
import './ColorBox.css'
import { useState } from 'react'

function ColorBox() {
    const [colorInput, setColorInput] = useState('');

    const [boxColor, setBoxColor] = useState({
        backgroundColor: "white",
        height: "400px",
        width: "400px",
        borderRadius: "10px"
    });

    const eventHandler = (event) => {
        setColorInput(event.target.value);
    };

    const applyColor = () => {
        if (colorInput.trim() !== '') {
            setBoxColor((currVal) => ({
                ...currVal,
                backgroundColor: colorInput
            }));
            setColorInput('');
        }else if(colorInput.trim() === ''){
            setBoxColor((currVal) => ({
                ...currVal,
                backgroundColor: "white"
            }));
        }
    };

    return (
        <>
            <h1 className='head'>Color Box-79</h1>
            <div style={boxColor}></div>

            <input
                className='inputBox'
                placeholder='Enter Color Name'
                value={colorInput}
                onChange={eventHandler}
                style={{ marginTop: '20px', padding: '8px', fontSize: '16px' }}
            />
            <br />
            <Button 
            className='btn-matUI'
            variant="text"
            size='medium' 
            onClick={applyColor}
            type='submit'
            sx={{
                userSelect: 'none',
                height:'33px',
                border: '0.3px solid black',
                background:'local',
                color: 'black',
            }}
            >
                <i class="fa-solid fa-check">
            </i></Button>
        </>
    );
}

export default ColorBox;

  