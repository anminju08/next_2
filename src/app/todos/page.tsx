// app/todos/page.tsx
"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useCreateTodoMutation } from "./mutation";

interface Todo{
    id: number;
    text: string;
}

async function getTodos():Promise<Todo[]>{
    const res = await fetch("/api/todos");
    return res.json();
}
export default function TodosPage() {
  // 할 일 입력을 위한 상태 변수 선언
  const {mutate: createTodo} = useCreateTodoMutation();
  const [todoInput, setTodoInput] = useState("");
  const todoQuery = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });
  return (
    <div className="flex flex-col items-center p-8 bg-gray-50 min-h-screen">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          TODOS
        </h1>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="할일을 입력하세요."
            value={todoInput}
            onChange={(e)=>setTodoInput(e.target.value)}
            className="flex-grow p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <button
            onClick={()=>createTodo(todoInput)}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 disabled:bg-gray-400"
            
          >투두 생성
          </button>
        </div> 

        <div className="bg-white rounded-lg shadow-md">
                  {/* 목록 UI가 여기에 추가됨 */}
                  {todoQuery.data?.map((todo) => (
                    <li key={todo.id} className="p-4 text-gray-700">
                      {todo.text}
                    </li>
                  ))}
          
            <ul className="divide-y divide-gray-200">
	            
            </ul>
       
        </div>
      </div>
    </div>
  );
}