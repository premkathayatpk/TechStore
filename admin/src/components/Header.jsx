import { Bell, Calendar, MessageCircle, Search } from "lucide-react";
import { useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const path = location.pathname;
  let pageName = path === "/" ? "Overview" : path.split("/")[1];

  const formattedName = pageName.charAt(0).toUpperCase() + pageName.slice(1);

  const today = new Date();

  const formattedDate = today.toLocaleString("en-US", {
    day: "numeric",
    month: "short",
  });

  return (
    <div className="flex justify-between px-5 py-8   w-full shadow ">
      <h2 className="text-xl font-bold ">{formattedName}</h2>
      <div className="flex rounded-md bg-white py-1 px-2 ">
        <input type="text" placeholder="Search" />
        <Search />
      </div>

      <div className="flex justify-spacearound gap-2">
        <div className="flex items-center gap-1 bg-white p-1 rounded-md text-sm font-semibold">
          <Calendar size={18} />
          {formattedDate}
        </div>
        <div className="flex items-center gap-1 bg-white p-1 rounded-md text-sm font-semibold">
          <MessageCircle size={18} />
        </div>
        <div className="flex items-center gap-1 bg-white p-1 rounded-md text-sm font-semibold">
          <Bell />
        </div>
      </div>
    </div>
  );
};

export default Header;
