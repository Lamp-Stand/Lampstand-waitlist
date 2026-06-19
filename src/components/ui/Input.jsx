const Input = ({ className }) => {
  return (
    <input
      type="email"
      placeholder="Enter Email Address"
      className={`border border-accent rounded-lg text-secondary placeholder:text-accent/70 transition-all duration-300 outline-none hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/80 ${className}`}
    />
  );
};

export default Input;
