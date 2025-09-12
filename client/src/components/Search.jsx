export default function Search({ searchValue, setSearchValue, onSearch }) {
  return (
    <>
      <label className="small-info search-label">Search city</label>
      <input className="search" value={searchValue} type="text" pattern="^[a-zA-Z\s]+$" onChange={(e) => setSearchValue(e.target.value.replace(/[^a-zA-Z\s]/g, ""))} placeholder="City name" />
      <button className="button btn-search" type="button" onClick={(e) => onSearch(e)}>
        Search
      </button>
    </>
  );
}
