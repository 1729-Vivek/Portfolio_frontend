export default function Footer() {
  return (
    <footer className="border-t">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 dark:text-gray-400">
        <span className="mb-2 sm:mb-0">© {new Date().getFullYear()} Vivek Kumar</span>
        <span className="text-center sm:text-right">Built with Spring Boot + React</span>
      </div>
    </footer>
  );
}
