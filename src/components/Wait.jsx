import Input from "./ui/Input";
import Button from "./ui/Button";

const Wait = () => {
  return (
    <div className="bg-secondary relative w-full h-65 overflow-hidden">
      <img
        src="/elispe1.svg"
        alt="ellipse"
        className="absolute top-0 right-0"
      />
      <img
        src="/elispe2.svg"
        alt="ellipse"
        className="absolute bottom-0 left-0"
      />
      <div className="flex items-center justify-center  gap-10 h-full">
        <div className="space-y-4">
          <h4 className="text-[40px] font-semibold text-primary leading-10">
            Be the first to experience <br /> Lampstand.
          </h4>
          <p className="font-medium text-primary">
            We're opening early access to a small group of <br /> believers.
            Drop your email and we'll reach out <br /> when it's ready.
          </p>
        </div>
        <div className="flex gap-5">
          <Input className="pl-2 py-2 w-100 bg-white" />
          <Button title="Join the waitlist" className="px-8 py-2.5 " />
        </div>
      </div>
    </div>
  );
};

export default Wait;
