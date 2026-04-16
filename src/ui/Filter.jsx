import { useSearchParams } from "react-router";
import styled, { css } from "styled-components";

const StyledFilter = styled.div`
  border: 1px solid var(--color-grey-100);
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-sm);
  border-radius: var(--border-radius-sm);
  padding: 0.3rem;
  display: flex;
  gap: 0.3rem;
`;

const FilterButton = styled.button`
  background-color: var(--color-grey-0);
  border: none;
  //width: 130px;
  white-space: nowrap;
  ${(props) =>
    props.active &&
    css`
      background-color: var(--color-brand-600);
      color: var(--color-brand-50);
    `}

  border-radius: var(--border-radius-sm);
  font-weight: 600;
  font-size: 1.2rem;
  /* To give the same height as select */
  padding: 0.44rem 0.8rem;
  transition: all 0.3s;
  color: var(--color-gray-700);
  &:hover:not(:disabled) {
    background-color: var(--color-brand-600);
    color: var(--color-brand-50);
  }
`;
function Filter({ filterParam, options }) {
  const [serchParams, setSearchParams] = useSearchParams();
  const currentValue = serchParams.get(filterParam) || options.at(0).value;
  function handleClick(value) {
    serchParams.set(filterParam, value);
    setSearchParams(serchParams);
  }

  return (
    <StyledFilter>
      {options.map((option) => (
        <FilterButton
          key={option.value}
          onClick={() => handleClick(option.value)}
          active={option.value === currentValue}
          disabled={option.value === currentValue}
        >
          {option.label}
        </FilterButton>
      ))}
    </StyledFilter>
  );
}

export default Filter;
