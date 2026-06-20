import Button from "./ui/Button";
import Input from "./ui/Input";

const Hero = () => {
  return (
    <div className="bg-[#F9FAFB]">
      <div className="hidden md:flex flex-col-reverse lg:flex-row items-center justify-center px-6 lg:px-14 py-14 lg:py-22 gap-10 lg:gap-30">
        <div className="space-y-6 w-full lg:w-auto text-center lg:text-left">
          <h1 className="text-[36px] md:text-[48px] lg:text-[56px] font-semibold text-primary leading-tight lg:leading-15">
            Clarity for every <br /> believer who wants to <br /> go deeper.
          </h1>
          <p className="text-accent text-sm md:text-base">
            Lampstand guides you through structured 7-day Scripture paths —
            calm,
            <br />
            clear, and centered on the character of God
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Input className="pl-2 py-3 sm:py-2 w-full sm:w-80" />
            <Button
              title="Join the waitlist"
              className="px-8 py-3 sm:py-2.5 w-full sm:w-auto"
            />
          </div>
        </div>
        <div className="flex justify-center w-full lg:w-auto">
          <img
            src="/phone.svg"
            alt="phone icon"
            className="w-48 md:w-64 lg:w-auto"
          />
        </div>
      </div>
      <div className="md:hidden w-full pt-15">
        <div className="bg-[#F9FAFB] flex flex-col items-center justify-center px-6 lg:px-14 py-14 lg:py-22 gap-10 lg:gap-30">
          <div className="flex">
            <div className="space-y-4 w-full text-left">
              <h1 className="text-[25px]  font-semibold text-primary leading-tight lg:leading-15">
                Clarity for every believer who wants to go deeper.
              </h1>
              <p className="text-accent text-sm ">
                Lampstand guides you through structured 7-day Scripture paths —
                calm, clear, and centered on the character of God
              </p>
            </div>
            <div className="flex justify-end">
              <img src="/phone.svg" alt="phone icon" className="w-65" />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Input className="pl-2 py-3 sm:py-2 w-full sm:w-80" />
            <Button
              title="Join the waitlist"
              className="px-8 py-3 sm:py-2.5 w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
