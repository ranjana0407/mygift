import { Link } from "react-router-dom";

export default function Placeholder({ title }: { title: string }) {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="glass rounded-2xl p-8 text-center">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-muted-foreground mt-2">This page will be generated next. Continue prompting to fill in this page.</p>
        <Link to="/" className="inline-block mt-4 underline">Back to Home</Link>
      </div>
    </div>
  );
}
