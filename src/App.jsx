import Button from "./components/Button/Button";
import Card from "./components/Card/Card";
import './App.css'

function App() {
  let nome = "Yasmim";
  let email = "yasmim@example.com";

  let alunos = ["Duda", "Maria", "João", "Ana"];

  let contatos = [
    { nome: "Duda", idade: 25 },
    { nome: "Maria", idade: 30 },
    { nome: "João", idade: 28 },
    { nome: "Ana", idade: 22 }
  ];
  return (
      <div>

        <h1 style={{backgroundColor: 'blue', padding: '20px', color: 'white', fontWeight: 'bold'}}>Meu primeiro prog usando react</h1>

        <h2>hello world</h2>

        <p>Usuário Logado: {nome} - E-mail: {email}</p>

        <h3>Lista de alunos:</h3>
        <div>{alunos.map((aluno) => (<p>{aluno}</p>))}</div>

        <h3>Lista de contatos:</h3>
        <div>
          {contatos.map((contato) => (
            <div>
            <p>Nome: {contato.nome} - Idade: {contato.idade} anos</p>
            </div>
          ))}
        </div>

          <Button titulo="Entrar" mensagem="Entrando no aplicativo" desabilitado/>
          <Button titulo="Sair" mensagem="Saindo do aplicativo"/>
          <Button titulo="Limpar" mensagem="Limpando os campos" desabilitado/>
          <div className="cards">
            <Card titulo="titulo 1" descricao="Descrição 1"/>
            <Card titulo="titulo 2" descricao="Descrição 2"/>
            <Card titulo="titulo 3" descricao="Descrição 3"/>
          </div>

      </div>
      
  )
}

export default App