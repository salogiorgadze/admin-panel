import { useState } from "react";
import {toast} from 'react-toastify'

function ProductsForm({addProduct}){
    // name მდგომარეობა ინახავს პროდუქტის სახელს
    const [name,setName] = useState('');
    // price მდგომარეობა ინახავს პროდუქტის ფასს
    const [price,setPrice] = useState('');
    // desc მდგომარეობა ინახავს პროდუქტის აღწერას
    const [desc,setDesc] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const product = {
            id: Date.now(),
            name,
            price,
            desc
        }
        addProduct(product)
        // ფორმის გასუფთავება inputების რესეტი
        setName('');
        setPrice('');
        setDesc('');
        // toastify alert
        toast.success('Product Added!');
    }
    return(
        <form className="flex gap-2 mb-6 p-4 bg-gray-100 rounded-lg shadow">  
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Product name' className="border border-gray-300 p-2 rounded w-36 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"/>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Product price" className="border border-gray-300 p-2 rounded w-36 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"/>
            <input type="text" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Product desc..." className="border border-gray-300 p-2 rounded w-36 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"/>
            <button type="submit" onClick={handleSubmit} className="bg-blue-500 text-white px-3 rounded">add</button>
        </form>
    )
}

export default ProductsForm