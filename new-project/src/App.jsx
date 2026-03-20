import { useEffect,useState } from "react"
import ProductsForm from "./components/ProductsForm"
import ProductsList from "./components/ProductsList"
import { ToastContainer } from "react-toastify"
import {Routes,Route} from 'react-router'
import Navbar from "./components/Navbar"
function App() {
  // მდგომარეობა სადაც ინახება ყვლა პროდუქტი
  const [products, setProducts] = useState([]);
  // searchის მდგომარეობა
  const [search, setSearch] = useState("");

  // ფუნქცია რომელიც localstorageდან იღებს პროდუქტებს
  const getProducts = () => {
  const data = localStorage.getItem("products"); 
  // თუ მონაცემი არსებობს ვაქცევთ JSONდან მასივად,ხოლო თუ არა ვაბრუნებთ ცარიელ მასივს
  return data ? JSON.parse(data) : [];
};
  // ფუქნცია რომლეიც პროდუქტებს localstorageში ინახავს
  const saveProducts = (products) => {
    // მასივს ვაქცევთ JSONis ფორმატში და ვინახავთ
    localStorage.setItem("products", JSON.stringify(products));
  };

  // useeffect რომელიც კომპონენტის ჩატვირთვისას ერთხელ გაეშვება 
  useEffect(()=>{
    // პირველ ჩატვირთვაზე ვიღებთ პროდუქტებსlocalstorageდან და ვინახავთ productsმდგომარეობაში
    setProducts(getProducts());
  },[]);

   // useeffect რომელიც მუშაობს ყოველ ჯერზე როცაproducts შეიცვლება ავტომატურად ინახავს ახალ მონაცემებს localstorageში
  useEffect(()=>{
    saveProducts(products);
  },[products]);

  // ახალიპროდუქტის დამატება
  const addProduct = (product)=>{
    setProducts([...products, product]); // spreadის დახმარებით ძველ მასივს ვუმატებთ ახალ პროდუქტს
  }

  // პროდუქტის წაშლა idის მიხედვით 
  const deleteProduct = (id)=>{
    setProducts(products.filter(p=>p.id !== id)) // ვტოვებთ ყველა იმ პროდუქტს გარდა იმ აიდის
  }

  // პროდუქტის განახლება
  const updateProduct = (id, updatedFields) => {
  // ყველა პროდუქტის შემოწმება
    const updated = products.map(p =>
      // თუ id დაემთხვევა ვანახლებთ თუარადა უცვლელი დარჩება
      p.id === id ? { ...p, ...updatedFields } : p
  )
  // ვანხალებთ მდგომარეობას
  setProducts(updated)
}

  // ძიების ფუნქცია
  const filteredProducts = products.filter(p =>
    // names ვადარებთ searchის ტექსტს
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-xl mx-auto p-6">
      {/* ნავბარი */}
      <Navbar/>
      <h1 className="text-2xl font-bold mb-4 text-center">Admin Dashboard</h1>

      {/* toastify container */}
      <ToastContainer/>

      {/* react-routerის მთავარი კონტეინერი რომელიც ინახავს ყველა routeს */}
      <Routes>
        {/* Route რომელიც განსაზღვრავს კონკრეტულ გზას და იმ კომპონენტს რომელიც უნდა გამოჩნდეს ამ გზაზე გადასვლისას */}
        <Route path="/" element={<ProductsForm addProduct={addProduct} />}/>
        <Route path="/products" element={<ProductsList products={filteredProducts} deleteProduct={deleteProduct} search={search} setSearch={setSearch} updateProduct={updateProduct}/>}/>
      </Routes>
    </div>
  )
}
export default App