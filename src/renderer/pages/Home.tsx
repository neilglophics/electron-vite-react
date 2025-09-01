import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
export default function Home() {
  return (
    <div className="text-red-500">
      Hello world
      <Button>Click me</Button>
      <Link to={"/user"}>User</Link>
    </div>
  );
}
