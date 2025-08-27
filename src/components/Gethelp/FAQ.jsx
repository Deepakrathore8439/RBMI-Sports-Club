import React, { useState } from 'react';
import styled from 'styled-components';

const FAQContainer = styled.div`
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1rem;
`;

const Title = styled.h2`
  text-align: center;
  color: #2c3e50;
  margin-bottom: 2rem;
  font-size: 2rem;
`;

const FAQList = styled.div`
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const FAQItem = styled.div`
  border-bottom: 1px solid #eaeaea;
  background: #fff;
`;

const Question = styled.button`
  width: 100%;
  text-align: left;
  padding: 1.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  color: #2c3e50;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #f9f9f9;
  }

  span {
    font-size: 1.5rem;
  }
`;

const Answer = styled.div`
  padding: 0 1.5rem;
  max-height: ${({ isOpen }) => (isOpen ? '500px' : '0')};
  overflow: hidden;
  transition: all 0.3s ease;
  background: #f9f9f9;
  border-left: 4px solid #3498db;

  p {
    padding: 1.5rem 0;
    margin: 0;
    color: #34495e;
    line-height: 1.6;
  }
`;

const SportsFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "How do I register a new team?",
      answer: "Navigate to the Teams section, click 'Add New Team', fill in the required details including team name, sport type, and primary contact information. Submit the form for verification."
    },
    {
      question: "What's the player transfer policy?",
      answer: "Player transfers are allowed during designated transfer windows. Both teams must agree to the transfer, and league administrators must approve the transaction through the management portal."
    },
    {
      question: "How are game schedules generated?",
      answer: "Schedules are auto-generated based on venue availability, team preferences, and league regulations. You can manually adjust schedules through the calendar interface after generation."
    },
    {
      question: "Can I integrate wearable device data?",
      answer: "Yes, our platform supports integration with major wearable devices. Connect via API in the settings menu to import player performance metrics."
    },
    {
      question: "How do I handle player injuries?",
      answer: "Report injuries immediately through the player profile page. Our system will automatically adjust availability and notify medical staff. Detailed protocols are available in the resources section."
    }
  ];

  return (
    <FAQContainer>
      <Title>Sports Management FAQs</Title>
      <FAQList>
        {faqs.map((faq, index) => (
          <FAQItem key={index}>
            <Question onClick={() => toggleFAQ(index)}>
              {faq.question}
              <span>{activeIndex === index ? '−' : '+'}</span>
            </Question>
            <Answer isOpen={activeIndex === index}>
              <p>{faq.answer}</p>
            </Answer>
          </FAQItem>
        ))}
      </FAQList>
    </FAQContainer>
  );
};

export default SportsFAQ;