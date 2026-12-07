import "./SearchResultsList.css";

export const SearchResult = ({result}) =>{
    return(
        <div className="list-results">{result.name}</div>
    )
}