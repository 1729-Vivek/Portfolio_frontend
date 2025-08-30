export default function Footer() {
  return (
    <footer className="border-t">
      <div className="max-w-5xl text-white mx-auto px-6 h-14 flex items-center justify-between text-xs text-gray-500">
        <span>© {new Date().getFullYear()} Vivek Kumar</span>
        <span>Built with Spring Boot + React</span>
      </div>
    </footer>
  );
}
