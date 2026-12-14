import "./SearchResultsList.css";
import { useNavigate } from "react-router-dom";


export const SearchResult = ({result}) =>{

    const navigate = useNavigate()
    return(
        <div className="list-results"
        onClick={() => navigate(`/user/${result.id}`)}>{result.name}</div>
    )
}