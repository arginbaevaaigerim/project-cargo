import React, { useState } from "react";
import styled from "styled-components";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";


const Container = styled.div`
  border-bottom: 1px solid #ccc;
  padding: 1rem 0;
`;

const Question = styled.div`
  display: flex;
  justify-content: space-between;
  cursor: pointer;
  font-weight: 500;
  font-size: 1.1rem;
  color:#211D70;
`;

const Answer = styled.div`
  margin-top: 0.5rem;
  color:#5889F6;
  line-height: 1.5;
  max-height: ${({ isOpen }) => (isOpen ? "1000px" : "0")};
  overflow: hidden;
  transition: max-height 0.3s ease;
`;

const IconWrapper = styled.div`
  margin-left: 10px;
`;

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    
        <Container>
      <Question onClick={() => setIsOpen(!isOpen)}>
        {question}
        <IconWrapper>
          {isOpen ? <FaChevronUp /> : <FaChevronDown />}
        </IconWrapper>
      </Question>
      <Answer isOpen={isOpen}>{answer}</Answer>
    </Container>
    
   
  );
};

export default FAQItem;