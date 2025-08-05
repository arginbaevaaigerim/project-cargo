import React from 'react';
import styled from 'styled-components';
import photo from "../assets/ASIA CARGO..png";
import foto from "../assets/Vector (15).png";
import inst from "../assets/Vector (16).png";
import mod from "../assets/Vector (17).png";
import karta from "../assets/Rectangle 59.png";

const FooterWrapper = styled.footer`
width: 1660px;
height: 579px;
top: 3347px;
angle: 0 deg;
opacity: 1;
background: #6591F4B2;

`;

const ScrollButton = styled.button`
  position: absolute;
  bottom: 20px;
  right: 20px;
  background: #2e7796;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  cursor: pointer;
  transition: 0.3s;
  font-size: 16px;
 
  &:hover {
    background: #5889F6;
  }
`;

const Tecst = styled.h1`
width: 794px;
height: 88px;
top: 3377px;
left: 323px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 500;
font-style: Medium;
font-size: 36px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
text-align: center;
color: #FFFFFF;
margin-left:400px;
`;

const Container = styled.div`
display:flex;
justify-content:space-around;
width: 1660px;
height: 465px;
top: 3347px;
angle: 0 deg;
opacity: 1;
img {
width: 153px;
height: 24px;
top: 3536px;
left: 71px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 600;
font-style: SemiBold;
font-size: 20px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
margin-top:200px;
  }
`;

const ContainerDliaTexta = styled.div`
width: 334px;
height: 370px;
top: 3510px;
left: 357px;
angle: 0 deg;
opacity: 1;
`;

const Text1 = styled.h1`
width: 331px;
height: 30px;
top: 3510px;
left: 357px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 500;
font-style: Medium;
font-size: 25px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
text-align: center;
color: #FFFFFF;
`;

const Text2 = styled.p`
width: 184px;
height: 44px;
top: 3550px;
left: 357px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 500;
font-style: Medium;
font-size: 18px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
color: #FFFFFF;

`;

const Text3 = styled.p`
width: 334px;
height: 44px;
top: 3623px;
left: 357px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 500;
font-style: Medium;
font-size: 18px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
color: #FFFFFF;
`;
const Text4 = styled.p`
width: 157px;
height: 44px;
top: 3696px;
left: 357px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 500;
font-style: Medium;
font-size: 18px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
color: #FFFFFF;
`;

const Text5 = styled.p`
width: 236px;
height: 44px;
top: 3769px;
left: 357px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 500;
font-style: Medium;
font-size: 18px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
color: #FFFFFF;
`;

const ContainerDliakartinoc = styled.div`
display:flex;
justify-content:space-around;
width: 200px;
height: 44px;
top: 3769px;
left: 357px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 500;
font-style: Medium;
font-size: 18px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
color: #FFFFFF;

img {
width: 28px;
height: 27.71px;
top: 3855px;
left: 357px;
angle: 0 deg;
opacity: 1;
margin-top:5px;
  }
`;
const ContainerDliaKarti = styled.div`
width: 571px;
height: 373px;
top: 3510px;
left: 799px;
angle: 0 deg;
opacity: 1;
border-radius: 20px;

img {
width: 571px;
height: 373px;
top: 3510px;
left: 799px;
angle: 0 deg;
opacity: 1;
border-radius: 20px;
margin-top:-1px;
  }
`;
const Footer = ({onScrollTop }) => {
  return (
    <FooterWrapper>
      <Tecst>
        Приезжайте к нам в офис, и мы поможем определиться с выбором
      </Tecst>
      <Container>
        <ScrollButton onClick={onScrollTop}>Вниз ↓</ScrollButton>
        <img src={photo} alt="Truck" />
        <ContainerDliaTexta>
          <Text1>Контактная информация</Text1>
          <Text2>
            Время работы:
            Пн- пт 08:00 - 20:00
          </Text2>
          <Text3>
            Адрес:
            г.Бишкек, ул. Абдырахманова, д. 86
          </Text3>
          <Text4>
            Телефон:
            +996 708-11-26-01
          </Text4>
          <Text5>
            Email:
            tranzit_cargo@gmail.com
          </Text5>
          <ContainerDliakartinoc>
             <img src={foto} alt="Truck" />
             <img src={inst} alt="Truck" />
            <img src={mod} alt="Truck" />
          </ContainerDliakartinoc>
        </ContainerDliaTexta>
        <ContainerDliaKarti>
            <img src={karta} alt="Truck" />
        </ContainerDliaKarti>
        
      </Container>
      

    </FooterWrapper>
  );
};

export default Footer;