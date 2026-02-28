// =======================
// FETCH TODOS (API)
// =======================

export const fetchTodos = () => {
  return async (dispatch) => {
    dispatch({ type: "FETCH_TODOS_REQUEST" });

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos"
      );

      const data = await response.json();

      dispatch({
        type: "FETCH_TODOS_SUCCESS",
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: "FETCH_TODOS_FAILURE",
        payload: error.message,
      });
    }
  };
};

// =======================
// ADD TODO
// =======================

export const addTodo = (text) => {
  return {
    type: "ADD_TODO",
    payload: {
      id: Date.now(),
      text,
      completed: false,
    },
  };
};

// =======================
// TOGGLE TODO
// =======================

export const toggleTodo = (id) => {
  return {
    type: "TOGGLE_TODO",
    payload: id,
  };
};

// =======================
// REMOVE TODO
// =======================

export const removeTodo = (id) => {
  return {
    type: "REMOVE_TODO",
    payload: id,
  };
};