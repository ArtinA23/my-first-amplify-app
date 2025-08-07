export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold text-center sm:text-left">
          Welcome to My First AWS Amplify App! 🚀
        </h1>
        <p className="text-xl text-green-600 font-semibold">
          ✅ Successfully created and running locally!
        </p>
        
        <p className="text-lg text-center sm:text-left max-w-2xl">
          This is a simple Next.js application that can be deployed to AWS Amplify.
          You're a student at Chinchilla Academy, and this is your first step into cloud development!
        </p>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            href="https://docs.amplify.aws"
            target="_blank"
            rel="noopener noreferrer"
          >
            Amplify Docs
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Next.js Docs
          </a>
        </div>

        <div className="mt-8 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Quick Info:</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Student: Chinchilla Academy (Day 3, Week 1)</li>
            <li>Framework: Next.js 14 with App Router</li>
            <li>Styling: Tailwind CSS</li>
            <li>Cloud Platform: AWS Amplify</li>
            <li>Region: us-east-1</li>
          </ul>
        </div>
      </main>
    </div>
  );
}