import  "../styles/Header.css";

export default function Container({text}){
    return(
        <div className="container">
            <p>{text}</p>
        </div>
    )
}