import QtyContainer from "../common/QtyContainer";
import Row from "../common/row";

const CartItem = () => {
  return (
    <Row className="border-[1px] border-gray-400 rounded items-center w-full py-[10px]px-[10px] mb-[30px]">
      <Row className="w-[20%]">
        <img
          className="w-2/3 h-[150px] object-cover rounded-[6px]"
          src="https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dCUyMHNoaXJ0fGVufDB8fDB8fHww"
          alt="shirt"
        />
      </Row>
      <p className="w-[20%] text-[16px] text-black font-medium">Demo Product</p>
      <p className="w-[20%] text-[16px] text-black font-medium">$20</p>
      <Row className="w-[20%] justify-center">
        <QtyContainer />
      </Row>
      <p className="w-[20%] text-center text-[16px] text-black font-medium">
        $1040
      </p>
    </Row>
  );
};

export default CartItem;
