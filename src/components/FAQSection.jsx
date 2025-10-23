import React from "react";
import styled from "styled-components";
import FAQItem from "./FAQItem";
import photo from "../assets/Group 884.png"

const Wrapper = styled.div`
  width: 1590px;
  height: 720px;
  margin: 0 auto;
  font-family: 'Arial', sans-serif;
`;

const Container = styled.div`
width: 796px;
height: 650px;
top: 2148px;
left: 322px;
opacity: 1;
margin-left:400px;
margin-top:20px;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 2rem;
`;

const faqData = [
  {
    question: "Как оплатить заказ?",
    answer: "Вы можете оплатить заказ наличными, картой или по безналичному расчёту.",
  },
  {
    question: "Маршруты, стоимость и сроки доставки",
    answer: "Чтобы назвать вам тариф на доставку, мы должны знать вес и объем груза. Если не знаете — не страшно. Мы свяжемся с поставщиком и запросим их у него.",
  },
  {
    question: "Сколько стоят наши услуги?",
    answer: "Обычно клиенты работают с нами под ключ: поиск поставщика, выкуп и доставка.",
  },
  {
    question: "Что такое опасные грузы?",
    answer: "Опасный груз – это категория отправлений, которые в результате транспортировки могут нанести вред здоровью или жизни людей и/или окружающей среде. Для отправки опасных грузов требуется предоставление и заполнение особой документации, а также, в большинстве случаев, наличие специализированной упаковки. Для получения консультации/оформления отправки опасного груза необходимо обратиться к сотруднику call-центра или Вашему персональному менеджеру.",
  },
  {
    question: "Какие виды транспорта используются для доставки?",
    answer: "Для доставки товаров используются различные виды транспорта, включая: автомобильный, железнодорожный, авиационный.",
  },
];

const FAQSection = () => {
  return (
    <Wrapper id="faqsection">
         <img src={photo} alt="Truck" />
        <Container>
      <Title>Популярные вопросы</Title>
      {faqData.map((item, index) => (
        <FAQItem
          key={index}
          question={item.question}
          answer={item.answer}
        />
      ))}

        </Container>
      
    </Wrapper>
  );
};

export default FAQSection;