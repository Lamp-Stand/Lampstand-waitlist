const Problems = () => {
  return (
    <div className="flex items-start px-20 py-14 gap-20">
      <div className="space-y-6">
        <h4 className="text-[#52525B] text-[20px]">THE PROBLEM</h4>
        <h5 className="text-[32px] font-semibold text-primary leading-tight">
          Many Christians want to go deeper,
          <br /> but don't know where to start.
        </h5>
        <div className="space-y-6 font-manrope text-tetiary ">
          <p>
            Most Bible study resources tend to lean to one extreme or another.
            Some <br /> inspire you for the moment but leave little room for
            deeper understanding. <br /> Others offer rich theological insight
            but can feel overwhelming when you're <br /> simply trying to grow
            in your faith.
          </p>
          <p>
            And while sermons can be powerful, they're often experiences you
            listen to <br /> rather than journeys you actively participate in.
          </p>
          <p>
            The result? Many believers read Scripture regularly yet still
            struggle to <br /> understand how it fits together, what it reveals
            about God, and how it applies <br /> when life gets difficult.
          </p>
          <p>
            There's a gap between reading Scripture and truly understanding it.{" "}
            <br />
            Lampstand was built to bridge that gap.
          </p>
        </div>
      </div>
      <div>
        <img src="/prob.svg" alt="Image" />
      </div>
    </div>
  );
};

export default Problems;
