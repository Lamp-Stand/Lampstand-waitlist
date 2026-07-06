import { useState } from 'react'
import { motion } from 'framer-motion'

const Support = () => {
  const [donationType, setDonationType] = useState('One-Time')
  const [selectedAmount, setSelectedAmount] = useState(5)
  const [customAmount, setCustomAmount] = useState('')

  return (
    <div id="support" className="px-6 lg:px-20 py-10 lg:py-20 flex flex-col lg:flex-row justify-between items-center lg:items-start gap-12 lg:gap-10 overflow-hidden">
      <motion.div 
        className="lg:w-1/2 pt-4"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h5 className="text-[24px] lg:text-[68px] font-semibold text-primary leading-tight mb-6">Support the <br className="hidden md:block" /> Mission</h5>
        <p className="text-[#535353] text-[16px] leading-relaxed">
          Lampstand is free right now because we believe formation should be <br className="hidden xl:block"/> accessible to every believer. We're a small team building something we <br className="hidden xl:block"/> believe matters deeply. If this journey has been meaningful to you, <br className="hidden xl:block"/> consider supporting what we're building.
        </p>
      </motion.div>
      <motion.div 
        className="lg:w-1/2 flex justify-center lg:justify-center w-full"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      >
        <div className="border border-gray-200 rounded-lg p-6 lg:p-8 w-full max-w-[420px] bg-white">
          
          <div className="flex border border-[#345A70] rounded-[4px] mb-8 mx-auto w-[85%] overflow-hidden p-1">
            <button 
              className={`flex-1 py-2 text-[15px] font-medium transition-colors cursor-pointer ${donationType === 'One-Time' ? 'bg-[#345A70] text-white' : 'bg-transparent text-[#535353]'}`}
              onClick={() => { setDonationType('One-Time'); setSelectedAmount(5); setCustomAmount(''); }}
            >
              One-Time
            </button>
            <button 
              className={`flex-1 py-2 text-[15px] font-medium transition-colors cursor-pointer ${donationType === 'Monthly' ? 'bg-[#345A70] text-white' : 'bg-transparent text-[#535353]'}`}
              onClick={() => { setDonationType('Monthly'); setSelectedAmount(3); setCustomAmount(''); }}
            >
              Monthly
            </button>
          </div>

          <div className="mb-6">
            <label className="block text-[15px] font-medium text-[#535353] mb-3">Select an Amount</label>
            <div className="grid grid-cols-3 gap-3">
              {(donationType === 'Monthly' ? [3, 7, 15] : [5, 15, 30]).map((amount) => (
                <button
                  key={amount}
                  className={`py-3 rounded-[4px] border text-[18px] font-semibold transition-colors cursor-pointer ${selectedAmount === amount && !customAmount ? 'border-[#345A70] text-[#345A70]' : 'border-gray-200 text-gray-500 hover:border-[#345A70] hover:text-[#345A70]'}`}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount('');
                  }}
                >
                  ${amount}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-[15px] font-medium text-[#535353] mb-3">Give Another Amount</label>
            <input 
              type="number"
              placeholder="Enter Amount"
              className="w-full border border-gray-200 rounded-[4px] px-4 py-3 text-[15px] text-[#535353] placeholder:text-[#9A9A9A] focus:outline-none focus:border-[#345A70] transition-colors"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount(null);
              }}
            />
          </div>

          <a href="https://app.lampstandapp.net/" className="block w-full">
            <button className="w-full bg-[#345A70] text-white py-3.5 rounded-[4px] text-[16px] font-medium flex items-center justify-center gap-1.5 hover:bg-[#2b4b5e] transition-colors cursor-pointer">
              Wish to support? Give with Card
            </button>
          </a>

        </div>
      </motion.div>
    </div>
  )
}

export default Support