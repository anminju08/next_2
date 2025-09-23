//app/api/todos/route.ts
import { NextRequest, NextResponse } from "next/server";

// 할 일(Todo) 데이터의 타입 정의
interface Todo {
  id: number;
  text: string;
}

// 할 일 목록 데이터 정의 (객체 배열로 변경)
let TODOS: Todo[] = [
  { id: 1, text: "영화보기" },
  { id: 2, text: "운동하기" },
];
let nextId = 3; // 다음 ID를 관리하기 위한 변수

// GET /api/todos 요청 처리부
export async function GET() {
  // 할 일 목록을 JSON으로 반환함
  return NextResponse.json(TODOS);
}

// POST /api/todos 요청 처리부
export async function POST(request: NextRequest) {
  // 요청 본문에서 'text' 데이터를 파싱함
  const { text } = await request.json();
  await new Promise((resolve) => setTimeout(resolve, 1000)); // 1초 지연

  // 새로운 할 일 객체 생성
  const newTodo: Todo = {
    id: nextId++,
    text,
  };
  
  // 할 일 목록에 새 항목 추가함
  TODOS.push(newTodo);
  // 갱신된 할 일 목록을 JSON으로 반환함
  return NextResponse.json(TODOS);
}
//수정, 삭제