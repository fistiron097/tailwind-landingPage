import { Link } from "react-router-dom";
import photo from "../assets/me.jpeg";
import home from "../assets/home.png";
import user from "../assets/user.png";
import setting from "../assets/setting.png";

const menuItems = [
  { label: "Home", icon: home, path: "/home" },
  { label: "Webinars", icon: "https://the-cha.org.uk/sites/default/files/inline-images/Screenshot%202024-08-14%20at%2015.34.29.png", path: "/webinars" },
  { label: "Billing", icon: "https://ps.w.org/payment-gateway-icons-for-woocommerce/assets/icon-256x256.png?rev=3311309", path: "/billing" },
  { label: "User Management", icon: user, path: "/users" },
  { label: "Settings", icon: setting, path: "/settings" },
];

const Sidebar = () => {
  return (
    <aside className="flex flex-col bg-white border-r shadow-sm w-60 h-screen">
      {/* Header */}
      <div className="p-4 pb-2 flex items-center justify-between">
        <button className="flex bg-blue-600 px-4 py-2 rounded-xl text-white items-center">
          <img
            className="h-[25px] w-[30px]"
            src="https://content.cloudthat.com/resources/wp-content/uploads/2022/09/webinar_icon-1-1.png"
            alt="Logo"
          />
          <span className="ml-2">Webinar</span>
          <span className="ml-1 text-customBlue">.gg</span>
        </button>
        <img
          className="w-[35px] h-[35px] rounded-full object-cover"
          src={photo}
          alt="Profile"
        />
      </div>

      {/* Menu Items */}
      <ul className="mt-4 space-y-2">
        {menuItems.map((item, index) => (
          <li key={index}>
            <Link
              to={item.path}
              className="flex justify-between items-center px-3 py-2 hover:bg-gray-100 rounded-lg"
            >
              <span>{item.label}</span>
              <img
                className="h-[25px] w-[30px]"
                src={item.icon}
                alt={item.label}
              />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
