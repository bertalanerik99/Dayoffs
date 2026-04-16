import styled, { css } from "styled-components";

const colors = {
  new: css`
    background-color: var(--color-blue-100);
  `,
  inprogress: css`
    background-color: var(--color-rose-100);
  `,
  done: css`
    background-color: var(--color-green-100);
  `,
  archived: css`
    background-color: var(--color-lime-100);
  `,
};
const Tag = styled.span`
  width: fit-content;
  text-transform: uppercase;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0.4rem 1.2rem;
  border-radius: 100px;

  /* Make these dynamic, based on the received prop */
  color: var(--color-grey-700);
  ${(props) => colors[props.color]}
`;
Tag.defaultProps = {
  color: "new",
};
export default Tag;
