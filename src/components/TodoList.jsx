import React from "react";
import { connect } from "react-redux";
import TodoItem from "./TodoItem";
import logo from "../assets/Logo.svg";
import clipboard from "../assets/Clipboard.svg";

import {
    fetchTodos,
    addTodo,
    toggleTodo,
    removeTodo,
} from "../redux/actions/todoAction";

class TodoList extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            input: "",
        };
    }

    componentDidMount() {
        this.props.fetchTodos();
    }

    handleInputChange = (event) => {
        this.setState({ input: event.target.value });
    };

    addTodo = (e) => {
        e.preventDefault();
        if (!this.state.input.trim()) return;

        this.props.addTodo(this.state.input);
        this.setState({ input: "" });
    };

    render() {
        const { todos, loading, error } = this.props;
        const { input } = this.state;

        const total = todos.length;
        const completed = todos.filter((t) => t.completed).length;
        const unfinished = todos.filter((t) => !t.completed).length;

        return (
            <div className="min-h-screen bg-[#f6f7fb] font-sans">

                {/* HEADER */}
                <header className="bg-[#D9D9D9] py-14 flex justify-center">
                    <img src={logo} alt="Todo Logo" className="w-30" />
                </header>

                {/* MAIN CONTENT */}
                <main className="max-w-2xl mx-auto px-6 -mt-6">

                    {/* INPUT SECTION */}
                    <section aria-label="Tambah Todo">
                        <form onSubmit={this.addTodo} className="flex gap-4 mb-10">
                            <input
                                type="text"
                                value={input}
                                onChange={this.handleInputChange}
                                required
                                aria-label="Input todo baru"
                                placeholder="Tambah tugas baru"
                                className="flex-1 h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-600 focus:outline-none focus:ring-1 focus:ring-[#242d33]"
                            />
                            <button
                                type="submit"
                                className="h-12 px-6 bg-[#1E6F9F] text-white rounded-lg font-medium hover:bg-blue-700 transition"
                            >
                                Tambah
                            </button>
                        </form>
                    </section>

                    {/* TODO LIST SECTION */}
                    <section
                        className="max-w-3xl mx-auto mt-10"
                        aria-label="Daftar Todo"
                    >

                        {/* Header Tabs */}
                        <div className="flex justify-between items-center mb-4 px-2">
                            <div className="flex items-center gap-2 text-sky-500 font-medium">
                                <span>Belum Selesai</span>
                                <span className="bg-sky-100 text-sky-500 text-xs px-2 py-0.5 rounded-full">
                                    {unfinished}
                                </span>
                            </div>

                            <div className="flex items-center gap-2 text-purple-500 font-medium">
                                <span>Selesai</span>
                                <span className="bg-purple-100 text-purple-500 text-xs px-2 py-0.5 rounded-full">
                                    {completed} dari {total}
                                </span>
                            </div>
                        </div>

                        {/* Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 min-h-87.5 flex items-center justify-center">

                            {loading ? (
                                <p>Loading...</p>
                            ) : error ? (
                                <p className="text-red-500">{error}</p>
                            ) : total > 0 ? (
                                <ul className="w-full p-6 space-y-3">
                                    {todos.map((todo) => (
                                        <li key={todo.id}>
                                            <TodoItem
                                                todo={todo}
                                                toggleComplete={this.props.toggleTodo}
                                                removeTodo={this.props.removeTodo}
                                            />
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="text-center text-gray-400">
                                    <div className="flex justify-center mb-4">
                                        <img
                                            src={clipboard}
                                            alt="Ilustrasi kosong"
                                            className="w-10 h-10"
                                        />
                                    </div>

                                    <h3 className="font-semibold text-gray-500">
                                        Belum ada tugas untuk saat ini
                                    </h3>
                                    <p className="text-sm mt-1">
                                        Silakan tambah tugas baru pada form di atas.
                                    </p>
                                </div>
                            )}
                        </div>

                    </section>

                </main>
            </div>
        );
    }
}

const mapStateToProps = (state) => ({
    todos: state.todos.todos,
    loading: state.todos.loading,
    error: state.todos.error,
});

export default connect(mapStateToProps, {
    fetchTodos,
    addTodo,
    toggleTodo,
    removeTodo,
})(TodoList);