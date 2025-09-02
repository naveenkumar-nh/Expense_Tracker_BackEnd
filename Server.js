const express=require("express")
const app=express()
const mongoose=require("mongoose")
const PORT=3333;
app.use(express.json())
mongoose.connect("mongodb+srv://naveenkumarm2006:naveen2006@cluster0.nveaszg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
  console.log("connecting to mong0db")
})
.catch((error)=>{
  console.log( error)
})
const expenseSchema=new mongoose.Schema({
  title:{
    type:String,
    required:true
  },
  amount:{
    type:String,
    required:true
  },
})
const cors=require("cors")
app.use(cors())
const Expense=mongoose.model("Expense",expenseSchema);

app.get("/get", async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.json({ message: "Expenses fetched successfully", expenses });
  } catch (error) {
    res.json({ message: "Error fetching expenses", error: error.message });
  }
});

app.post("/post",async(req,res)=>{
  try {
    const {title,amount}=req.body;
    const NewExpense= new Expense({
      title,amount
    })
    await NewExpense.save();
    res.json({message:"Expense created successfully",expense:NewExpense});
  } catch (error) {
    res.send({message:"error creating messag",error:error.message})
  }
})
app.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedExpense = await Expense.findByIdAndDelete(id);

    if (!deletedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense deleted successfully", expense: deletedExpense });
  } catch (error) {
    res.status(500).json({ message: "Error deleting expense", error: error.message });
  }
});

app.listen(PORT,()=>{
  console.log(`im listening on the port ${PORT}`)
})