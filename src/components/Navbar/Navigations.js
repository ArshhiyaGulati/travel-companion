import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <Nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About Us</NavLink>
      <NavLink to="/packages">Package</NavLink>
      {/* Explore link is in Navbar.jsx already */}
    </Nav>
  );
}

export default Navigation;

const Nav = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;

  @media (max-width: 600px) {
    display: none;
  }
`;

// ⭐ UPDATED: Green button style like Explore button
const NavLink = styled(Link)`
  background: linear-gradient(135deg, #00B98E 0%, #00a651 100%);
  padding: 10px 24px;
  border-radius: 8px;
  color: white;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 185, 142, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 185, 142, 0.4);
    background: linear-gradient(135deg, #00a651 0%, #00B98E 100%);
  }

  &:active {
    transform: translateY(0);
  }
`;


// ========================================
// OPTION 2: If you want transparent buttons with green text
// ========================================

const NavLinkTransparent = styled(Link)`
  background: transparent;
  padding: 10px 24px;
  border: 2px solid #00B98E;
  border-radius: 8px;
  color: #00B98E;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    background: #00B98E;
    color: white;
    transform: translateY(-2px);
  }
`;


// ========================================
// OPTION 3: If you want solid green always (like Explore)
// ========================================

const NavLinkSolid = styled(Link)`
  background: #00B98E;
  padding: 10px 24px;
  border-radius: 8px;
  color: white;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    background: #00a651;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 185, 142, 0.4);
  }
`;


// ========================================
// OPTION 4: Active link highlighting
// ========================================

function NavigationWithActive() {
  const location = window.location.pathname;
  
  return (
    <Nav>
      <NavLinkActive to="/" $isActive={location === '/'}>
        Home
      </NavLinkActive>
      <NavLinkActive to="/about" $isActive={location === '/about'}>
        About Us
      </NavLinkActive>
      <NavLinkActive to="/packages" $isActive={location === '/packages'}>
        Package
      </NavLinkActive>
    </Nav>
  );
}

const NavLinkActive = styled(Link)`
  background: ${props => props.$isActive ? '#00B98E' : 'transparent'};
  padding: 10px 24px;
  border: 2px solid #00B98E;
  border-radius: 8px;
  color: ${props => props.$isActive ? 'white' : '#00B98E'};
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    background: #00B98E;
    color: white;
    transform: translateY(-2px);
  }
`;