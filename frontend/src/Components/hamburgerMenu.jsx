import React, { useState } from 'react';
import styles from './HamburgerMenu.module.css';

const HamburgerMenu = ({ onClick }) => {
  const [checked, setChecked] = useState(false);

  const handleChange = () => {
    setChecked(prev => !prev);
    if (onClick) onClick();
  };

  return (
    <div className={styles.container}>
      <label className={styles.label} onClick={handleChange}>
        <input type="checkbox" className={styles.inputHidden} checked={checked} readOnly />
        <span></span>
        <span></span>
        <span></span>
      </label>
    </div>
  );
};

export default HamburgerMenu;
