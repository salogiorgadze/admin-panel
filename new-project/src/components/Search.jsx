// search კომპონენტი იღებს ორ propsს
// search inputის მიმდინარე მნიშვნელობა
// setsearch ფუნქცია რომელიც ცვლის search მნიშვნელობას
function Search({search,setSearch}){

    return(
        <input type="text"
            placeholder="search product"
            // controlled search მდგომარეობით
            value={search}
            // როცა მომხმარებელი რამეს ჩაწერს onChange event გამოიძახებს setSearch ფუნქციას და search მდგომარეობა განახლდება
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 p-2 rounded w-132 mt-3"
        />
    )
}

export default Search
