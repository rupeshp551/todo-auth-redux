import Todo from "../models/todoSchema.js";

// export const createTodo = async(req, res) => {
//     try {
//         const { title } = req.body;

//         const todo = await Todo.create({
//             title, 
//             userId: req.userId
//         });

//         return res.status(201).json({
//             success: true,
//             message: "Todo created successfully",
//             data: todo
//         })

//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message
//         })
//     }
// };

export const createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    const duplicate = await Todo.aggregate([
      {
        $match: {
          userId: req.userId,
          title: { $regex: `^${title}$`, $options: "i" } // case-insensitive exact match
        }
      }
    ]);

    if (duplicate.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Todo with same name already exists (case-insensitive)",
      });
    }

    // Create Todo
    const data = await Todo.create({
      title, 
      userId: req.userId
    });

    return res.status(200).json({
      success: true,
      message: "Todo created successfully",
      data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllTodos = async(req, res) => {
    try {
        const todos = await Todo.find({ userId: req.userId });

        
        return res.status(200).json({
            success: true,
            message: "Todos fetched successfully",
            data: todos
        })
        

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

export const updateTodo = async(req, res) => {
    try {
        const { title } = req.body;

        const { id } = req.params;

        const todo = await Todo.findOne({ userId: req.userId, _id: id });

        todo.title = title;
        await todo.save();

        return res.status(200).json({
            success: true,
            message: "Todo updated successfully",
            data: todo
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

export const deleteTodo = async(req, res) => {
    try {
        const { id } = req.params;

        const todo = await Todo.findOneAndDelete({ userId: req.userId, _id: id });

        if(!todo) {
            return res.status(400).json({
                success: false,
                message: "Todo not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Todo deleted successfully",
            data: todo
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

export const paginateTodos = async(req, res) => {
    try {
        const page = req.query.page || 1;
        const limit = req.query.limit || 2;

        const skip = (page - 1) * limit;

        const todos = await Todo.find({ userId: req.userId })
        .skip(skip).limit(limit)

        return res.status(200).json({
            success: true,
            message: "Todos fetched successfully",
            data: todos
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getTodoById = async (req, res) => {
  try {
    const todoId = req.params.id;
    const data = await Todo.findOne({ _id: todoId });
    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Todo fetched successfully",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
