import React, { useState } from 'react';

interface RatingInputProps {
    value: number;
    onChange: (rating: number) => void;
    readonly?: boolean;
}

export const RatingInput: React.FC<RatingInputProps> = ({
    value,
    onChange,
    readonly = false,
}) => {
    const [hoverValue, setHoverValue] = useState(0);

    const handleClick = (rating: number) => {
        if (!readonly) {
            onChange(rating);
        }
    };

    const handleMouseEnter = (rating: number) => {
        if (!readonly) {
            setHoverValue(rating);
        }
    };

    const handleMouseLeave = () => {
        setHoverValue(0);
    };

    const displayValue = hoverValue || value;

    return (
        <div className="flex space-x-1" onMouseLeave={handleMouseLeave}>
            {[1, 2, 3, 4, 5].map((rating) => (
                <button
                    key={rating}
                    type="button"
                    onClick={() => handleClick(rating)}
                    onMouseEnter={() => handleMouseEnter(rating)}
                    disabled={readonly}
                    className={`text-2xl transition-colors ${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'
                        } ${rating <= displayValue
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                >
                    ★
                </button>
            ))}
        </div>
    );
};
