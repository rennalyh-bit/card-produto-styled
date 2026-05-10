import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *{
    margin:0;
    padding:0;
    box-sizing:border-box;
  }

  body{
    font-family: 'Segoe UI', sans-serif;
    
    background:
      radial-gradient(circle at top left, #1adada80 -10%, transparent 35%),
      radial-gradient(circle at bottom right, #4c0192b0 -20%, transparent 35%),
      #0f0f13;

    min-height:100vh;

    display:flex;
    justify-content:center;
    align-items:center;

    color:white;

    padding:20px;
  }

  button{
    font-family: inherit;
  }
`;

export default GlobalStyle;