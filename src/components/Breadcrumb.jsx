export default function Breadcrumb({ size, color }) {
  return (
    <div className="bg-white flex justify-center w-full">
      <ul className="flex border p-2 gap-6 text-xl text-[#2E4053] items-center">
        {!size && !color && (
          <li className="bg-[#b572d6] text-white p-4 rounded-md">All</li>
        )}
        {size && (
          <li className="bg-[#b572d6] text-white p-4 rounded-md">Size: {size}</li>
        )}
        {size && color && <span>/</span>}
        {color && (
          <li className="bg-[#b572d6] text-white p-4 rounded-md capitalize">Color: {color}</li>
        )}
      </ul>
    </div>
  );
}