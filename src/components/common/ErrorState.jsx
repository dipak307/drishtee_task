export default function ErrorState({ message, retry }) {
  return (
    <div>
      <p>{message}</p>
      <button className="button" onClick={retry}>
        Retry
      </button>
    </div>
  );
}