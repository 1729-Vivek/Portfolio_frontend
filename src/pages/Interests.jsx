import { interests } from "../data";

export default function Interests() {
  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-bold mb-4">My Interests</h2>
      <p className="text-gray-700 text-white whitespace-pre-line">{interests}</p>
    </div>
  );
}
