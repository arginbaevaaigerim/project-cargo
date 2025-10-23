import React from 'react';
import styled from 'styled-components';
import photo from "../assets/Group 883.png"
import avto from "../assets/Group 906.png"
import vozdush from "../assets/Group 907.png"
import zhelezo from "../assets/Group 909.png"
const ServicesWrapper = styled.section`
  padding: 50px 20px;
  background: #5889F6B2;
 width: 1550px;
height: 500px;
top: 1419px;
angle: 0 deg;
opacity: 1;

`;

const Container = styled.div`
 margin-left:1170px;
`;

const Title = styled.h2`
width: 246px;
height: 51px;
top: 1510px;
left: 597px;
angle: 0 deg;
opacity: 1;
font-family: Montserrat;
font-weight: 500;
font-style: Medium;
font-size: 36px;
leading-trim: NONE;
line-height: 100%;
letter-spacing: 0%;
color: #FFFFFF;
margin-left:665px;
`;

const Cards = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  gap: 20px;
`;
const Card = styled.div`
  background: #5889F6B2;
  border-radius: 10px;
  text-align: center;
 width: 349px;
 height: 337px;
 top: 1583px;
 left: 70px;
 angle: 0 deg;
 opacity: 1;

  img {
   width: 349px;
   height: 337px;
   top: 1583px;
   left: 70px;
   angle: 0 deg;
  opacity: 1;
  }
`;
const Services = () => {
  return (
    <ServicesWrapper id="services">
      <Container>
        <img src={photo} alt="Truck" />
      </Container>

      <Title>Наши услуги</Title>
      <Cards>
        <Card>
          <img src={avto} alt="Truck" />
        </Card>
        <Card>
          <img src={vozdush} alt="Plane" />
        </Card>
        <Card>
          <img src={zhelezo} alt="Train" />
        </Card>
      </Cards>
    </ServicesWrapper>
  );
};

export default Services;