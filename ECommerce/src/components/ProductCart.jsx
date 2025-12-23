import { Link } from "react-router-dom";
import Row from "./common/row";

const ProductCart = ({ image, title, category, price }) => {
  return (
    <Link className="w-full shadow pb-[5px]" to="product-detail">
      <img
        src={image}
        alt={title}
        className="w-full object-cover h-[400px]"
      />
      <Row className="px-[10px]">
        <h6 className="text-black text-[16px] font-semibold mt-[18px]">
          {title}
        </h6>
      </Row>
      <Row className="justify-between mt-[16px] px-[10px] mb-[10px]">
        <p className="text-[16px] text-[#00000080]">{category}</p>
        <p className="text-[16px] text-[#00000080] font-semibold">
          ${price}
        </p>
      </Row>
    </Link>
  );
};

export default ProductCart;
 
