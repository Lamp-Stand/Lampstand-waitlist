const Input = ({ className, ...props }) => {
  return (
    <input
      type="email"
      placeholder="Enter Email Address"
      className={`border border-accent rounded-lg placeholder:text-accent/70 transition-all duration-300 outline-none hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/80 ${className}`}
      {...props}
    />
  );
};

export default Input;
