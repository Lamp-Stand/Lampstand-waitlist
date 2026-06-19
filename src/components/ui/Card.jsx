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
      className={`group w-69.75 h-56.5 px-4 py-2 space-y-5 rounded-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 cursor-pointer ${className}`}
    >
      <img
        src={pic}
        alt="icon"
        className="mt-7 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-3"
      />
      <div className="space-y-2">
        <h5 className={`font-semibold ${titleClass || "text-[#535353]"}`}>
          {title}
        </h5>
        <p className={descClass || "text-accent"}>{description}</p>
      </div>
    </div>
  );
};

export default Card;
