function Button(props) {
  return (
    <button
      className="bg-slate-500 p-2 px-4 text-white text-left text-lg rounded-lg shadow-md hover:bg-slate-500 transition-colors"
      {...props}
    />
  );
}
export default Button;
