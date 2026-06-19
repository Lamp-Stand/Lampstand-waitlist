const Button = ({ title, className }) => {
  return (
    <button
      className={`bg-primary rounded-lg text-white cursor-pointer hover:scale-105  ${className}`}
    >
      {title}
    </button>
  );
};

export default Button;
