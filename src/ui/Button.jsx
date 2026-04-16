import styled, { css } from "styled-components";

//ez még nem teljes, variation stb.
// const Button = styled.button`
//   background-color: #37be37;
//   width: 50%;
//   margin: auto;
//   height: 3rem;
//   border-radius: 1.2rem;
//   font-size: 1.4rem;
//   font-weight: bold;
//   &:hover {
//     background-color: green;
//     cursor: pointer;
//   }
// `;
const sizes = {
  small: css`
    font-weight: 900;
    font-size: 1rem;
    padding: 0.3rem 0.3rem;
    text-transform: uppercase;
    text-align: center;
    border-radius: 0.4rem;
  `,
  medium: css`
    font-size: 1.4rem;
    padding: 1.2rem 1.6rem;
    font-weight: 500;
    border-radius: 0.6rem;
  `,
  large: css`
    font-size: 1.6rem;
    padding: 1.2rem 2.4rem;
    font-weight: 500;
  `,
};
const variations = {
  primary: css`
    color: var(--color-brand-50);
    background-color: var(--color-brand-600);
    &:hover {
      background-color: var(--color-brand-700);
      cursor: pointer;
    }
  `,
  secondary: css`
    color: var(--color-grey-600);
    background: var(--color-grey-0);
    border: 1px solid var(--color-grey-200);
    &:hover {
      background-color: var(--color-grey-50);
      cursor: pointer;
    }
  `,
  danger: css`
    color: var(--color-red-100);
    background-color: var(--color-red-700);
    &:hover {
      background-color: var(--color-red-800);
      cursor: pointer;
    }
  `,
  success: css`
    color: var(--color-grey-200);
    background-color: var(--color-cyan-700);

    &:hover {
      background-color: var(--color-brand-500);
      cursor: pointer;
    }
  `,
  warning: css`
    color: var(--color-grey-200);
    background-color: var(--color-teal-700);
    &:hover {
      background-color: var(--color-brand-500);
      cursor: pointer;
    }
  `,
  progress: css`
    color: var(--color-grey-200);
    background-color: var(--color-blue-700);
    &:hover {
      background-color: var(--color-brand-500);
      cursor: pointer;
    }
  `,
  archived: css`
    color: var(--color-grey-200);
    background-color: var(--color-slate-700);
    &:hover {
      background-color: var(--color-brand-500);
      cursor: pointer;
    }
  `,
  login: css`
    color: var(--color-grey-200);
    background-color: #02bd02;
    font-weight: bold;
    border: none;
    &:hover {
      background-color: green;
      cursor: pointer;
    }
  `,
};
const Button = styled.button`
  margin: 0.1rem 0.1rem;
  border: none;
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-sm);
  ${(props) => sizes[props.size]}
  ${(props) => variations[props.variation]}
`;
Button.defaultProps = {
  size: "medium",
  variation: "primary",
};
export default Button;
