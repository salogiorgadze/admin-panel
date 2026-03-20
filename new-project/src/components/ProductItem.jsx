import { useState, useEffect } from "react";

// productitem კომპონენტი იღებს propsებს
                           // propsის დესტრუქცია
function ProductItem({ product, deleteProduct, updateProduct }) {

  // isEdit მდგომარეობა განსაზღვრავს განახლების რეჟიმში ვართთუ არა
  const [isEdit, setIsEdit] = useState(false);
  // name მდგომარეობა ინახავს პროდუქტის სახელს
  const [name, setName] = useState(product.name);
  // price მდგომარეობა ინახავს პროდუქტის ფასს
  const [price, setPrice] = useState(product.price);
  // desc მდგომარეობა ინახავს პროდუქტის აღწერას
  const [desc, setDesc] = useState(product.desc);

  // useeffect ვიყენებთ იმისთვის რომ როცა products შეიცვლება ავტომატურად განახლდეს სახელი,ფასი და აღწერის მდგომარეობები
  useEffect(() => {
    setName(product.name);
    setPrice(product.price);
    setDesc(product.desc);
  }, [product]); // დამოკიდებულების მასივი გაეშვება მაშინ როცა productშეიცვლება

  return (
    <div className="flex justify-between items-center border p-3 rounded mb-2 mt-5 w-132">
      <div>
        {/* თუ isEdit იქნება true მაშინ გამოჩნდება ინფუთები */}
        {isEdit ? (
          <div className="flex gap-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border w-32"
              placeholder="new name"
            />
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="border w-32"
              placeholder="new price"
            />
            <input
              type="text"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="border w-32"
              placeholder="new desc.."
            />
          </div>

        ) : (
          // ხოლო თუ არის false მაშინ გამოიტანს პროდუქტის ინფორმაციას
          <>
            <h2 className="font-extrabold">{product.name}</h2>
            <p className="text-gray-600">{product.price}$</p>
            <p className="text-gray-600 font-bold">{product.desc}</p>
          </>
        )}
      </div>
      <div className="flex flex-col gap-2">
        {/* თუ განხალების რეჟიმში ვართ */}
        {isEdit ? (
          <button
            onClick={() => {
              // updateproduct ფუნქციას ვუგზავნით პროდუქტისidს და ახალ სახელს,ფასს,აღწერას
              updateProduct(product.id, {
                name,
                price: Number(price),
                desc,
                category
              });
              // შენახვის შემდეგ განახლება ხდება false
              setIsEdit(false);
            }}
            className="bg-gray-200 text-white px-3 py-1 rounded font-bold"
          >
            Save
          </button>
        ) : (
          // ხოლო თუ განახლება არის false გამოჩნდება ეedit ღილაკი
          <button
            onClick={() => {
              setIsEdit(true);
              setName(product.name);
              setPrice(product.price);
              setDesc(product.desc);
            }}
            className="bg-gray-200 text-white px-3 py-1 rounded font-bold"
          >
            Edit
          </button>
        )}
        {/* წაშლის ღილაკი */}
        <button
          onClick={() => deleteProduct(product.id)} // idის მიხედვით
          className="bg-red-400 text-white px-3 py-1 rounded font-bold"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductItem