import { FieldValues, useForm } from "react-hook-form";
import { z } from "zod";
import faker from 'faker'
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const schema = z.object({
  id: z.string().default(faker.datatype.uuid()),
  description: z
    .string({ invalid_type_error: "description is required" })
    .min(3, { message: "Description should be atleast 3 characters" }),
  amount: z.number().min(2, { message: "Amount is required" }),
  category: z.string({ invalid_type_error: "Category is required" })
  .min(1, { message: "Category is required"}),
});

type FormData = z.infer<typeof schema>;


const ExpanseForm = () => {
  const categories = ["Groceries", "Utilities", "Entertainment"];
  const [expenseData, setExpenseData]  = useState<FormData[]>([])
  const [selectedCategory, setSelectedCategory] = useState("all");
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });
  console.log(errors);
  const onSubmit = (data: FormData) => {
    const newData = {...data, id: faker.datatype.uuid().substring(0, 8)}
    setExpenseData((prev) => [...prev, newData])
    console.log(expenseData);
    reset();
  };

    const filteredExpense = selectedCategory === 'all' ? expenseData : expenseData.filter((item) => item.category === selectedCategory)


  const handleDelete = (id: string) => {
    setExpenseData((prev) => prev.filter((item) => item.id !== id))
  }
  const handleSelect = (event) => {
    console.log(event)
    setSelectedCategory(event)
  }
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label htmlFor="desc" className="form-label">
            Description
          </label>
          <input
            {...register("description")}
            id="desc"
            type="text"
            className="form-control"
          />
          {errors.description && (
            <p className="text-danger">{errors.description.message}</p>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="amount" className="form-label">
            Amount
          </label>
          <input
            {...register("amount", {valueAsNumber: true})}
            id="amount"
            type="text"
            className="form-control"
          />
          {errors.amount && <p className="text-danger">{errors.amount.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="category" className="form-label">
            Category
          </label>
          <select
            {...register("category")}
            id="category"
            className="form-select"
            aria-label="Default select example"
          >
            <option value=""></option>
            <option value="Groceries">Groceries</option>
            <option value="Utilities">Utilities</option>
            <option value="Entertainment">Entertainment</option>
          </select>
          {errors.category && (<p className="text-danger">{errors.category.message}</p>)}
        </div>
        <button className="btn btn-primary">Submit</button>
      </form>
       <select className="form-select" onChange={(event) => handleSelect(event.target.value)}>
      <option value="all">All categories</option>
      {categories.map(category => <option key={category} value={category}>{category}</option>)}
    </select>
      <table className="table table-bordered">
  <thead>
    <tr>

      <th scope="col">Description</th>
      <th scope="col">Amount</th>
      <th scope="col">Category</th>
      <th scope="col"></th>
    </tr>
  </thead>
  <tbody>
    
    
    {filteredExpense.map((item) =>
    <tr key={item.id}>
      <th>{item.description}</th>
      <td>{item.amount}</td>
      <td>{item.category}</td>
      <td><button className="btn btn-outline-danger" onClick={() => handleDelete(item.id)}>Delete</button></td>
    </tr>
    )}
  </tbody>
  <tfoot>
    <tr>
      <td>Total</td>
    <td>${filteredExpense.reduce((acc,expense) => expense.amount + acc, 0).toFixed(2)}</td>
    <td></td>
    <td></td>
    </tr>
  </tfoot>
</table>
    </>
  );
};

export default ExpanseForm;
