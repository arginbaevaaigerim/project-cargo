import React from 'react';
import styled from 'styled-components';
import photo from "../assets/Group 882.png"
import stroitel  from "../assets/Rectangle 48.png"
import gruzovic from "../assets/Rectangle 50.png"
const AboutWrapper = styled.section`
  background: #fff;
  padding: 100px 10px;
`;


const ContainerDliaTexta = styled.div`
display:flex;
width: 1500px;
height: 520px;
top: 883px;
left: 71px;
border-radius: 25px;
angle: 0 deg;
opacity: 1;
margin-left:30px;
`;

const Container = styled.div`
width: 700px;
height: 450px;
top: 883px;
left: 71px;
border-radius: 25px;
angle: 0 deg;
opacity: 1;
margin-left:30px;
`;
const Title = styled.h2`
width: 233px;
height: 44px;
top: 919px;
left: 71px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 500;
font-style: Medium;
font-size: 36px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;

`;

const Text = styled.p`
width: 601px;
height: 150px;
top: 1012px;
left: 71px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 400;
font-style: Regular;
font-size: 25px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;

`;

const Tecst = styled.p`
 width: 601px;
height: 120px;
top: 1185px;
left: 71px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 400;
font-style: Regular;
font-size: 25px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;

`;

const ContainerDliaFoto1 = styled.div`
width: 350px;
height: 390px;
top: 883px;
left: 71px;
border-radius: 25px;
angle: 0 deg;
opacity: 1;
margin-left:30px;
`;
const ContainerDliaFoto2 = styled.div`
width: 350px;
height: 390px;
top: 883px;
left: 71px;
border-radius: 25px;
angle: 0 deg;
opacity: 1;
margin-top:140px;
`;
const About = () => {
  return (
    <AboutWrapper id="about">
       <img src={photo} alt="Truck" />
       <ContainerDliaTexta>
        <Container>
          <Title>О компании</Title>
      <Text>
       Транспортная компания «Tranzit Cargo» предлагает оптимальные и комплексные решения для перевозок сборных грузов (LTL) и отдельными машинами (FTL) из Бишкека во все города России.
      </Text>
      <Tecst>
        Если Вам требуется доставить крупную партию груза - мы выделим под Ваш груз персональный транспорт в любое удобное для Вас время.
      </Tecst>

        </Container>

      <ContainerDliaFoto1>
         <img src={stroitel} alt="Truck" />
       </ContainerDliaFoto1>

       <ContainerDliaFoto2>
         <img src={gruzovic} alt="Truck" />
       </ContainerDliaFoto2>

       </ContainerDliaTexta>
     
    </AboutWrapper>
  );
};

export default About;