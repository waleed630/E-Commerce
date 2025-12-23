import Button from "../components/common/Button";
import Container from "../components/common/Container";
import Layout from "../components/common/Layout";
import QtyContainer from "../components/common/QtyContainer";
import Row from "../components/common/row";

const ProductDetails = () => {
  return (
    <Layout>
      <Container className="my-[41px]">
        <Row className="justify-between">
          <Row className="w-[47%]">
            <img
              className="w-full object-cover h-[80vh]"
              src="https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dCUyMHNoaXJ0fGVufDB8fDB8fHww"
              alt="product"
            />
          </Row>
          <Row className="flex-col w-[47%]">
            <h1 className="text-[30px] text-slate-700 font-semibold mb-70px">
              Clothing | Demo Product
            </h1>
            <Row className="gap-[20px] mb-[10px]">
              <p className="text-[18px] text-black font-medium w-[18%]">
                Rating
              </p>
              <p className="text-[18px] text-black">2/5</p>
            </Row>
            <Row className="gap-[20px]">
              <p className="text-[18px] text-black font-medium  w-[18%]">
                Price
              </p>
              <p className="text-[18px] text-black">$20</p>
            </Row>
            <Row className="gap-[20px]">
              <p className="text-[18px] text-black font-medium  w-[18%]">
                Category
              </p>
              <p className="text-[18px] text-black">Clothing</p>
            </Row>
            <Row className="gap-[20px] mt-[30px]">
              <p className="text-[18px] text-black font-medium  w-[18%]">
                Description
              </p>
              <p className="text-[18px] text-black">
                Classic crew-neck tee spun from soft, breathable 100 % organic
                cotton. Lightweight 160 gsm jersey feels cool against skin and
                keeps its shape wash after wash. Modern tailored fit,
                pre-shrunk. Pair it with jeans or dress it up under a
                blazer—versatile style that works anywhere. Machine-wash cold,
                tumble-dry low.
              </p>
            </Row>
            <div className="w-full mt-[40px]">
              <QtyContainer />
            </div>
            <Button
              title="Add to cart"
              className="h-[52px] w-[174px] mt-[20px]"
            />
          </Row>
        </Row>
      </Container>
    </Layout>
  );
};

export default ProductDetails;
