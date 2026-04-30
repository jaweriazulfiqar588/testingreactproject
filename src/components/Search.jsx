const Search=({searchTerm,setSearchTerm}) => {
  return (
    <div className="search">
        <div>
            
        <img src="https://static.vecteezy.com/system/resources/thumbnails/007/528/226/small/search-icon-search-icon-design-illustration-search-icon-simple-sign-free-vector.jpg" alt="search" />
       <input
       type='text'
       placeholder='Search through thousand of movies'
       value={searchTerm}
       onChange={(e)=> setSearchTerm(e.target.value)}
       />
       
       
       
        </div>
    </div>
  )
}

export default Search