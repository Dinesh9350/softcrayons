const SectionHeading = ( {children} ) => (
  <div className="mb-4">
    <h3 className="text-orange-400 font-semibold text-sm uppercase tracking-wide">{children}</h3>
    <div className="mt-1.5 h-0.5 w-8 bg-orange-400 rounded-full" />
  </div>
);

export default SectionHeading