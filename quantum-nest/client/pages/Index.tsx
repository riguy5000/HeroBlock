export default function Index() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Background Image (floral) */}
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/2482b6b06a7ab917f9f76ee4b817b4f39b4e4abd?width=2880"
        alt="Floral background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Couple photo as part of the main background */}
      <img
        src="https://cdn.builder.io/api/v1/image/assets%2Fb7601348c6d548d090e576a8b77e0295%2F874da64758424661a441d7b15582be8a?format=webp&width=2000"
        alt="Engaged couple"
        className="absolute inset-0 w-full h-full object-cover object-[70%_20%]"
      />


      {/* Decorative golden ring (subtle) */}
      <div className="absolute hidden lg:block right-[12%] top-[18%] w-[360px] h-[360px]">
        <svg className="w-full h-full" viewBox="0 0 435 435" fill="none">
          <circle cx="217.5" cy="217.5" r="216.5" stroke="url(#gradient)" strokeWidth="1" opacity="0.5"/>
          <defs>
            <linearGradient id="gradient" x1="217.5" y1="1" x2="217.5" y2="434" gradientUnits="userSpaceOnUse">
              <stop stopColor="#CA9652"/>
              <stop offset="1" stopColor="#644A29" stopOpacity="0"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      {/* Header */}
      <header className="relative z-10 flex justify-between items-center px-4 lg:px-16 xl:px-[72px] py-4">
        <div className="flex items-center">
          <h1 className="text-white font-cormorant text-2xl lg:text-[28px] font-medium leading-[100%] tracking-[-0.448px]">
            Bravo Jewellers
          </h1>
        </div>
        
        <div className="text-center hidden lg:block">
          <h2 className="text-white font-handsta text-[44px] leading-[90%] tracking-[0.132px] whitespace-nowrap">
            The Perfect Ring for the Perfect Moment
          </h2>
        </div>
        
        <div className="flex items-center gap-8">
          {/* Cart */}
          <div className="flex items-center gap-2 relative">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
              <path fillRule="evenodd" clipRule="evenodd" d="M7.28951 5.8146H6.01027C5.58412 5.81462 5.17379 5.9761 4.86192 6.26652C4.55006 6.55695 4.35981 6.95475 4.32949 7.37983L3.50427 18.9349C3.48781 19.1657 3.51906 19.3974 3.59606 19.6156C3.67307 19.8338 3.79419 20.0338 3.95188 20.2031C4.10956 20.3725 4.30043 20.5075 4.51259 20.5999C4.72476 20.6922 4.95366 20.7399 5.18505 20.7399H18.5234C18.7548 20.7397 18.9836 20.692 19.1957 20.5996C19.4078 20.5072 19.5986 20.3721 19.7563 20.2028C19.9139 20.0335 20.035 19.8336 20.1121 19.6154C20.1892 19.3973 20.2205 19.1656 20.2042 18.9349L19.379 7.37983C19.3487 6.95475 19.1584 6.55695 18.8465 6.26652C18.5347 5.9761 18.1244 5.81462 17.6982 5.8146H16.4281V5.57387C16.4281 4.36081 15.9462 3.19742 15.0885 2.33966C14.2307 1.48189 13.0673 1 11.8542 1C9.42045 1 7.17107 2.93836 7.28036 5.57387L7.28951 5.8146ZM16.4281 7.25898V10.8699C16.4281 11.0615 16.352 11.2452 16.2166 11.3806C16.0811 11.516 15.8975 11.5921 15.7059 11.5921C15.5144 11.5921 15.3307 11.516 15.1953 11.3806C15.0598 11.2452 14.9837 11.0615 14.9837 10.8699V7.25898H8.72474V10.8699C8.72474 11.0615 8.64866 11.2452 8.51322 11.3806C8.37778 11.516 8.19409 11.5921 8.00255 11.5921C7.81102 11.5921 7.62732 11.516 7.49189 11.3806C7.35645 11.2452 7.28036 11.0615 7.28036 10.8699C7.28036 10.8699 7.34295 9.18242 7.32225 7.25898H6.01027C5.94948 7.25907 5.89098 7.28215 5.84651 7.32358C5.80203 7.36502 5.77488 7.42175 5.7705 7.48238L4.9448 19.0374C4.94242 19.0704 4.94686 19.1036 4.95786 19.1348C4.96886 19.166 4.98617 19.1946 5.00871 19.2188C5.03125 19.243 5.05855 19.2623 5.08889 19.2755C5.11923 19.2887 5.15196 19.2955 5.18505 19.2955H18.5234C18.5565 19.2954 18.5891 19.2885 18.6194 19.2752C18.6497 19.262 18.6769 19.2427 18.6994 19.2185C18.7219 19.1943 18.7393 19.1658 18.7503 19.1346C18.7614 19.1035 18.7659 19.0704 18.7637 19.0374L17.938 7.48238C17.9336 7.42175 17.9064 7.36502 17.862 7.32358C17.8175 7.28215 17.759 7.25907 17.6982 7.25898H16.4281ZM14.9837 5.8146V5.57387C14.9837 4.74388 14.654 3.94788 14.0671 3.36099C13.4802 2.77409 12.6842 2.44438 11.8542 2.44438C11.0242 2.44438 10.2282 2.77409 9.64135 3.36099C9.05446 3.94788 8.72474 4.74388 8.72474 5.57387V5.8146H14.9837Z" fill="#FEFEFE"/>
            </svg>
            <span className="text-white font-avenir text-sm uppercase tracking-[1.26px] hidden lg:inline">cart</span>
            <div className="absolute -top-1 -right-2 bg-gold rounded-full w-[14px] h-[14px] flex items-center justify-center">
              <span className="text-white font-avenir text-[10px] font-extrabold tracking-[0.9px]">2</span>
            </div>
          </div>
          
          {/* Menu */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 flex flex-col justify-center items-center space-y-1">
              <div className="w-6 h-[1px] bg-white"></div>
              <div className="w-6 h-[1px] bg-white"></div>
            </div>
            <span className="text-white font-avenir text-sm uppercase tracking-[1.26px] hidden lg:inline">menu</span>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start px-4 lg:px-16 xl:px-[72px] pt-8 lg:pt-24">
        {/* Left Content */}
        <div className="flex flex-col items-start gap-12 lg:w-[543px]">
          <div className="flex flex-col items-start gap-2">
            <h1 className="text-white font-cormorant text-4xl lg:text-[84px] font-light leading-[100%] tracking-[-4.62px] uppercase">
              Engagement <span className="text-gold">rings</span>
            </h1>
          </div>
          
          {/* CTA Button */}
          <button className="flex items-center justify-center gap-2 bg-gold rounded-[12.877px] px-6 py-[18px] min-w-[255px] group hover:bg-gold/90 transition-colors">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
              <path d="M16.0398 18.5006C18.5978 17.0237 19.5238 13.8386 18.1081 11.3865C16.6924 8.93445 13.471 8.14389 10.913 9.62078C8.35495 11.0977 7.42891 14.2827 8.84463 16.7348C10.2603 19.1869 13.4817 19.9775 16.0398 18.5006Z" stroke="white" strokeWidth="0.84744" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10.1796 4.78217L11.7785 5.17456L10.9143 9.62012L6.63214 8.14582L7.09178 6.56493L10.1796 4.78217Z" stroke="white" strokeWidth="0.84744" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-white font-avenir text-lg leading-[12px] tracking-[1.62px] uppercase">
              let us help you
            </span>
          </button>
        </div>
        
        {/* Right Content */}
        <div className="flex flex-col items-start gap-4 lg:w-[300px] mt-8 lg:mt-0">
          <p className="text-white font-avenir text-base leading-[140%]">
            <span className="text-gold">Finding the perfect ring for your fiancé doesn't have to be stressful. </span>
            At Bravo Jewellers, we're here to make this once-in-a-lifetime moment unforgettable. With our expertise and personalized approach, we'll guide you to the ring that tells your love story in the most beautiful way.
          </p>
          
          {/* Quality Badges */}
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-3 border border-gold rounded-[70px] px-4 py-3">
              <div className="border border-gold rounded-full p-3">
                <svg className="w-[18px] h-[18px]" viewBox="0 0 18 18" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M1.94739 4.20374L1.875 4.28244V6.51295V8.74342H4.82359H7.77218V6.43421V4.125H4.89598H2.01975L1.94739 4.20374ZM8.24395 4.50987V4.89474H12.372H16.5V4.58861C16.5 4.30631 16.4944 4.27632 16.4276 4.20374L16.3553 4.125H12.2996H8.24395V4.50987ZM2.98205 4.97347C3.12833 5.13255 3.02468 5.40789 2.81855 5.40789C2.69733 5.40789 2.58266 5.28317 2.58266 5.15132C2.58266 5.01947 2.69733 4.89474 2.81855 4.89474C2.87599 4.89474 2.93643 4.92383 2.98205 4.97347ZM4.98709 4.97347C5.03273 5.02309 5.05948 5.08884 5.05948 5.15132C5.05948 5.21379 5.03273 5.27954 4.98709 5.32916C4.94147 5.37881 4.88103 5.40789 4.82359 5.40789C4.76615 5.40789 4.7057 5.37881 4.66009 5.32916C4.61445 5.27954 4.5877 5.21379 4.5877 5.15132C4.5877 5.08884 4.61445 5.02309 4.66009 4.97347C4.7057 4.92383 4.76615 4.89474 4.82359 4.89474C4.88103 4.89474 4.94147 4.92383 4.98709 4.97347ZM6.99213 4.97347C7.13841 5.13255 7.03476 5.40789 6.82863 5.40789C6.77119 5.40789 6.71074 5.37881 6.66513 5.32916C6.61949 5.27954 6.59274 5.21379 6.59274 5.15132C6.59274 5.08884 6.61949 5.02309 6.66513 4.97347C6.71074 4.92383 6.77119 4.89474 6.82863 4.89474C6.88607 4.89474 6.94651 4.92383 6.99213 4.97347ZM8.24395 5.79276V6.17763H12.372H16.5V5.79276V5.40789H12.372H8.24395V5.79276ZM3.98457 5.61492C4.03021 5.66454 4.05696 5.73029 4.05696 5.79276C4.05696 5.85524 4.03021 5.92099 3.98457 5.9706C3.93895 6.02025 3.87851 6.04934 3.82107 6.04934C3.76363 6.04934 3.70318 6.02025 3.65757 5.9706C3.61193 5.92099 3.58518 5.85524 3.58518 5.79276C3.58518 5.73029 3.61193 5.66454 3.65757 5.61492C3.70318 5.56527 3.76363 5.53618 3.82107 5.53618C3.87851 5.53618 3.93895 5.56527 3.98457 5.61492ZM5.98961 5.61492C6.13589 5.774 6.03224 6.04934 5.82611 6.04934C5.76867 6.04934 5.70822 6.02025 5.66261 5.9706C5.61697 5.92099 5.59022 5.85524 5.59022 5.79276C5.59022 5.73029 5.61697 5.66454 5.66261 5.61492C5.70822 5.56527 5.76867 5.53618 5.82611 5.53618C5.88355 5.53618 5.94399 5.56527 5.98961 5.61492ZM2.98205 6.25637C3.12833 6.41545 3.02468 6.69079 2.81855 6.69079C2.69733 6.69079 2.58266 6.56606 2.58266 6.43421C2.58266 6.30236 2.69733 6.17763 2.81855 6.17763C2.87599 6.17763 2.93643 6.20672 2.98205 6.25637ZM4.98709 6.25637C5.03273 6.30599 5.05948 6.37173 5.05948 6.43421C5.05948 6.49669 5.03273 6.56244 4.98709 6.61205C4.94147 6.6617 4.88103 6.69079 4.82359 6.69079C4.76615 6.69079 4.7057 6.6617 4.66009 6.61205C4.61445 6.56244 4.5877 6.49669 4.5877 6.43421C4.5877 6.37173 4.61445 6.30599 4.66009 6.25637C4.7057 6.20672 4.76615 6.17763 4.82359 6.17763C4.88103 6.17763 4.94147 6.20672 4.98709 6.25637ZM6.99213 6.25637C7.13841 6.41545 7.03476 6.69079 6.82863 6.69079C6.77119 6.69079 6.71074 6.6617 6.66513 6.61205C6.61949 6.56244 6.59274 6.49669 6.59274 6.43421C6.59274 6.37173 6.61949 6.30599 6.66513 6.25637C6.71074 6.20672 6.77119 6.17763 6.82863 6.17763C6.88607 6.17763 6.94651 6.20672 6.99213 6.25637ZM8.24395 7.07566V7.46053H12.372H16.5V7.07566V6.69079H12.372H8.24395V7.07566ZM3.98457 6.89782C4.03021 6.94743 4.05696 7.01318 4.05696 7.07566C4.05696 7.13813 4.03021 7.20388 3.98457 7.2535C3.93895 7.30315 3.87851 7.33224 3.82107 7.33224C3.76363 7.33224 3.70318 7.30315 3.65757 7.2535C3.61193 7.20388 3.58518 7.13813 3.58518 7.07566C3.58518 7.01318 3.61193 6.94743 3.65757 6.89782C3.70318 6.84817 3.76363 6.81908 3.82107 6.81908C3.87851 6.81908 3.93895 6.84817 3.98457 6.89782ZM5.98961 6.89782C6.13589 7.0569 6.03224 7.33224 5.82611 7.33224C5.76867 7.33224 5.70822 7.30315 5.66261 7.2535C5.61697 7.20388 5.59022 7.13813 5.59022 7.07566C5.59022 7.01318 5.61697 6.94743 5.66261 6.89782C5.70822 6.84817 5.76867 6.81908 5.82611 6.81908C5.88355 6.81908 5.94399 6.84817 5.98961 6.89782ZM2.98205 7.53926C3.12833 7.69834 3.02468 7.97368 2.81855 7.97368C2.69733 7.97368 2.58266 7.84895 2.58266 7.71711C2.58266 7.58526 2.69733 7.46053 2.81855 7.46053C2.87599 7.46053 2.93643 7.48962 2.98205 7.53926ZM4.98709 7.53926C5.03273 7.58888 5.05948 7.65463 5.05948 7.71711C5.05948 7.77958 5.03273 7.84533 4.98709 7.89495C4.94147 7.94459 4.88103 7.97368 4.82359 7.97368C4.76615 7.97368 4.7057 7.94459 4.66009 7.89495C4.61445 7.84533 4.5877 7.77958 4.5877 7.71711C4.5877 7.65463 4.61445 7.58888 4.66009 7.53926C4.7057 7.48962 4.76615 7.46053 4.82359 7.46053C4.88103 7.46053 4.94147 7.48962 4.98709 7.53926ZM6.99213 7.53926C7.13841 7.69834 7.03476 7.97368 6.82863 7.97368C6.77119 7.97368 6.71074 7.94459 6.66513 7.89495C6.61949 7.84533 6.59274 7.77958 6.59274 7.71711C6.59274 7.65463 6.61949 7.58888 6.66513 7.53926C6.71074 7.48962 6.77119 7.46053 6.82863 7.46053C6.88607 7.46053 6.94651 7.48962 6.99213 7.53926ZM8.24395 8.35855V8.74342H12.372H16.5V8.35855V7.97368H12.372H8.24395V8.35855ZM1.875 9.64145V10.0263H9.1875H16.5V9.64145V9.25658H9.1875H1.875V9.64145ZM1.875 10.9243V11.3092H9.1875H16.5V10.9243V10.5395H9.1875H1.875V10.9243ZM1.875 12.2072V12.5921H9.1875H16.5V12.2072V11.8224H9.1875H1.875V12.2072ZM1.875 13.4114C1.875 13.6937 1.88063 13.7237 1.94739 13.7963L2.01975 13.875H9.1875H16.3553L16.4276 13.7963C16.4944 13.7237 16.5 13.6937 16.5 13.4114V13.1053H9.1875H1.875V13.4114Z" fill="#FEFEFE"/>
                </svg>
              </div>
              <span className="text-white font-avenir text-xs font-medium leading-[140%]">Made in USA</span>
            </div>
            
            <div className="flex items-center gap-3 border border-gold rounded-[70px] px-4 py-3">
              <div className="border border-gold rounded-full p-3">
                <svg className="w-[18px] h-[18px]" viewBox="0 0 18 18" fill="none">
                  <path d="M9 6L11.25 9.9L13.5 7.875L12.975 10.5H5.025L4.5 7.875L6.75 9.9L9 6ZM9 3L6.375 7.5L2.25 3.75L3.75 12H14.25L15.75 3.75L11.625 7.5L9 3ZM14.25 13.5H3.75V14.25C3.75 14.7 4.05 15 4.5 15H13.5C13.95 15 14.25 14.7 14.25 14.25V13.5Z" fill="#FEFEFE"/>
                </svg>
              </div>
              <span className="text-white font-avenir text-xs font-medium leading-[140%]">Best Quality</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Blur Effect */}
      <div className="absolute bottom-0 left-0 w-full h-[149px] bg-white blur-[29.75px] opacity-100" />
      
      {/* Decorative Divider */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10">
        <svg width="1295" height="24" viewBox="0 0 1295 24" fill="none">
          <path d="M657.755 14.2346L648.524 22.7907C648.453 22.857 648.368 22.9097 648.275 22.9456C648.182 22.9815 648.082 23 647.981 23C647.88 23 647.78 22.9815 647.686 22.9456C647.593 22.9097 647.509 22.857 647.437 22.7907L638.206 14.2346C638.071 14.0995 637.997 13.9207 638 13.736C638.004 13.5513 638.084 13.375 638.225 13.2444C638.366 13.1138 638.556 13.0389 638.756 13.0357C638.955 13.0324 639.148 13.101 639.294 13.2269L647.981 21.2791L656.668 13.2269C656.738 13.1569 656.823 13.1007 656.918 13.0617C657.012 13.0228 657.114 13.0018 657.217 13.0001C657.32 12.9984 657.423 13.016 657.519 13.0519C657.615 13.0878 657.702 13.1411 657.775 13.2088C657.848 13.2765 657.905 13.3572 657.944 13.446C657.983 13.5348 658.002 13.6298 658 13.7256C657.998 13.8213 657.975 13.9157 657.933 14.0032C657.891 14.0907 657.831 14.1694 657.755 14.2346Z" fill="#CA9652" stroke="#CA9652" strokeWidth="1.3"/>
          <path opacity="0.54" d="M1.00003 0V0C1.00003 9.94113 9.05894 18 19.0001 18H1276C1285.94 18 1294 9.94113 1294 0V0" stroke="url(#paint0_linear)" strokeWidth="0.983892"/>
          <defs>
            <linearGradient id="paint0_linear" x1="1278.62" y1="18" x2="62.5357" y2="18.0005" gradientUnits="userSpaceOnUse">
              <stop stopColor="#CA9652"/>
              <stop offset="0.498472" stopColor="#CA9652" stopOpacity="0.15"/>
              <stop offset="0.539157" stopColor="#CA9652" stopOpacity="0.15"/>
              <stop offset="1" stopColor="#CA9652"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
