import Card from "./ui/Card";

const Data = [
  {
    pic: "/path.svg",
    title: "Choose your path",
    description:
      "Pick a theme that meets you in your current season—trust, peace, identity, or faithfulness.",
  },
  {
    pic: "/book.svg",
    title: "Explore Scripture",
    description:
      "Engage with carefully selected passages through a simple 10-minute guided study experience.",
  },
  {
    pic: "/light.svg",
    title: "Discover God's Character",
    description:
      "Uncover the context behind the text and what it reveals about who God is.",
  },
  {
    pic: "/plant.svg",
    title: "Grow Steadily",
    description:
      "Over seven days, build deeper understanding, stronger trust, and lasting spiritual formation.",
  },
];

const HowitWorks = () => {
  return (
    <div id="how-it-works" className="bg-secondary px-20 py-14 flex items-start gap-40">
      <div>
        <h2 className="text-[63px] text-primary font-semibold mt-20 ">
          How it Works
        </h2>
        <p className="text-accent">
          A guided approach to Scripture that helps you move from <br /> reading
          God's Word to understanding and trusting Him more <br /> deeply.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {Data.map((item, index) => (
          <Card
            key={index}
            pic={item.pic}
            title={item.title}
            description={item.description}
            className={index === 0 ? "bg-primary" : "bg-white"}
            titleClass={index === 0 ? "text-white" : "text-[#535353]"}
            descClass={index === 0 ? "text-white" : "text-accent"}
          />
        ))}
      </div>
    </div>
  );
};

export default HowitWorks;
