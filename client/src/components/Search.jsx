export default function Search({ searchValue, setSearchValue, onSearch }) {
  return (
    <>
      <label className="small-info search-label">Search city</label>
      <input className="search" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} placeholder="City" />
      <button className="button btn-search" onClick={(e) => onSearch(e)}>
        Search
      </button>
    </>
  );
}
