const Button = ({ title, className, ...props }) => {
  return (
    <button
      className={`bg-primary rounded-lg text-white cursor-pointer hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {title}
    </button>
  );
};

export default Button;
