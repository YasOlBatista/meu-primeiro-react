import "./Button.css";

function Button({titulo}){

    function btnClicar(){
        alert("botão clicado")
    }
    return(
        <button 
            className="botao" 
           onClick={() => btnClicar()} 
        >
            {titulo}      
        </button>
    )
}

export default Button