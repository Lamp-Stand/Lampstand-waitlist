const Card = ({
  pic,
  title,
  description,
  className,
  titleClass,
  descClass,
}) => {
  return (
    <div
      className={`group h-auto min-h-44 px-4 py-4 space-y-5 rounded-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 cursor-pointer ${className}`}
    >
      <img
        src={pic}
        alt="icon"
        className="mt-7 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-3"
      />
      <div className="space-y-2">
        <h5
          className={`text-sm md:text-md font-semibold ${titleClass || "text-[#535353]"}`}
        >
          {title}
        </h5>
        <p className={`text-[12px] md:text-md ${descClass || "text-accent"}`}>
          {description}
        </p>
      </div>
    </div>
  );
};

export default Card;
