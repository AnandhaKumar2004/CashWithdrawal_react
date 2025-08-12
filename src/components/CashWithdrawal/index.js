import {Component} from 'react'
import DenominationItem from '../DenominationItem'
import './index.css'

class CashWithdrawal extends Component {
  state = {
    count: 2000,
  }

  update = value => {
    this.setState(prevState => ({count: prevState.count - value}))
  }

  render() {
    const {denominationsList} = this.props
    const {count} = this.state

    return (
      <div className="bg-container">
        <div className="container">
          <div className="header">
            <p className="logo">AK</p>
            <p>Anandha Kumar</p>
          </div>
          <div className="Balance">
            <p>Your Balance</p>
            <div className="amount">
              <p>{count}</p>
              <p>in Rupees</p>
            </div>
          </div>
          <div className="Withdraw">
            <p>Withdraw</p>
            <p>CHOOSE SUM (IN RUPEES)</p>
          </div>
          <ul className="denominations-list">
            {denominationsList.map(each => (
              <DenominationItem
                key={each.id}
                details={each}
                update={this.update}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default CashWithdrawal
