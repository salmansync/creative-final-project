const Button = ({ btnName, icon, className = "", onClick, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`group inline-flex items-center justify-center rounded-full font-medium transition-all duration-200 cursor-pointer ${className}`}
    >
      <span>{btnName}</span>
      {icon}
    </button>
  );
};

export default Button;