import styled from "styled-components";

const Card = styled.div`
  width: 340px;

  padding: 24px;

  border-radius: 28px;

  background: rgba(255, 255, 255, 0.03);

  backdrop-filter: blur(16px);

  border: 1px solid rgba(255,255,255,0.1);

  box-shadow:
    0 8px 32px rgba(0,0,0,0.35),
    inset 0 1px 1px rgba(255,255,255,0.08);

  transition: 0.4s;

  position: relative;

  overflow: hidden;

  &:hover{
    transform: translateY(-10px) scale(1.02);

    box-shadow:
      0 20px 40px rgba(0,0,0,0.45),
      0 0 25px rgba(127, 90, 240, 0.3);
  }

  &::before{
    content:"";

    position:absolute;

    width:160px;
    height:160px;

    background: rgba(255,255,255,0.08);

    border-radius:50%;

    top:-50px;
    right:-50px;
  }
`;

const Categoria = styled.span`
  display:inline-block;

  padding:6px 12px;

  border-radius:999px;

  background: rgba(255,255,255,0.08);

  font-size:12px;

  margin-bottom:18px;

  letter-spacing:1px;

  text-transform:uppercase;
`;

const Nome = styled.h2`
  font-size:28px;

  margin-bottom:10px;

  line-height:1.2;
`;

const Descricao = styled.p`
  color:#cfcfcf;

  font-size:15px;

  line-height:1.6;

  margin-bottom:22px;
`;

const Footer = styled.div`
  display:flex;

  justify-content:space-between;

  align-items:center;
`;

const Preco = styled.h3`
  font-size:30px;

  font-weight:700;
`;

const Botao = styled.button`
  border:none;

  padding:14px 22px;

  border-radius:16px;

  cursor:pointer;

  font-weight:700;

  color:white;

  transition:0.3s;

   background: ${({ $adicionado }) =>
    $adicionado ? "#198754" : "#6c757d"};
    

  box-shadow: ${(props) =>
    props.adicionado
      ? "0 0 20px rgba(25,135,84,0.5)"
      : "0 0 20px rgba(108,117,125,0.3)"};

  &:hover{
    transform:scale(1.06);
  }

  &:active{
    transform:scale(0.96);
  }
`;

function CardProduto({ nome, preco, adicionado }) {
  return (
    <Card>
      <Categoria>Premium</Categoria>

      <Nome>{nome}</Nome>

      <Descricao>
        Produto desenvolvido com design moderno e foco em
        experiência auditiva. utilizando Styled Components.
      </Descricao>

      <Footer>
        <Preco>{preco}</Preco>

        <Botao $adicionado={adicionado}>
          {adicionado
            ? "Adicionado"
            : "Adicionar"}
        </Botao>
      </Footer>
    </Card>
  );
}

export default CardProduto;