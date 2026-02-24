import Footer from "./components/footer/Footer";
import CreateTodo from "./components/todo/CreateTodo";
import ListTodoPage from "./components/todo/ListTodo";

export default function Home() {
  return (
    <>
      {/* <Navbar /> */}
      <div className="w-full h-screen bg-base-100">
        <div className="p-4">
          <h1 className="pl-3">
            <span className="text-3xl font-bold">Test Full Stack Developer Goodeva</span>
            <hr className="my-2 border-blueGray-300 mx-auto" style={{ opacity: 0.6 }} />
          </h1>
          {/* <CreateTodo/> */}
          <CreateTodo/>
          {/* <ListTodo/> */}
          <ListTodoPage/>
        </div>
      </div >
      <Footer/>
    </>
  );
}
