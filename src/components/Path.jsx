const Path = () => {
  return (
    <div id="path" className="bg-[#F9FAFB] px-20 py-14">
      <h3 className="text-[63px] text-primary font-semibold -tracking-3">
        Path Preview
      </h3>
      <div className="flex items-start gap-40 pt-5">
        <div>
          <img src="/pic.svg" alt="Image" />
          <div className="pt-4">
            <h4 className="text-[32px] text-primary font-semibold">
              Trust in Uncertainty
            </h4>
            <p className="text-[#535353] pt-1">
              Learn to rest in God’s unchanging character even when the <br />{" "}
              path ahead is unclear or unsettling. This 7-day path is <br />{" "}
              designed to help you rely on God’s steady presence and <br />{" "}
              character in whatever season of life you’re in.
            </p>
          </div>
        </div>
        <div>
          <img src="/preview.svg" alt="Image" />
        </div>
      </div>
    </div>
  );
};

export default Path;
