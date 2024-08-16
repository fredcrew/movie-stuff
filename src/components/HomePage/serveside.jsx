import React from "react";

export async function getServerSideProps() {
  console.log("first");
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await res.json();

  return {
    props: {
      todos: data.data,
    },
  };
}

export default function ServerSide({ todos }) {
  return (
    <>
      <h1>Hello world</h1>
      <div>
        {todos?.length === 0 ? (
          <h1>Loading...</h1>
        ) : (
          todos?.map((todo) => (
            <div key={todo.id}>
              <p>
                {todo.id}: {todo.title}
              </p>
            </div>
          ))
        )}
      </div>
    </>
  );
}
