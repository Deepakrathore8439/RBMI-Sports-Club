import React, { useState } from 'react';
import styled from 'styled-components';

const SupportContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Header = styled.header`
  text-align: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #0d3b66 0%, #1a659e 100%);
  border-radius: 12px;
  color: white;
  margin-bottom: 3rem;
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '';
    position: absolute;
    top: -50px;
    right: -50px;
    width: 200px;
    height: 200px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
  }
  
  &:after {
    content: '';
    position: absolute;
    bottom: -80px;
    left: -60px;
    width: 300px;
    height: 300px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 50%;
  }
`;

const Title = styled.h1`
  font-size: 2.8rem;
  margin-bottom: 1rem;
  font-weight: 700;
  position: relative;
  z-index: 2;
`;

const Subtitle = styled.p`
  font-size: 1.4rem;
  max-width: 700px;
  margin: 0 auto;
  opacity: 0.9;
  font-weight: 300;
  position: relative;
  z-index: 2;
`;

const SupportGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 4rem 0;
`;

const SupportCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border-top: 4px solid #1a659e;
  text-align: center;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  }
`;

const CardIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1.5rem;
  color: #1a659e;
`;

const CardTitle = styled.h3`
  color: #0d3b66;
  margin-bottom: 1rem;
  font-size: 1.5rem;
`;

const CardDescription = styled.p`
  color: #5f6c7b;
  line-height: 1.7;
  margin-bottom: 1.5rem;
`;

const CardButton = styled.button`
  background: #0d3b66;
  color: white;
  border: none;
  padding: 0.8rem 1.8rem;
  font-size: 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  
  &:hover {
    background: #1a659e;
    transform: translateY(-2px);
  }
`;

const SectionTitle = styled.h2`
  text-align: center;
  color: #0d3b66;
  font-size: 2.2rem;
  margin: 4rem 0 2rem;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -12px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: #f9a826;
    border-radius: 2px;
  }
`;

const FaqContainer = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  margin: 3rem 0;
`;

const FaqItem = styled.div`
  border-bottom: 1px solid #eaeaea;
  padding: 1.5rem 0;
`;

const FaqQuestion = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  font-weight: 600;
  color: #0d3b66;
  font-size: 1.1rem;
`;

const FaqAnswer = styled.div`
  padding-top: 1rem;
  color: #5f6c7b;
  line-height: 1.7;
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
`;

const Icon = styled.span`
  font-size: 1.5rem;
