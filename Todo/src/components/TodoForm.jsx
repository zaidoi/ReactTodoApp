import React from "react";

function TodoForm() {
  return (
    <form  >
        <div className="flex gap-8 justify-center">
      <input type="text" className="bg-white rounded-sm p-2 outline-none w-2xl"  />
      <button type="submit" className="bg-black text-white px-2 py-2 rounded-lg">
        Add Todo
      </button>
    </div>
    </form>
  );
}

export default TodoForm;
