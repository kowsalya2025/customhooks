import React from "react";
import { useFetch } from "../hooks/useFetch";

export default function FetchExample1() {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/todos/1");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return <p>Todo: {data.title}</p>;
}
