import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAction } from 'convex/react'
import { api } from '../convex/_generated/api'

const Support = () => {
  const [donationType, setDonationType] = useState('One-Time')
  const [selectedAmount, setSelectedAmount] = useState(5)
  const [customAmount, setCustomAmount] = useState('')
  const [isInitializing, setIsInitializing] = useState(false)

  const initializeOneTime = useAction(api.donations.initializeOneTimeDonation)
  const initializeMonthly = useAction(api.donations.initializeMonthlyDonation)

  const handleSupportSubmit = async () => {
    const amount = customAmount ? parseFloat(customAmount) : selectedAmount
    if (!amount || isNaN(amount) || amount <= 0) {
      alert("Please select or enter a valid amount.")
      return
    }

    setIsInitializing(true)
    try {
      if (donationType === 'One-Time') {
        const amountMinor = Math.round(amount * 100)
        const { checkoutUrl } = await initializeOneTime({
          currency: "USD",
          amountMinor,
          triggerContext: "landing_page",
          returnUrl: window.location.origin,
        })
        window.location.href = checkoutUrl
      } else {
        let tierKey = `monthly_${amount}`
        // Fallback to monthly_7 if it doesn't match one of the presets
        if (amount !== 3 && amount !== 7 && amount !== 15) {
          tierKey = "monthly_7"
        }
        const { checkoutUrl } = await initializeMonthly({
          tierKey,
          triggerContext: "landing_page",
          returnUrl: window.location.origin,
        })
        window.location.href = checkoutUrl
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : String(error))
    } finally {
      setIsInitializing(false)
    }
  }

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

          <button 
            onClick={handleSupportSubmit}
            disabled={isInitializing}
            className="w-full bg-[#345A70] text-white py-3.5 rounded-[4px] text-[16px] font-medium flex items-center justify-center gap-1.5 hover:bg-[#2b4b5e] transition-colors cursor-pointer disabled:opacity-50"
          >
            {isInitializing ? "Preparing checkout..." : "Wish to support? Give with Card"}
          </button>

        </div>
      </motion.div>
    </div>
  )
}

export default Support