`;

const ContactForm = styled.div`
  background: linear-gradient(to right, #ffffff 0%, #f8f9fa 100%);
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  margin: 4rem 0;
`;

const FormTitle = styled.h3`
  text-align: center;
  color: #0d3b66;
  font-size: 1.8rem;
  margin-bottom: 2rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.8rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.6rem;
  font-weight: 500;
  color: #0d3b66;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem;
  border: 1px solid #dce0e5;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s;
  
  &:focus {
    border-color: #1a659e;
    outline: none;
    box-shadow: 0 0 0 3px rgba(26, 101, 158, 0.1);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 1rem;
  border: 1px solid #dce0e5;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s;
  
  &:focus {
    border-color: #1a659e;
    outline: none;
    box-shadow: 0 0 0 3px rgba(26, 101, 158, 0.1);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 1rem;
  border: 1px solid #dce0e5;
  border-radius: 8px;
  font-size: 1rem;
  min-height: 150px;
  resize: vertical;
  transition: border-color 0.3s;
  
  &:focus {
    border-color: #1a659e;
    outline: none;
    box-shadow: 0 0 0 3px rgba(26, 101, 158, 0.1);
  }
`;

const SubmitButton = styled.button`
  background: #f9a826;
  color: white;
  border: none;
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  display: block;
  margin: 2rem auto 0;
  transition: background 0.3s, transform 0.2s;
  box-shadow: 0 4px 12px rgba(249, 168, 38, 0.3);
  
  &:hover {
    background: #e6951f;
    transform: translateY(-2px);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 3rem;
  margin: 3rem 0;
`;

const ContactItem = styled.div`
  text-align: center;
  flex: 1;
  min-width: 200px;
`;

const ContactIcon = styled.div`
  font-size: 2.5rem;
  color: #1a659e;
  margin-bottom: 1rem;
`;

const ContactTitle = styled.h4`
  color: #0d3b66;
  margin-bottom: 0.5rem;
  font-size: 1.3rem;
`;

const ContactDetail = styled.p`
  color: #5f6c7b;
  margin-bottom: 0.5rem;
`;

const SupportPage = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    team: '',
    category: 'general',
    subject: '',
    message: ''
  });

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would handle form submission to your backend
    console.log('Support ticket submitted:', formData);
    alert('Your support request has been submitted successfully! Our team will contact you shortly.');
    setFormData({
      name: '',
      email: '',
      team: '',
      category: 'general',
      subject: '',
      message: ''
    });
  };

  const faqs = [
    {
      question: "How do I add players to my team roster?",
      answer: "Navigate to your team dashboard, click 'Manage Roster', then select 'Add Player'. Fill in the player's details including name, position, and contact information. You can also bulk upload players using our CSV template."
    },
    {
      question: "Can I reschedule games due to weather conditions?",
      answer: "Yes, team managers can reschedule games. Go to the schedule section, find the game you want to reschedule, click 'Edit', and select 'Reschedule'. You'll be able to propose new dates and times which will be sent to the opposing team for approval."
    },
    {
      question: "How do I integrate wearable device data with the system?",
      answer: "Our platform supports integration with most fitness trackers and GPS devices. Go to Settings > Integrations and select your device. Follow the authorization steps to connect. Data will automatically sync after practices and games."
    },
    {
      question: "What payment methods do you accept for registration fees?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and ACH bank transfers. Organization administrators can also enable payment plans for participants."
    },
    {
      question: "How do I generate performance reports for my athletes?",
      answer: "Visit the player profile, click on 'Performance Reports'. You can generate reports by date range, game, or practice session. Customize metrics and export as PDF or CSV for sharing with athletes or scouts."
    }
  ];

  const supportCategories = [
    { 
      id: 'roster', 
      name: 'Roster Management', 
      icon: '👥', 
      description: 'Help with player management, team creation, and roster updates' 
    },
    { 
      id: 'scheduling', 
      name: 'Game Scheduling', 
      icon: '📅', 
      description: 'Assistance with scheduling games, practices, and tournaments' 
    },
    { 
      id: 'payments', 
      name: 'Payments & Billing', 
      icon: '💳', 
      description: 'Support for registration fees, payments, and billing inquiries' 
    },
    { 
      id: 'performance', 
      name: 'Performance Analytics', 
      icon: '📊', 
      description: 'Help with stats tracking, performance reports, and data analysis' 
    },
    { 
      id: 'medical', 
      name: 'Medical & Safety', 
      icon: '🩺', 
      description: 'Support for injury tracking, medical forms, and safety protocols' 
    },
    { 
      id: 'technical', 
      name: 'Technical Support', 
      icon: '🛠️', 
      description: 'Troubleshooting for app issues, integrations, and technical problems' 
    }
  ];

  return (
    <SupportContainer>
      <Header>
        <Title>Sports Management Support</Title>
        <Subtitle>We're here to help you manage your teams, schedules, and athletes more effectively</Subtitle>
      </Header>

      <SupportGrid>
        {supportCategories.map((category) => (
          <SupportCard key={category.id}>
            <CardIcon>{category.icon}</CardIcon>
            <CardTitle>{category.name}</CardTitle>
            <CardDescription>{category.description}</CardDescription>
            <CardButton>Get Help</CardButton>
          </SupportCard>
        ))}
      </SupportGrid>

      <ContactInfo>
        <ContactItem>
          <ContactIcon>📞</ContactIcon>
          <ContactTitle>Phone Support</ContactTitle>
          <ContactDetail>+1 (800) 555-SPORT</ContactDetail>
          <ContactDetail>Available 8AM-8PM EST, Mon-Fri</ContactDetail>
        </ContactItem>
        <ContactItem>
          <ContactIcon>✉️</ContactIcon>
          <ContactTitle>Email Support</ContactTitle>
          <ContactDetail>support@sportspro.com</ContactDetail>
          <ContactDetail>Response within 24 hours</ContactDetail>
        </ContactItem>
        <ContactItem>
          <ContactIcon>💬</ContactIcon>
          <ContactTitle>Live Chat</ContactTitle>
          <ContactDetail>Available 9AM-6PM EST</ContactDetail>
          <ContactDetail>Click the chat icon below</ContactDetail>
        </ContactItem>
      </ContactInfo>

      <SectionTitle>Frequently Asked Questions</SectionTitle>
      <FaqContainer>
        {faqs.map((faq, index) => (
          <FaqItem key={index}>
            <FaqQuestion onClick={() => toggleFaq(index)}>
              {faq.question}
              <Icon>{activeFaq === index ? '−' : '+'}</Icon>
            </FaqQuestion>
            <FaqAnswer isOpen={activeFaq === index}>
              {faq.answer}
            </FaqAnswer>
          </FaqItem>
        ))}
      </FaqContainer>

      <SectionTitle>Submit a Support Request</SectionTitle>
      <ContactForm>
        <FormTitle>How can we help you today?</FormTitle>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
            <FormGroup style={{ flex: '1 1 300px' }}>
              <Label>Your Name*</Label>
              <Input 
                type="text" 
                name="name" 
                value={formData.name}
                onChange={handleChange}
                required 
                placeholder="Coach/Manager name"
              />
            </FormGroup>
            
            <FormGroup style={{ flex: '1 1 300px' }}>
              <Label>Email Address*</Label>
              <Input 
                type="email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}
                required 
                placeholder="your.email@team.org"
              />
            </FormGroup>
          </div>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
            <FormGroup style={{ flex: '1 1 300px' }}>
              <Label>Team/Organization*</Label>
              <Input 
                type="text" 
                name="team" 
                value={formData.team}
                onChange={handleChange}
                required 
                placeholder="Team name or organization"
              />
            </FormGroup>
            
            <FormGroup style={{ flex: '1 1 300px' }}>
              <Label>Support Category*</Label>
              <Select 
                name="category" 
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="general">General Inquiry</option>
                <option value="roster">Roster Management</option>
                <option value="scheduling">Game Scheduling</option>
                <option value="payments">Payments & Billing</option>
                <option value="performance">Performance Analytics</option>
                <option value="medical">Medical & Safety</option>
                <option value="technical">Technical Support</option>
                <option value="account">Account Management</option>
              </Select>
            </FormGroup>
          </div>
          
          <FormGroup>
            <Label>Subject*</Label>
            <Input 
              type="text" 
              name="subject" 
              value={formData.subject}
              onChange={handleChange}
              required 
              placeholder="Briefly describe your issue"
            />
          </FormGroup>
          
          <FormGroup>
            <Label>Detailed Description*</Label>
            <TextArea 
              name="message" 
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Please describe your issue in detail. Include steps to reproduce if applicable."
            />
          </FormGroup>
          
          <SubmitButton type="submit">Submit Request</SubmitButton>
        </form>
      </ContactForm>

      <div style={{ textAlign: 'center', margin: '3rem 0' }}>
        <p style={{ fontSize: '1.1rem', color: '#5f6c7b' }}>
          Need immediate assistance? Call our 24/7 emergency support line for critical game-day issues: 
          <strong style={{ color: '#0d3b66', marginLeft: '0.5rem' }}>+1 (800) 555-EMERGENCY</strong>
        </p>
      </div>
    </SupportContainer>
  );
};

export default SupportPage;