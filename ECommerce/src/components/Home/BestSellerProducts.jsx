import Container from "../common/Container";
import Row from "../common/row";
import ProductCart from "../ProductCart";

const products = [
  {
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60",
    title: "Classic Watch",
    category: "Accessories",
    price: 99,
  },
  {
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60",
    title: "Red Sneakers",
    category: "Shoes",
    price: 120,
  },
  {
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=60",
    title: "Denim Jacket",
    category: "Clothing",
    price: 75,
  },
  {
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=60",
    title: "skincare bottle",
    category: "Beauty / Skincare",
    price: 75,
  },
  {
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60",
    title: "Flat-lay wireless headphones",
    category: "Electronics / Audio",
    price: 75,
  },
  {
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=60",
    title: "white watch with white band",
    category: "Accessories / Watches",
    price: 75,
  },
  {
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=60",
    title: "Black Ray-Ban sunglasses ",
    category: "Accessories / Sunglasses",
    price: 75,
  },
];

const BestSellerProducts = () => {
  return (
    <Container>
      <h1 className="w-full text-center text-[30px] text-black font-semibold mt-[80px] mb-[40px] uppercase">
        Best Seller Products
      </h1>
      <Row className="items-center">
        <p className="text-[16px] mr-[40px] cursor-pointer text-black font-bold hover:text-[#757575]">
          All Products
        </p>
        <p className="text-[16px] mr-[40px] cursor-pointer text-[#00000080] hover:text-[#757575]">
          Clothing
        </p>
        <p className="text-[16px] mr-[40px] cursor-pointer text-[#00000080] hover:text-[#757575]">
          Shoes
        </p>
        <p className="text-[16px] mr-[40px] cursor-pointer text-[#00000080] hover:text-[#757575]">
          Bags
        </p>
        <p className="text-[16px] mr-[40px] cursor-pointer text-[#00000080] hover:text-[#757575]">
          Others
        </p>
      </Row>
      <Row className="flex-wrap gap-[1%] mt-[40px]">
        {products.map((p, idx) => (
          <div key={idx} className="w-[24%] mb-[20px]">
            <ProductCart
              image={p.image}
              title={p.title}
              category={p.category}
              price={p.price}
            />
          </div>
        ))}
      </Row>
    </Container>
  );
};

export default BestSellerProducts;
