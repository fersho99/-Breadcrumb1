import { useParams } from "react-router-dom";

export default function SingleProduct() {
  const { productId } = useParams();

  return (
    <div className="bg-white p-10 rounded-lg shadow-md mt-4">
      <h2 className="text-2xl font-bold text-gray-800">Product item</h2>
    </div>
  );
}