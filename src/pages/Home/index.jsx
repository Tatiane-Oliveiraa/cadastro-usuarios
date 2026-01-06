import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import Button from "../../components/Button"; //Button from "../../components/Button";
import TopBackground from "../../components/TopBackground";
import TextTitle from "../../components/Title";


import {
  Container,
  Form,
  ContainerInputs,
  Input,
  InputLabel,
} from "./styles";



function Home() {

  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  const navigate = useNavigate();

  async function registerNewUser() {
    await api.post('/usuarios', {
      email: inputEmail.current.value,
      age: parseInt(inputAge.current.value),
      name: inputName.current.value
    })


  }

  return (
    <Container>
      
      <TopBackground></TopBackground>

      <Form>
        <TextTitle> Cadastro de Usuários </TextTitle>

        <ContainerInputs>
          <div>
            <InputLabel>
              Nome <span> *</span>
            </InputLabel>
            <Input type="text" placeholder="Nome do Usuário" ref={inputName}/>
          </div>

          <div>
            <InputLabel>
              Idade <span> *</span>
            </InputLabel>
            <Input type="number" placeholder="Idade do Usuário" ref={inputAge}/>
          </div>
        </ContainerInputs>

        <div style={{ width: "100%" }}>
          <InputLabel>
            E-mail <span> *</span>
          </InputLabel>
          <Input type="email" placeholder="E-mail" ref={inputEmail}/>
        </div>

        <Button type="button" onClick={registerNewUser} theme='primary'> Cadastrar Usuário</Button>
      </Form>

      <Button type="button" onClick={() => navigate('/lista-de-usuarios')}> Ver Lista de Usuários</Button>
    </Container>
  );
}

export default Home;

/*
  Export default: 
  - Permite que o componente seja importado com qualquer nome
  - É utilizado para exportar um único componente por arquivo
exemplo: 
 export default function App() { ... }

  Export:
  - Permite que vários componentes sejam exportados
  - É utilizado para exportar vários componentes em um único arquivo
  exemplo:
  export function App() { ... }
*/
