const Input = ({ className }) => {
  return (
    <input
      type="email"
      placeholder="Enter Email Address"
      className={`border border-accent rounded-lg  ${className}`}
    />
  );
};

export default Input;
