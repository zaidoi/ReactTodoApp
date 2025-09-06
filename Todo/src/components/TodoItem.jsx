import React from "react";

function TodoItem({todo}) {
  return (
    <div className="bg-black flex justify-between items-center mt-3 py-2 rounded-sm px-4 w-full max-w-4xl mx-auto">
      <p className="text-white py-1">Zaid</p>
      <div className="flex gap-2.5">
        <button className="text-white bg-blue-950 py-1 px-3 rounded-lg">Delete</button>
        <button className="text-white bg-blue-950 py-1 px-3 rounded-lg">Edit</button>
      </div>
    </div>
  );
}

export default TodoItem;
