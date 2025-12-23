const Button = ({
  className = "h-[40px] w-[20%] mt-[50px]",
  title = "Shop Now",
}) => {
  return (
    <button
      className={`text-white bg-black text-[15px] font-medium ${className}`}
    >
      {title}
    </button>
  );
};

export default Button;
