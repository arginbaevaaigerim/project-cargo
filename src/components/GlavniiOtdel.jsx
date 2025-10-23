import React from 'react';
import styled from 'styled-components';
import photo from "../assets/Group.png";

const GlavniiWrapper = styled.footer`
background-color: #f1f1f9;
  display: flex;
  color: #fff;
  text-align: center;
  padding: 10px;
  justify-content: space-between;
`;

const NavLink = styled.a`
  color:  #211D70;
  text-decoration: none;
  margin-left: 20px;

  &:hover {
    text-decoration: underline;
  }
`;

const NavLinkRed = styled.a`
  color:  #211D70;
  text-decoration: none;
  margin-left: 20px;

  &:hover {
    text-decoration: underline;
  }
`;

const Text = styled.p`
  color:  #211D70;
  margin-left: 430px;
  font-weight: 500;

`;

const Container = styled.nav`
  display: flex;
  width: 1230px;
  align-items: center;
`;

const GlavniiOtdel = () => {
  return (
    <GlavniiWrapper>
      <img src={photo} alt='photo' />
      <Container>
        <NavLinkRed href="#header">Главная</NavLinkRed>
        <NavLink href="#about">О компании</NavLink>
        <NavLink href="#services">Услуги</NavLink>
        <NavLink href= "#faqsection">FAQ</NavLink>
        <NavLink href="#footer">Контакты</NavLink>
        <Text>+996 708 11-26-01</Text>
      </Container>
    </GlavniiWrapper>
  );
};

export default GlavniiOtdel;
