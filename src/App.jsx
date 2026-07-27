import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ATM from './ATM.jsx'

function App() {
  
const accounts = [
  {
    name: "muks",
    accountNumber: "9999",
    pinNo: "111",
   
  },
  {
    name: "shelds",
    accountNumber: "8888",
    pinNo: "222",
    
  },
  {
    name: "pads",
    accountNumber: "7777",
    pinNo: "333",
    
  },
  {
    name: "gids",
    accountNumber: "6666",
    pinNo: "444",
    
  },
];

  return (
            <div>
              <div className="absolute top-0 left-0">
                        <table className="border border-white border-collapse">
                          <thead>
                            <tr>
                              <th>No.</th>
                              <th>Name</th>
                              <th>Account</th>
                              <th>PIN</th>
                            </tr>
                          </thead>

                          <tbody>
                            {accounts.map((account, index) => (
                              <tr key={account.accountNumber}>
                                <td>{index + 1}</td>
                                <td>{account.name}</td>
                                <td>{account.accountNumber}</td>
                                <td>{account.pinNo}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>

              </div>
              <ATM/>
            </div>
  )
}

export default App