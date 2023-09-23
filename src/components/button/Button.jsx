import React from 'react';
import { Link } from 'react-router-dom';
// import PropTypes from 'prop-types';


const Button = ({ link, text, icon, style, className, myClass, clickAction }) => {
    const handleLinkClick = () => {
        window.scrollTo({
            top: 0,
            left: 0,
        });
    };

    return (
        <Link to={link} className={myClass} onClick={handleLinkClick}>
            <button className={className} style={style} onClick={clickAction}>
                {text} {icon}
            </button>
        </Link>
    );
}
// npx update-browserslist-db@latest
export default Button;


