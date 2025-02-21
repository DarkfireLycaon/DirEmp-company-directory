import React, { useEffect, useState } from 'react';
import Config from '../Config';

const Select = ({ selected, value }) => {
    const [options, setOptions] = useState([]);

    useEffect(() => {
        getOptions();
    }, []);

    const getOptions = async () => {
        try {
            const response = await Config.getCategoryAll();
            setOptions(response.data);
        } catch (error) {
            console.error("Error al obtener opciones:", error);
        }
    };

    return (
        <select 
            className="form-select rounded-3 py-2 bg-light text-dark shadow-sm border-primary"
            value={value || ''}  
            onChange={(e) => {
                const selectedValue = e.target.value;
                selected(selectedValue); // Envía el valor al componente padre
            }}
        >
            <option value="" disabled>Select an option</option>
            {options.map((option) => (
                <option key={option.id} value={option.id}>
                    {option.nombre}
                </option>
            ))}
        </select>
    );
};

export default Select;
