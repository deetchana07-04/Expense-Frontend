import ExpenseItem from "./ExpenseItem";

const History = (props) => {
    const { transactions, deleteExpense, editExpense, updateExpense } = props;
    console.log(transactions);
    return (
        <div className="history">
            <h4>History</h4>
            {transactions.map((txn) => {
                return <ExpenseItem
                    key={txn._id || txn.id}   
                    item={txn}
                    deleteExpense={deleteExpense}
                    editExpense={editExpense}
                    updateExpense={updateExpense}
                />

            })}


        </div>
    );
};
export default History;

