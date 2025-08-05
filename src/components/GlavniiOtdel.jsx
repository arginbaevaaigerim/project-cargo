import React from 'react';
import styled from 'styled-components';
import photo from "../assets/Group.png"

const GlavniiWrapper = styled.footer`
  display:flex;
  color: #fff;
  text-align: center;
  padding: 10px;
  justify-content:space-between;
`;

const Container = styled.div`
display:flex;
width: 1230px;
height: 24.12;
top: 26px;
left: 457px;
opacity: 1;
`;

const Text = styled.p`
width: 190px;
height: 14.62;
top: 27px;
left: 594px;
opacity: 1;
color: #000000;
`;
const GlavniiOtdel = () => {
  return (
    <GlavniiWrapper>
      <img src={photo} alt='photo'/>
      <Container>
        <Text>Главная</Text>
        <Text>О компании</Text>
        <Text>Услуги</Text>
        <Text>FAQ</Text>
        <Text>Контакты</Text>
        <Text>+996 708 11-26-01</Text>
      </Container>
    </GlavniiWrapper>
  );
};

export default GlavniiOtdel ;