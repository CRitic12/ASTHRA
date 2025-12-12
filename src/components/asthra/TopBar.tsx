export const TopBar = () => {
  return (
    <>
      {/* Logo Bar */}
      <div className="bg-background py-2 sm:py-3 md:py-4 px-4 md:px-8 border-b border-border">
        <div className="container mx-auto flex flex-col md:flex-row justify-center items-center gap-2 sm:gap-4">
          <div className="text-center flex-grow">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground uppercase tracking-wider font-display">
              ASTHRA
            </h1>
          </div>
        </div>
      </div>

      {/* Funding Info Bar */}
      <div className="bg-asthra-cream py-4 sm:py-5 md:py-6 text-center border-b border-border">
        <p className="text-[10px] sm:text-xs md:text-sm text-muted-foreground uppercase font-medium max-w-3xl mx-auto px-4 tracking-wider">
          Funded By – Indian Council of Medical Research (ICMR)
        </p>
      </div>
    </>
  );
};
