import React, { useState } from 'react';
import styled from 'styled-components';

const PrivacyPolicyContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #2d3748;
  line-height: 1.6;
`;

const Header = styled.header`
  text-align: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #0d3b66 0%, #1a659e 100%);
  border-radius: 12px;
  color: white;
  margin-bottom: 3rem;
  box-shadow: 0 10px 25px rgba(13, 59, 102, 0.3);
`;

const Title = styled.h1`
  font-size: 2.8rem;
  margin-bottom: 1rem;
  font-weight: 700;
  letter-spacing: -0.5px;
`;

const LastUpdated = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;
  margin-top: 1.5rem;
  background: rgba(255, 255, 255, 0.15);
  display: inline-block;
  padding: 0.5rem 1.5rem;
  border-radius: 30px;
`;

const ContentContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin-top: 2rem;
`;

const TableOfContents = styled.div`
  flex: 1;
  min-width: 280px;
  background: #f8f9fa;
  border-radius: 12px;
  padding: 1.5rem;
  align-self: flex-start;
  position: sticky;
  top: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
`;

const TocTitle = styled.h3`
  color: #0d3b66;
  border-bottom: 2px solid #1a659e;
  padding-bottom: 0.5rem;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
`;

const TocList = styled.ul`
  list-style: none;
  padding: 0;
`;

const TocItem = styled.li`
  margin-bottom: 0.8rem;
  position: relative;
  padding-left: 1.2rem;
  
  &:before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.7rem;
    width: 6px;
    height: 6px;
    background: #1a659e;
    border-radius: 50%;
  }
`;

const TocLink = styled.a`
  color: #2d3748;
  text-decoration: none;
  font-weight: 500;
  display: block;
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
  transition: all 0.2s;
  border-left: 3px solid transparent;
  
  &:hover {
    background: #edf2f7;
    color: #0d3b66;
    border-left: 3px solid #1a659e;
  }
`;

const PolicyContent = styled.div`
  flex: 3;
  min-width: 300px;
  background: #ffffff;
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
`;

const Section = styled.section`
  margin-bottom: 3rem;
  scroll-margin-top: 20px;
`;

const SectionTitle = styled.h2`
  color: #0d3b66;
  margin-bottom: 1.5rem;
  padding-bottom: 0.8rem;
  border-bottom: 2px solid #f9a826;
  font-size: 1.8rem;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 60px;
    height: 2px;
    background: #1a659e;
  }
`;

const Subsection = styled.div`
  margin-bottom: 2rem;
`;

const Subtitle = styled.h3`
  color: #1a659e;
  margin-bottom: 0.8rem;
  font-size: 1.4rem;
  display: flex;
  align-items: center;
  
  &:before {
    content: '•';
    margin-right: 10px;
    color: #f9a826;
    font-size: 1.8rem;
  }
`;

const Paragraph = styled.p`
  margin-bottom: 1.2rem;
  color: #4a5568;
`;

const List = styled.ul`
  margin-left: 1.8rem;
  margin-bottom: 1.8rem;
`;

const ListItem = styled.li`
  margin-bottom: 0.8rem;
  position: relative;
  padding-left: 1.5rem;
  
  &:before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.6em;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #1a659e;
  }
`;

const Strong = styled.strong`
  color: #0d3b66;
  font-weight: 600;
`;

const HighlightBox = styled.div`
  background: #f1f7fd;
  border-left: 4px solid #1a659e;
  padding: 1.5rem;
  border-radius: 0 8px 8px 0;
  margin: 2rem 0;
  position: relative;
  overflow: hidden;
  
  &:before {
    content: '⚠️';
    position: absolute;
    top: 10px;
    right: 15px;
    font-size: 1.5rem;
    opacity: 0.1;
  }
`;

const ContactInfo = styled.div`
  background: #fffaf0;
  border-left: 4px solid #f9a826;
  padding: 1.8rem;
  border-radius: 0 8px 8px 0;
  margin: 2.5rem 0;
`;

const ContactLink = styled.a`
  color: #1a659e;
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px dashed #a0aec0;
  
  &:hover {
    text-decoration: none;
    border-bottom: 1px solid #1a659e;
  }
`;

const ConsentContainer = styled.div`
  background: #f8f9fa;
  border-radius: 12px;
  padding: 2.5rem;
  margin-top: 4rem;
  text-align: center;
  border: 1px solid #e2e8f0;
