export default function EmailSuccess() {
  return (
    <div
      role="status"
      className="my-2 rounded-[1rem] border border-green-700/20 bg-green-50 p-4 text-green-800"
    >
      <p className="font-semibold">Thanks for messaging!</p>
      <p className="mt-0.5 text-[15px]">I'll try to get in touch with you soon.</p>
    </div>
  );
}
