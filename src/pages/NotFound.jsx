import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import Card from "../components/common/Card";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-indian-pattern dark:bg-black px-4 py-10">
      <div className="mx-auto max-w-xl">
        <Card className="text-center">
          <div className="text-5xl font-extrabold text-saffron">404</div>
          <div className="mt-2 text-lg font-bold text-navy dark:text-white">Page not found</div>
          <div className="mt-5">
            <Link to="/"><Button>Go Home</Button></Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