`;

const ConsentText = styled.p`
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  color: #4a5568;
`;

const ConsentButton = styled.button`
  background: #0d3b66;
  color: white;
  border: none;
  padding: 0.9rem 2.2rem;
  font-size: 1.1rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  box-shadow: 0 4px 6px rgba(13, 59, 102, 0.2);
  
  &:hover {
    background: #1a659e;
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(13, 59, 102, 0.25);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const SportBadge = styled.div`
  display: inline-block;
  background: #f9a826;
  color: #7c2d12;
  padding: 0.3rem 1rem;
  border-radius: 30px;
  font-weight: 600;
  font-size: 0.85rem;
  margin: 0.5rem 0.3rem;
`;

const PrivacyPolicy = () => {
  const [consentGiven, setConsentGiven] = useState(false);

  const handleConsent = () => {
    setConsentGiven(true);
    // In a real application, you would store this preference
    alert('Thank you for accepting our privacy policy. Your preference has been saved.');
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <PrivacyPolicyContainer>
      <Header>
        <Title>Privacy Policy</Title>
        <p>Your privacy is important to us. This policy explains how we collect, use, and protect your information in our sports management platform.</p>
        <LastUpdated>Last Updated: October 15, 2023</LastUpdated>
      </Header>

      <ContentContainer>
        <TableOfContents>
          <TocTitle>Table of Contents</TocTitle>
          <TocList>
            <TocItem><TocLink href="#introduction" onClick={(e) => {e.preventDefault(); scrollToSection('introduction')}}>1. Introduction</TocLink></TocItem>
            <TocItem><TocLink href="#information-collected" onClick={(e) => {e.preventDefault(); scrollToSection('information-collected')}}>2. Information We Collect</TocLink></TocItem>
            <TocItem><TocLink href="#how-we-use" onClick={(e) => {e.preventDefault(); scrollToSection('how-we-use')}}>3. How We Use Information</TocLink></TocItem>
            <TocItem><TocLink href="#data-sharing" onClick={(e) => {e.preventDefault(); scrollToSection('data-sharing')}}>4. Data Sharing & Disclosure</TocLink></TocItem>
            <TocItem><TocLink href="#data-security" onClick={(e) => {e.preventDefault(); scrollToSection('data-security')}}>5. Data Security</TocLink></TocItem>
            <TocItem><TocLink href="#your-rights" onClick={(e) => {e.preventDefault(); scrollToSection('your-rights')}}>6. Your Rights</TocLink></TocItem>
            <TocItem><TocLink href="#children" onClick={(e) => {e.preventDefault(); scrollToSection('children')}}>7. Children's Privacy</TocLink></TocItem>
            <TocItem><TocLink href="#changes" onClick={(e) => {e.preventDefault(); scrollToSection('changes')}}>8. Policy Changes</TocLink></TocItem>
            <TocItem><TocLink href="#contact" onClick={(e) => {e.preventDefault(); scrollToSection('contact')}}>9. Contact Us</TocLink></TocItem>
          </TocList>
        </TableOfContents>

        <PolicyContent>
          <Section id="introduction">
            <SectionTitle>1. Introduction</SectionTitle>
            <Paragraph>
              <Strong>SportPro Management Systems</Strong> ("we", "us", or "our") operates the SportPro platform designed for sports organizations, teams, coaches, and athletes. This Privacy Policy outlines how we collect, use, disclose, and safeguard your information when you use our sports management services.
            </Paragraph>
            <Paragraph>
              Our platform is used to manage: <SportBadge>Team Rosters</SportBadge> <SportBadge>Game Schedules</SportBadge> <SportBadge>Player Statistics</SportBadge> <SportBadge>Medical Records</SportBadge> <SportBadge>Registration</SportBadge> <SportBadge>Payment Processing</SportBadge>
            </Paragraph>
            <Paragraph>
              By accessing or using our services, you agree to the terms of this Privacy Policy. If you do not agree with the terms, please do not access or use our services.
            </Paragraph>
          </Section>

          <Section id="information-collected">
            <SectionTitle>2. Information We Collect</SectionTitle>
            
            <Subsection>
              <Subtitle>Personal Information</Subtitle>
              <Paragraph>
                We collect information that identifies you personally, including:
              </Paragraph>
              <List>
                <ListItem><Strong>Contact details:</Strong> Name, email, phone number, address</ListItem>
                <ListItem><Strong>Account credentials:</Strong> Username, password</ListItem>
                <ListItem><Strong>Payment information:</Strong> For premium services (processed securely)</ListItem>
                <ListItem><Strong>Player/participant information:</Strong> Age, position, skill level, performance data</ListItem>
                <ListItem><Strong>Medical data:</Strong> Injury history, health conditions, emergency contacts</ListItem>
                <ListItem><Strong>Organization details:</Strong> Team names, league affiliations, venue information</ListItem>
              </List>
            </Subsection>
            
            <Subsection>
              <Subtitle>Automatically Collected Data</Subtitle>
              <Paragraph>
                When you use our platform, we automatically collect:
              </Paragraph>
              <List>
                <ListItem><Strong>Device information:</Strong> IP address, browser type, device ID</ListItem>
                <ListItem><Strong>Usage patterns:</Strong> Pages visited, features used, time spent</ListItem>
                <ListItem><Strong>Performance metrics:</Strong> Response times, errors, system performance</ListItem>
                <ListItem><Strong>Location data:</Strong> For venue-based services and game scheduling</ListItem>
                <ListItem><Strong>Biometric data:</Strong> From connected wearable devices (with consent)</ListItem>
              </List>
            </Subsection>
            
            <Subsection>
              <Subtitle>Sensitive Sports Data</Subtitle>
              <Paragraph>
                With explicit consent, we may collect sensitive information necessary for sports management:
              </Paragraph>
              <List>
                <ListItem>Medical conditions and injury rehabilitation progress</ListItem>
                <ListItem>Drug testing results and doping control information</ListItem>
                <ListItem>Performance biometrics (heart rate, GPS tracking, etc.)</ListItem>
                <ListItem>Video footage and game analysis</ListItem>
                <ListItem>Disciplinary records and incident reports</ListItem>
              </List>
            </Subsection>
          </Section>

          <Section id="how-we-use">
            <SectionTitle>3. How We Use Information</SectionTitle>
            <Paragraph>
              We use the information we collect for the following purposes:
            </Paragraph>
            <List>
              <ListItem><Strong>Team Management:</Strong> Create rosters, assign positions, manage player development</ListItem>
              <ListItem><Strong>Game Operations:</Strong> Schedule matches, assign officials, coordinate venues</ListItem>
              <ListItem><Strong>Performance Analysis:</Strong> Generate statistics, create player reports, track progress</ListItem>
              <ListItem><Strong>Communication:</Strong> Send team alerts, game reminders, and league updates</ListItem>
              <ListItem><Strong>Health & Safety:</Strong> Manage medical information, track injuries, coordinate care</ListItem>
              <ListItem><Strong>Payment Processing:</Strong> Handle registration fees, membership dues, and equipment orders</ListItem>
              <ListItem><Strong>Platform Improvement:</Strong> Enhance features, optimize performance, and develop new tools</ListItem>
              <ListItem><Strong>Compliance:</Strong> Meet regulatory obligations and sports governing body requirements</ListItem>
            </List>
          </Section>

          <Section id="data-sharing">
            <SectionTitle>4. Data Sharing & Disclosure</SectionTitle>
            <Paragraph>
              We may share your information in these specific circumstances:
            </Paragraph>
            <List>
              <ListItem><Strong>Within Your Organization:</Strong> Coaches, team managers, medical staff</ListItem>
              <ListItem><Strong>With League Officials:</Strong> For competition registration and compliance</ListItem>
              <ListItem><Strong>Medical Professionals:</Strong> In case of emergencies or injury management</ListItem>
              <ListItem><Strong>Service Providers:</Strong> Payment processors, cloud hosting, and analytics services</ListItem>
              <ListItem><Strong>Sports Governing Bodies:</Strong> For doping control, eligibility verification, and disciplinary matters</ListItem>
              <ListItem><Strong>Legal Requirements:</Strong> When required by law or to protect rights and safety</ListItem>
              <ListItem><Strong>Business Transfers:</Strong> In connection with mergers, acquisitions, or asset sales</ListItem>
            </List>
            
            <HighlightBox>
              <Paragraph>
                <Strong>Important:</Strong> We do not sell personal information to third parties for marketing purposes. 
                Anonymized performance data may be used for statistical analysis and research to advance sports science.
              </Paragraph>
            </HighlightBox>
          </Section>

          <Section id="data-security">
            <SectionTitle>5. Data Security</SectionTitle>
            <Paragraph>
              We implement robust security measures to protect sensitive sports data:
            </Paragraph>
            <List>
              <ListItem>End-to-end encryption for all data transfers</ListItem>
              <ListItem>Military-grade AES-256 encryption for data at rest</ListItem>
              <ListItem>Regular security audits and penetration testing</ListItem>
              <ListItem>Role-based access controls with multi-factor authentication</ListItem>
              <ListItem>Secure development lifecycle practices</ListItem>
              <ListItem>Comprehensive employee training on data protection</ListItem>
              <ListItem>24/7 monitoring for suspicious activities</ListItem>
            </List>
            <Paragraph>
              Despite these measures, no electronic transmission or storage is 100% secure. 
              We recommend users use strong passwords and never share login credentials.
            </Paragraph>
          </Section>

          <Section id="your-rights">
            <SectionTitle>6. Your Rights</SectionTitle>
            <Paragraph>
              Depending on your location, you may have these rights regarding your data:
            </Paragraph>
            <List>
              <ListItem><Strong>Access:</Strong> Request a copy of your personal data</ListItem>
              <ListItem><Strong>Correction:</Strong> Update inaccurate or incomplete information</ListItem>
              <ListItem><Strong>Deletion:</Strong> Request erasure of personal data</ListItem>
              <ListItem><Strong>Restriction:</Strong> Limit processing of your data</ListItem>
              <ListItem><Strong>Portability:</Strong> Receive your data in a machine-readable format</ListItem>
              <ListItem><Strong>Objection:</Strong> Opt-out of certain processing activities</ListItem>
              <ListItem><Strong>Consent Withdrawal:</Strong> Revoke previously given consent</ListItem>
            </List>
            <Paragraph>
              To exercise these rights, please contact our Data Protection Officer using the information below.
            </Paragraph>
          </Section>

          <Section id="children">
            <SectionTitle>7. Children's Privacy</SectionTitle>
            <Paragraph>
              Our platform is used by youth sports organizations, and we take children's privacy seriously:
            </Paragraph>
            <List>
              <ListItem>We comply with COPPA (Children's Online Privacy Protection Act)</ListItem>
              <ListItem>We adhere to GDPR requirements for minors under 16</ListItem>
              <ListItem>Parental consent is required for participants under 16</ListItem>
              <ListItem>Parents may review, modify, or delete their child's information</ListItem>
              <ListItem>Special restrictions apply to data collection for children under 13</ListItem>
            </List>
            <Paragraph>
              Coaches and organizations are responsible for obtaining proper parental consent before entering children's data.
            </Paragraph>
          </Section>

          <Section id="changes">
            <SectionTitle>8. Policy Changes</SectionTitle>
            <Paragraph>
              We may update this policy to reflect changes in our practices or legal requirements:
            </Paragraph>
            <List>
              <ListItem>Significant changes will be communicated via email 30 days in advance</ListItem>
              <ListItem>In-app notifications will alert users to policy updates</ListItem>
              <ListItem>The "Last Updated" date at the top will reflect the latest version</ListItem>
              <ListItem>Continued use after changes constitutes acceptance of the new policy</ListItem>
            </List>
          </Section>

          <Section id="contact">
            <SectionTitle>9. Contact Us</SectionTitle>
            <Paragraph>
              For privacy concerns, data requests, or questions about this policy:
            </Paragraph>
            
            <ContactInfo>
              <Paragraph><Strong>SportPro Management Systems</Strong></Paragraph>
              <Paragraph>Data Protection Officer: Michael Johnson</Paragraph>
              <Paragraph>Email: <ContactLink href="mailto:privacy@sportpro.com">privacy@sportpro.com</ContactLink></Paragraph>
              <Paragraph>Phone: +1 (800) 555-SPORT (77678)</Paragraph>
              <Paragraph>
                Mailing Address:<br />
                123 Sports Innovation Drive<br />
                Denver, CO 80202<br />
                United States
              </Paragraph>
              <Paragraph>Response Time: Within 72 hours for all privacy-related inquiries</Paragraph>
            </ContactInfo>
          </Section>
        </PolicyContent>
      </ContentContainer>

      <ConsentContainer>
        <ConsentText>
          By using SportPro Management Systems, you acknowledge that you have read and understood this Privacy Policy and agree to the collection, use, and disclosure of your information as described herein.
        </ConsentText>
        {!consentGiven ? (
          <ConsentButton onClick={handleConsent}>
            I Accept the Privacy Policy
          </ConsentButton>
        ) : (
          <p style={{color: '#38a169', fontWeight: '600'}}>✓ You've accepted our Privacy Policy</p>
        )}
      </ConsentContainer>
    </PrivacyPolicyContainer>
  );
};

export default PrivacyPolicy;