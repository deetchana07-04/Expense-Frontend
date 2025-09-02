import { useEffect, useState } from "react";
import History from "./History";
import ExpenseForm from "./ExpenseForm";
import { toast } from "react-toastify";
import BalanceContainer from "./BalanceContainer";
const INITIAL_EXPENSE = [
    {
        id: 1,
        title: "Salary",
        amount: 1000,
    }, {
        id: 2,
        title: "Rent",
        amount: -200,
    }
]
const Container = () => {
    const [transactions, setTransactions] = useState(INITIAL_EXPENSE)
    const [editItem ,setEditItem] = useState(null)
    console.log(editItem)
    const addExpense = async (title, amount) => {
          await fetch("https://expense-backend-gzv0.onrender.com/addExpense",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify({ title, amount })
        })                                                  
        getAllExpense();
    };
    useEffect(()=>{
        getAllExpense();
    },[])
    const getAllExpense = async()=>{
        const response = await fetch("https://expense-backend-gzv0.onrender.com/getExpense");
        const data = await response.json();
        setTransactions(data);
    }
    const deletetransaction=async(id)=>{
        await fetch("https://expense-backend-gzv0.onrender.com/deleteExpense",{
            method:"DELETE",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({id})
        })
        getAllExpense();
    }
   const deleteExpense = (id) => {
    let res = transactions.filter((txn) => {
        return txn.id !== id;
    }
);
setTransactions(res);
};
const updateExpense = (id,title,amount) => {
    const res = transactions.map((txn) =>{
        if(txn.id === id){
            return {id:id,title:title,amount:amount}
        }
        return txn
    })
    setTransactions(res)
}
 
 const editExpense = (item) => {
    setEditItem(item);
 }
    return (
        <div className="container">
            <h2>Expense Tracker</h2>
            <BalanceContainer transactions={transactions}/>
            <History 
            transactions={transactions} 
            deleteExpense={deleteExpense} 
            editExpense={editExpense} 
            />
            <ExpenseForm
             addExpense={addExpense}
             editItem={editItem}
             setEditItem ={setEditItem} 
             updateExpense={updateExpense}
             />
        </div>

    )
}
export default Container;