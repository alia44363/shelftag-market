import { Link } from "react-router-dom";
import AisleSign from "../components/AisleSign.jsx";

export default function NotFoundPage() {
  return (
    <>
      <AisleSign number="?" title="Aisle not found" subtitle="This page doesn't exist." />
      <Link to="/" className="btn">
        Back to the shelves
      </Link>
    </>
  );
}
