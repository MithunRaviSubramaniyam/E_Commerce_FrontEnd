import styled from 'styled-components/macro';

export const Container = styled.div``;

export const TwoColumnGrid = styled.main`
  display: grid;
  grid-template-columns: 1fr;
  max-width: 1200px;
  margin: 50px auto auto;
  padding-left: -300px; /* Moves everything slightly left */

  @media only screen and (min-width: ${({ theme: { breakpoints } }) =>
      breakpoints.tablet}) {
    grid-template-columns: 1fr 4fr;
    margin-top: 20px;
  }
`;

export const Side = styled.div`
  display: grid;
  justify-content: center;
  margin-left: -0px;
  padding: 15px;
  box-sizing: border-box;
  margin-left: -70px;

  @media only screen and (min-width: ${({ theme: { breakpoints } }) =>
      breakpoints.tablet}) {
    align-content: baseline;
  }
`;

export const Main = styled.main`
  margin-left: 0px; /* Moves main content slightly left */
`;

export const MainHeader = styled.main`
  display: grid;
  grid-template-columns: 1fr 1fr;
  justify-content: start; /* Aligns header content to the left */
  padding: 0 15px;
  margin-left: -10px; /* Moves header slightly left */
`;