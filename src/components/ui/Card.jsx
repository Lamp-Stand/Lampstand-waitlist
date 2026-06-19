const Card = ({ pic, title, description, className, titleClass, descClass }) => {
  return (
    <div
      className={`w-69.75 h-56.5 px-4 py-2 space-y-5 rounded-lg ${className}`}
    >
      <img src={pic} alt="icon" className="mt-7" />
      <div className="space-y-2">
        <h5 className={`font-semibold ${titleClass || "text-[#535353]"}`}>{title}</h5>
        <p className={descClass || "text-accent"}>{description}</p>
      </div>
    </div>
  );
};

export default Card;
