const Container = ({ children, className = "" }) => {
  return (
    <div className={`max-w-[1340px] mx-auto px-4 sm:px-6 ${className}`}>
      {children}
    </div>
  );
};

export default Container;