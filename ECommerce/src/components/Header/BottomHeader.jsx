import Row from "../common/row";

const menus = [
  "Jewelry & Accessories",
  "Clothing & Shoes",
  "Wedding & Party",
  "Toys and Entertainment",
  "Art and Collectibles",
  "Craft Supplies & Tools",
];

const BottomHeader = () => {
  return (
    <div className="w-full px-[10%] h-[60px] bg-[#888f950d]">
      <Row className="flex items-center h-full justify-between">
        {menus.map((item) => (
          <p className="text-[16px] text-slate-800" key={item}>
            {item}
          </p>
        ))}
      </Row>
    </div>
  );
};

export default BottomHeader;
