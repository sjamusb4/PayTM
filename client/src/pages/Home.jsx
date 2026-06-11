import { Link } from "react-router";

const Home = () => {
  return (
    <>
      <div className="flex justify-center items-center h-screen bg-gray-600">
        <h1 className="font-bold text-5xl underline">Hello World</h1>
      </div>

      <Link to="/">Home</Link>
    </>
  );
};

export default Home;
