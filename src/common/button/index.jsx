import React from 'react'

function Button({ title, className, icon }) {
    return (
        <div className={`text-white-1  md:text-base text-sm font-normal      ${className}`}>
            {title} <span>{icon}</span>
        </div>

    )
}

export default Button