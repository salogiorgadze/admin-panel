import ProductItem from "./ProductItem";
import Search from "./Search";

// productslist კომპონენტი იღებს propsებს
// deleteproduct ფუნქცია რომელიც შლის პროდუქტს
// search ძებნის მიმდინარე მნიშვნელობა
// setsearch ფუნქცია რომელიც ცვლის search მნიშვნელობას
// updateproduct ფუნქცია რომელიც ანახლებს პროდუქტს
                           // propsის დესტრუქცია
function ProductsList({products,deleteProduct,search,setSearch,updateProduct}){
    return(
        <div>
            <hr />
            {/* search კომპონენტი რასაც გადავცემთ search მდგომარეობას და setsearch ფუნქციას */}
            <Search search={search} setSearch={setSearch} />
            {
                products.map(product => (
                    // თითოეული პროდუქტი გადავეცით productitem კომპონენტს
                    <ProductItem
                        key={product.id}
                        product={product}
                        deleteProduct={deleteProduct}
                        updateProduct={updateProduct}
                    />
                ))
            }
        </div>
    )
}
export default ProductsList

