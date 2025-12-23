import { Link } from "react-router-dom";
import axios from "axios";
import Container from "../common/Container";
import Row from "../common/row";
import { useEffect, useState } from "react";
import apiEndpoints from "../../apis/endpoint";

const images = [
  "https://media.istockphoto.com/id/1318518224/photo/green-t-shirt-template-mockup.jpg?s=612x612&w=0&k=20&c=mFQsLgTcAUtmI6sg_cGJlWMHoi8j23AFZZTEzoD-B4M=",

  "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dCUyMHNoaXJ0fGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dCUyMHNoaXJ0fGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dCUyMHNoaXJ0fGVufDB8fDB8fHww",
];

const PopularProducts = () => {
  const [products, setProducts] = useState([]);

  const getData = async () => {
    try {
      const response = await axios.get(
        `http://localhost:4000${apiEndpoints.products()}`
      );
      console.log("API Response:", response.data);
      setProducts(response.data.docs);
    } catch (error) {
      console.log("error:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);
  return (
    <Container>
      <Row className="justify-center my-[20px] uppercase">
        <h1 className="text-[30px] font-semibold text-[#1e2832]">
          Popular Products
        </h1>
      </Row>
      <Row className="gap-[24px]">
        <div className="h-[648px] w-[52px] relative">
          <p className="text-[34px] h-full w-[648px] text-black -rotate-90 absolute text-center -z-[1]">
            {" "}
            Explore new and popular styles
          </p>
        </div>
        <Link to="/product-detail">
          <img
            className="w-[648px] h-[648px] object-cover cursor-pointer"
            src="https://media.istockphoto.com/id/1318518224/photo/green-t-shirt-template-mockup.jpg?s=612x612&w=0&k=20&c=mFQsLgTcAUtmI6sg_cGJlWMHoi8j23AFZZTEzoD-B4M="
            alt="shirt"
          />
        </Link>
        <Row className="flex-wrap w-1/2 gap-[24px]">
          {images.map((img, idx) => (
            <Link to="product-detail" className="w-[46%] h-[312px]" key={idx}>
              <img
                src={img}
                className="w-[312px] h-full object-cover"
                alt={`product ${idx + 1}`}
              />
            </Link>
          ))}
        </Row>
      </Row>
    </Container>
  );
};

export default PopularProducts;
