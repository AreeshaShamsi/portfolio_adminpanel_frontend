import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4 bg-[#f8f8f8]">
      <div className="w-full max-w-2xl bg-white border border-black/10 rounded-3xl p-10 text-center space-y-8 shadow-sm">

        {/* Heading */}
        <div>
          <p className="text-xs uppercase tracking-wider text-black/50">
            Admin Panel
          </p>

          <h1 className="text-2xl md:text-3xl font-semibold text-black mt-2">
            Welcome 👋
          </h1>

          <p className="text-sm text-black/60 mt-2">
            Manage your portfolio from here
          </p>
        </div>

        

      </div>
    </div>
  );
}