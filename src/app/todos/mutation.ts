
//app/todos/mutation.ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

interface Todo{
    id: number;
    text: string;
}

async function createTodo(text: string): Promise<Todo> {
  const res = await fetch("/api/todos", {
    method: "POST",
    body: JSON.stringify({ text }),
  });
  return res.json();
}   
// 할 일 생성 뮤테이션 훅 (성공 시 캐시 무효화 + 인수로 받은 선택 콜백)
export function useCreateTodoMutation(onSuccessExtra?: () => void) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      // 변경 성공 → todos 캐시 무효화(자동 리페치)
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      // 선택적 후처리 콜백 실행(입력 초기화 등)
      onSuccessExtra?.();
    },
  });
}
// 할 일 삭제 뮤테이션 훅 (성공 시 캐시 무효화 + 선택 콜백)
 
// 할 일 수정 뮤테이션 훅 (성공 시 캐시 무효화 + 선택 콜백)

async function updateTodo({ id, text }: { id: number; text: string }) {
    //fetch 작성
  }
  
  // DELETE: 할 일을 삭제
  async function deleteTodo(id: number) {
     
  }
  