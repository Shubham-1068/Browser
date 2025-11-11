import React from 'react';

const MenuItem = ({ label, children, menuName, openMenu, setOpenMenu }) => {
  const handleMouseEnter = () => {
    setOpenMenu(menuName);
  };

  const handleMouseLeave = () => {
    setOpenMenu(null);
  };

  return (
    <span
      style={{
        marginRight: "15px",
        cursor: "pointer",
        position: "relative",
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {label}
      {children && openMenu === menuName && (
        <div
          style={{
            position: "absolute",
            backgroundColor: "#282c34",
            border: "1px solid #333",
            padding: "5px",
            zIndex: 1,
            minWidth: "150px",
          }}
        >
          {children}
        </div>
      )}
    </span>
  );
};

export default MenuItem;