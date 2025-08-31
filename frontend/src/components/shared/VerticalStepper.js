export default function VerticalStepper({ step }) {
  return (
    <div className="hidden md:flex flex-col items-center justify-center mr-8 h-[32rem] py-4 relative">
      {[2, 3, 4].map((n, idx, arr) => (
        <div key={n} className="relative flex flex-col items-center">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center font-bold border-2 transition-colors duration-200
              ${step === n ? 'bg-white text-brandBlue border-white' : 'bg-white/40 text-white border-white/40'}`}
          >
            {step > n ? (
              <svg
                className="w-7 h-7 text-brandBlue"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              n - 1
            )}
          </div>
          {idx < arr.length - 1 && (
            <div className="w-1 h-64 bg-white/40 mx-auto"></div>
          )}
        </div>
      ))}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-1 h-full bg-white/20 -z-10"></div>
    </div>
  );
}
