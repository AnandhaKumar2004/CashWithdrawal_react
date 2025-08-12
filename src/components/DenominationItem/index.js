import './index.css'

const DenominationItem = props => {
  const {details, update} = props
  const {value} = details

  const onClickDenomination = () => {
    update(value)
  }

  return (
    <li className="denomination-item">
      <button
        type="button"
        className="denomination-btn"
        onClick={onClickDenomination}
      >
        {value}
      </button>
    </li>
  )
}

export default DenominationItem
