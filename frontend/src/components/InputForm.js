import React from 'react';

const InputForm = ({
    label,
    type = 'text',
    name,
    value,
    onChange,
    placeholder,
    required = false,
    step,
    ...resto
}) => {
    const stepFinal = type === 'number' ? (step || '0.01') : undefined;

    return (
        <div style={{ marginBottom: '15px' }}>
            {label && <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', color: '#374151' }}>{label}</label>}
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                step={stepFinal}
                className="input"
                {...resto}
            />
        </div>
    );
};

export default InputForm;