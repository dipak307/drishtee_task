export default function ChartToggle({ type, setType }) {
  return (
    <div>
      <button
        className="button"
        onClick={() => setType("line")}
      >
        Line
      </button>
      <button
        className="button"
        onClick={() => setType("bar")}
        style={{marginLeft:'5px' , marginBottom:'20px'}}
      >
        Bar
      </button>
    </div>
  );
}