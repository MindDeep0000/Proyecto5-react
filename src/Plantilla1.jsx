import "./Style.css"

export default function Plantilla(props){
    return(
        <>
            <div className="padre">
                <h1>{props.tit}</h1>
                <h2>hola {props.nom}</h2>
            </div>
        </>
    );
}