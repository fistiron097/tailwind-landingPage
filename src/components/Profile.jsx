import photo from "../assets/me.jpeg";

const Profile = () => {
  return (
    <div className="flex flex-col items-center bg-white h-[300px] w-[250px] gap-3 p-4 rounded-xl shadow-lg">
      <img className="h-[100px] w-[100px]  object-cover" src={photo} alt="Profile" />
      <h4 className="text-black font-medium text-lg">Priyanshu Singh</h4>
      <p className="text-gray-500">priyanshusingh1973@gmail.com</p>
      <p className="text-gray-500">+91-9897073792</p>
      <p className="text-gray-600">Meerut, Uttar Pradesh</p>
    </div>
  );
};

export default Profile;
