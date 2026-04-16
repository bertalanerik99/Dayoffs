import styled, { css } from "styled-components";

const colors = {
  high: css`
    background-color: var(--color-red-600);
  `,
  medium: css`
    background-color: var(--color-orange-100);
  `,
  low: css`
    background-color: var(--color-emerald-100);
  `,
};
const Prio = styled.span`
  width: fit-content;
  text-transform: uppercase;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0.4rem 1.2rem;
  border-radius: 100px;

  /* Make these dynamic, based on the received prop */
  color: var(--Text-color);
  ${(props) => colors[props.color]}
`;
Prio.defaultProps = {
  color: "low",
};
export default Prio;
