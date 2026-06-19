import Button from "./ui/Button";
import Input from "./ui/Input";

const Hero = () => {
  return (
    <div className="bg-[#F9FAFB] flex items-center justify-center px-14 py-22 gap-30">
      <div className="space-y-6">
        <h1 className="text-[56px] font-semibold text-primary leading-15">
          Clarity for every <br /> believer who wants to <br /> go deeper.
        </h1>
        <p className="text-accent">
          Lampstand guides you through structured 7-day Scripture paths — calm,{" "}
          <br />
          clear, and centered on the character of God
        </p>
        <div className="flex gap-5">
          <Input className="pl-2 py-2 w-80" />
          <Button title="Join the waitlist" className="px-8 py-2.5" />
        </div>
      </div>
      <div>
        <img src="/phone.svg" alt="phone icon" />
      </div>
    </div>
  );
};

export default Hero;
