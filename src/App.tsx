import BookdApp from "./components/BookdApp";

export default function App() {
  return <BookdApp allowWorkspacePreview={import.meta.env.DEV} />;
}
