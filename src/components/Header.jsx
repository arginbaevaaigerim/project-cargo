import React from 'react';
import styled from 'styled-components';
import gruzovic from "../assets/Rectangle 72.png"
import samolet from "../assets/Rectangle 77.png"
import poezd from "../assets/Rectangle 73.png"

const HeaderWrapper = styled.header`
  color: #fff;
  padding: 10px 20px;
  text-align: center;
`;

const BackgraundContainer = styled.div`
width: 591.69px;
height: 400.11px;
top: 58px;
left: -199px;
angle: -159.98 deg;
opacity: 1;
border-radius: 70px;
background: linear-gradient(222.57deg, #7658F6 5.84%, rgba(88, 137, 246, 0) 100.35%);
position: absolute;
transform: rotate(-200deg);
z-index: 1; /* ниже текста */
margin-right:50px;
margin-top:180px;
`;
const ContainerDliaTexta = styled.div`
 width:700px;
 height:230px;
text-align:center;
 position: relative;
  z-index: 2; /* поверх фона */
  padding: 40px;
  color: #fff;
  font-family: sans-serif;
`;
const Text1 = styled.h1`
width: 505px;
height: 110px;
top: 189px;
left: 71px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 600;
font-style: SemiBold;
font-size: 45px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
color: #211D70;
`;

const Text2 = styled.h1`
width: 700px;
height: 78px;
top: 318px;
left: 72px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 500;
font-style: Medium;
font-size: 32px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
color: #211D70;
margin-top:-28px;
`;
const BackgraundContainer2 = styled.div`
width: 970.60px;
height: 569.04px;
top: -118px;
left: 679px;
angle: 26.67 deg;
opacity: 1;
border-top-left-radius: 70px;
border-bottom-right-radius: 70px;
border-bottom-left-radius: 70px;
background: linear-gradient(222.57deg, #5889F6 5.84%, rgba(88, 137, 246, 0) 100.35%);
position: absolute;
transform: rotate(-380deg);
z-index: 1; /* ниже текста */
margin-top:170px;
margin-left:100px;
`;
const Images = styled.div`
  width: 550px;
  height: 550px;
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-left:800px;
  margin-top: -360px;
  position: relative;
  z-index: 2; /* поверх фона */
  padding: 40px;
  color: #fff;
  font-family: sans-serif;
   img {
  width: 298px;
  height: 298px;
  top: 93.82px;
  left: 941.52px;
  border-radius: 15px;
  border-width: 9px;
  angle: -135 deg;
  opacity: 1;
  
  }
`;

const Header = () => {
  return (
    <HeaderWrapper id="header" >
      
      <BackgraundContainer>
      </BackgraundContainer>
        <ContainerDliaTexta>
         <Text1>Доставим товар быстро и безопасно!</Text1>
         <Text2>Доставка, хранение, складирование грузов любой сложности и объема!</Text2>
       </ContainerDliaTexta>
       
     <BackgraundContainer2>
     </BackgraundContainer2>
      <Images>
        <img src={gruzovic} alt="Truck" />
      </Images>

      <Images>
        <img src={samolet} alt="Plane" />
        <img src={poezd} alt="Train" />
      </Images>
     

    </HeaderWrapper>
  );
};

export default Header;