import React, { useState } from 'react';
import styled from 'styled-components';

const AffiliateContainer = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1.5rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Header = styled.header`
  text-align: center;
  padding: 3rem 0;
  background: linear-gradient(135deg, #0d3b66 0%, #1a659e 100%);
  border-radius: 12px;
  color: white;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 2.8rem;
  margin-bottom: 1rem;
  font-weight: 700;
`;

const Subtitle = styled.p`
  font-size: 1.4rem;
  max-width: 700px;
  margin: 0 auto;
  opacity: 0.9;
  font-weight: 300;
`;

const SectionTitle = styled.h2`
  text-align: center;
  color: #0d3b66;
  font-size: 2.2rem;
  margin-bottom: 3rem;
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

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 4rem 0;
`;

const BenefitCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  text-align: center;
  border-top: 4px solid #1a659e;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  }
`;

const BenefitIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1.5rem;
  color: #1a659e;
`;

const BenefitTitle = styled.h3`
  color: #0d3b66;
  margin-bottom: 1rem;
  font-size: 1.5rem;
`;

const BenefitDescription = styled.p`
  color: #5f6c7b;
  line-height: 1.7;
`;

const StatsContainer = styled.div`
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  background: #f8f9fa;
  padding: 3rem;
  border-radius: 12px;
  margin: 4rem 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
`;

const StatItem = styled.div`
  text-align: center;
  padding: 1rem;
`;

const StatValue = styled.div`
  font-size: 3rem;
  font-weight: 700;
  color: #1a659e;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 1.1rem;
  color: #5f6c7b;
`;

const CommissionStructure = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  margin: 4rem 0;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 1.5rem;
  
  th, td {
    padding: 1.2rem;
    text-align: left;
    border-bottom: 1px solid #eaeaea;
  }
  
  th {
    background: #f1f7fd;
    color: #0d3b66;
    font-weight: 600;
  }
  
  tr:last-child td {
    border-bottom: none;
  }
  
  tr:hover td {
    background: #f9fbfe;
  }
`;

const FormContainer = styled.div`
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
  
  &:active {
    transform: translateY(0);
  }
`;

const AffiliateProgram = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    website: '',
    audience: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically handle form submission to your backend
    console.log('Form submitted:', formData);
    alert('Application submitted successfully! We will contact you shortly.');
    setFormData({
      name: '',
      email: '',
      organization: '',
      website: '',
      audience: '',
      message: ''
    });
  };

  return (
    <AffiliateContainer>
      <Header>
        <Title>Sports Management Affiliate Program</Title>
        <Subtitle>Earn commissions by referring teams, leagues, and sports organizations to our platform</Subtitle>
      </Header>

      <SectionTitle>Program Benefits</SectionTitle>
      <BenefitsGrid>
        <BenefitCard>
          <BenefitIcon>💰</BenefitIcon>
          <BenefitTitle>Generous Commissions</BenefitTitle>
          <BenefitDescription>Earn up to 30% recurring commission on every referral's subscription revenue for the lifetime of their account.</BenefitDescription>
        </BenefitCard>
        
        <BenefitCard>
          <BenefitIcon>📈</BenefitIcon>
          <BenefitTitle>Performance Bonuses</BenefitTitle>
          <BenefitDescription>Receive additional bonuses when you reach referral milestones. Top affiliates earn exclusive rewards.</BenefitDescription>
        </BenefitCard>
        
        <BenefitCard>
          <BenefitIcon>🛠️</BenefitIcon>
          <BenefitTitle>Marketing Resources</BenefitTitle>
          <BenefitDescription>Access ready-made banners, email templates, and social media content to help promote our platform.</BenefitDescription>
        </BenefitCard>
        
        <BenefitCard>
          <BenefitIcon>📊</BenefitIcon>
          <BenefitTitle>Real-time Tracking</BenefitTitle>
          <BenefitDescription>Monitor your referrals, commissions, and performance through our comprehensive dashboard.</BenefitDescription>
        </BenefitCard>
        
        <BenefitCard>
          <BenefitIcon>🤝</BenefitIcon>
          <BenefitTitle>Dedicated Support</BenefitTitle>
          <BenefitDescription>Get personalized support from our affiliate managers to help maximize your earnings.</BenefitDescription>
        </BenefitCard>
        
        <BenefitCard>
          <BenefitIcon>🏆</BenefitIcon>
          <BenefitTitle>Exclusive Events</BenefitTitle>
          <BenefitDescription>Top affiliates receive invitations to exclusive sports industry events and conferences.</BenefitDescription>
        </BenefitCard>
      </BenefitsGrid>

      <StatsContainer>
        <StatItem>
          <StatValue>25%</StatValue>
          <StatLabel>Average Commission Rate</StatLabel>
        </StatItem>
        <StatItem>
          <StatValue>$1,250</StatValue>
          <StatLabel>Average Monthly Earnings</StatLabel>
        </StatItem>
        <StatItem>
          <StatValue>90 Days</StatValue>
          <StatLabel>Cookie Duration</StatLabel>
        </StatItem>
        <StatItem>
          <StatValue>24h</StatValue>
          <StatLabel>Payout Processing</StatLabel>
        </StatItem>
      </StatsContainer>

      <CommissionStructure>
        <SectionTitle>Commission Structure</SectionTitle>
        <Table>
          <thead>
            <tr>
              <th>Monthly Referral Revenue</th>
              <th>Commission Rate</th>
              <th>Bonus Tier</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>$0 - $500</td>
              <td>20%</td>
              <td>Starter</td>
            </tr>
            <tr>
              <td>$501 - $2,000</td>
              <td>25%</td>
              <td>Pro</td>
            </tr>
            <tr>
              <td>$2,001 - $5,000</td>
              <td>28%</td>
              <td>Elite</td>
            </tr>
            <tr>
              <td>$5,000+</td>
              <td>30%</td>
              <td>Champion</td>
            </tr>
          </tbody>
        </Table>
      </CommissionStructure>

      <FormContainer>
        <SectionTitle>Join Our Affiliate Program</SectionTitle>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
            <FormGroup style={{ flex: '1 1 300px' }}>
              <Label>Full Name*</Label>
              <Input 
                type="text" 
                name="name" 
                value={formData.name}
                onChange={handleChange}
                required 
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
              />
            </FormGroup>
          </div>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
            <FormGroup style={{ flex: '1 1 300px' }}>
              <Label>Organization</Label>
              <Input 
                type="text" 
                name="organization" 
                value={formData.organization}
                onChange={handleChange}
              />
            </FormGroup>
            
            <FormGroup style={{ flex: '1 1 300px' }}>
              <Label>Website/Social Media</Label>
              <Input 
                type="url" 
                name="website" 
                value={formData.website}
                onChange={handleChange}
                placeholder="https://"
              />
            </FormGroup>
          </div>
          
          <FormGroup>
            <Label>Describe Your Audience</Label>
            <Input 
              type="text" 
              name="audience" 
              value={formData.audience}
              onChange={handleChange}
              placeholder="e.g., Youth soccer coaches, College athletic directors..."
              required
            />
          </FormGroup>
          
          <FormGroup>
            <Label>Why are you interested in our affiliate program?*</Label>
            <TextArea 
              name="message" 
              value={formData.message}
              onChange={handleChange}
              required
            />
          </FormGroup>
          
          <SubmitButton type="submit">Apply Now</SubmitButton>
        </form>
      </FormContainer>
    </AffiliateContainer>
  );
};

export default AffiliateProgram;